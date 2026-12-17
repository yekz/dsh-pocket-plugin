// Orca 调度会话（ACP/CLI 裸 UUID 根会话）：按日志补全状态与可读标题，单独分组，只保留最近 1 小时。
import test from 'node:test';
import assert from 'node:assert/strict';

import {
  buildIndex,
  deriveOrchestrationFact,
  orcaTaskTitle,
  hostSessionsSource,
  ORCA_WORKSPACE_ID,
  ORCA_WORKSPACE_TITLE,
  ORCA_RECENT_WINDOW_MS,
} from '../lib/sessions.mjs';
import { observeSessionFacts } from '../lib/live.mjs';

const MIN = 60 * 1000;
const HOUR = 60 * MIN;
const NOW = 1_800_000_000_000;
const ORCA_ID = '916ba811-27f5-4892-8713-a4a5217e3f76';
const ORCA_PROMPT = [
  'You are working inside Orca, a multi-agent IDE. You are a dispatched worker.',
  'Your task ID is: task_d32612ea3460',
  '=== CLI COMMANDS ===',
  'orca orchestration ask --from orca_session_id:9351a20d-8412-43c8-8760-8a3476b55d3c',
  '=== TASK ===',
  '只读核查 review/draw_phase.py 中 B06 B11 测试约束，2 分钟内回报关键风险。不重建。',
].join('\n');

function summary(id, extra = {}) {
  return {
    sessionId: id,
    updatedAt: NOW - 10 * MIN,
    running: false,
    blank: false,
    agentAvailable: false,
    cwd: '/work/home-design',
    ...extra,
  };
}

function facts(overrides = {}) {
  const { values = {}, states = {}, lastEventTime = NOW - 2 * MIN, header = { createdAt: NOW - 10 * MIN } } = overrides;
  return {
    values: {
      title: 'You are working inside Orca,',
      modelSelection: { lastUsed: { provider: 'workbuddy', model: 'deepseek-v4.1-flash' } },
      userQuestions: { questions: { active: [], settled: [] } },
      plan: { active: false },
      sessionListMetadata: { blank: false, lastPromptAt: NOW - 10 * MIN },
      ...values,
    },
    states: {
      titleInput: { first: { seq: 9, text: ORCA_PROMPT } },
      turnBoundary: { openTurnStartSeq: null, lastStepStartSeq: null, lastStepBoundary: null, lastTurn: 1 },
      approvalState: { policy: 'ask', turnOpen: false },
      sessionAutoResumeTurn: { latestTurn: 'ended', title: 'You are working inside Orca,' },
      timeline: { activity: { start: NOW - 10 * MIN, olderWorkMs: 0, ranges: [[NOW - 9 * MIN, NOW - 3 * MIN]], open: null } },
      ...states,
    },
    header,
    lastEventTime,
  };
}

test('orcaTaskTitle：取最后一个 TASK 块的首行，剥掉派工提示并截断', () => {
  assert.equal(
    orcaTaskTitle(ORCA_PROMPT),
    '只读核查 review/draw_phase.py 中 B06 B11 测试约束，2 分钟内回报关键风险。不重建。',
  );
  const multi = ORCA_PROMPT + '\n=== TASK ===\n  新任务：补测试并提交。\n第二行说明';
  assert.equal(orcaTaskTitle(multi), '新任务：补测试并提交。');
  assert.equal(orcaTaskTitle('You are working inside Orca, a multi-agent IDE.'), '');
  assert.equal(orcaTaskTitle(undefined), '');
  assert.equal([...orcaTaskTitle('=== TASK ===\n' + '长'.repeat(100))].length, 81, '最多 80 个码点再加省略号');
});

test('deriveOrchestrationFact：running 来自 turnBoundary/approvalState，缺字段不抛错', () => {
  const running = deriveOrchestrationFact(facts({
    states: {
      turnBoundary: { openTurnStartSeq: 5 },
      approvalState: { policy: 'ask', turnOpen: true },
      sessionAutoResumeTurn: { latestTurn: 'open', title: null },
      timeline: { activity: { start: NOW - 10 * MIN, olderWorkMs: 0, ranges: [], open: NOW - 5 * MIN } },
    },
  }), summary(ORCA_ID));
  assert.equal(running.orchestrated, true);
  assert.equal(running.title, '只读核查 review/draw_phase.py 中 B06 B11 测试约束，2 分钟内回报关键风险。不重建。');
  assert.deepEqual(running.model, { provider: 'workbuddy', model: 'deepseek-v4.1-flash' });
  assert.equal(running.running, true);
  assert.equal(running.turnAt, NOW - 5 * MIN);
  assert.equal(running.updatedAt, NOW - 2 * MIN, 'updatedAt 取最近一次事件时间，不是派工时间');
  assert.equal(running.promptAt, NOW - 10 * MIN);

  const idle = deriveOrchestrationFact(facts(), summary(ORCA_ID));
  assert.equal(idle.running, false);
  assert.equal(idle.turnAt, 0);
  assert.equal(idle.tasks, undefined, '纯推导只给基础字段，tasks/agents 由宿主源叠加');
  const spare = deriveOrchestrationFact({ values: {}, states: {}, header: {}, lastEventTime: 0 }, summary(ORCA_ID));
  assert.equal(spare, null, '不是 Orca 的裸会话不能进 Orca 分组');
});

test('deriveOrchestrationFact：userQuestions 的 active 提问转成 waiting 与 waitKind', () => {
  const waiting = deriveOrchestrationFact(facts({
    values: { userQuestions: { active: [{ state: 'open', questions: [{ question: '要保留旧版吗？' }] }] } },
  }), summary(ORCA_ID));
  assert.equal(waiting.waiting, '要保留旧版吗？');
  assert.equal(waiting.waitKind, 'ask');
});

test('buildIndex：Orca 根会话进单独的「Orca 调度」组，普通工作区不再混入', () => {
  const orchestrated = {
    [ORCA_ID]: {
      orchestrated: true,
      title: '只读核查 B06/B11 测试约束',
      model: { provider: 'workbuddy', model: 'deepseek-v4.1-flash' },
      running: true,
      waiting: '',
      waitKind: '',
      planActive: false,
      promptAt: NOW - 10 * MIN,
      updatedAt: NOW - 1 * MIN,
      turnAt: NOW - 5 * MIN,
      tasks: { total: 2, completed: 1, inProgress: 0, pending: 1, segments: [] },
      agents: null,
    },
  };
  const index = buildIndex({
    now: NOW,
    summaries: [
      summary('session-normal', { updatedAt: NOW - 20 * MIN, running: false, agentAvailable: true, projections: { values: { title: '普通桌面会话' } } }),
      summary(ORCA_ID, { title: undefined, model: null, updatedAt: NOW - 10 * MIN }),
    ],
    workspaces: [{ id: 'w-home', title: 'home-design', path: '/work/home-design', status: 'ok', sessionIds: ['session-normal'] }],
    archivedIds: [],
    pinnedIds: [],
    orchestrated,
  });
  assert.equal(index.workspaces[0].id, ORCA_WORKSPACE_ID, 'Orca 组排在普通工作区前面');
  assert.equal(index.workspaces[0].title, ORCA_WORKSPACE_TITLE);
  assert.deepEqual(index.workspaces[0].sessions.map((s) => s.id), [ORCA_ID]);
  const orca = index.workspaces[0].sessions[0];
  assert.equal(orca.readOnly, true);
  assert.equal(orca.orchestrated, true);
  assert.equal(orca.untitled, false, '有可读任务标题就不是「新会话」');
  assert.equal(orca.title, '只读核查 B06/B11 测试约束');
  assert.equal(orca.displayTitle, '只读核查 B06/B11 测试约束');
  assert.equal(orca.running, true);
  assert.equal(orca.turnAt, NOW - 5 * MIN);
  assert.equal(orca.model.model, 'deepseek-v4.1-flash');
  assert.equal(orca.model.brand, 'deepseek');
  assert.equal(orca.tasks.total, 2);
  const normal = index.workspaces.find((w) => w.id === 'w-home');
  assert.deepEqual(normal.sessions.map((s) => s.id), ['session-normal']);
  assert.equal(normal.sessions[0].readOnly, undefined, '普通会话不带只读标记');
});

test('buildIndex：Orca 会话只保留最近 1 小时活跃的；超时隐藏且空组不出现', () => {
  const recent = { orchestrated: true, title: '刚跑完的', updatedAt: NOW - ORCA_RECENT_WINDOW_MS + 1000, promptAt: NOW - 10 * MIN };
  const old = { orchestrated: true, title: '一小时前的', updatedAt: NOW - ORCA_RECENT_WINDOW_MS - 1, promptAt: NOW - 70 * MIN };
  const workspaces = [{ id: 'w-home', title: 'home-design', path: '/work/home-design', status: 'ok', sessionIds: [] }];
  const withRecent = buildIndex({
    now: NOW,
    summaries: [summary('uuid-recent', { updatedAt: NOW - 70 * MIN }), summary('uuid-old', { updatedAt: NOW - 70 * MIN })],
    workspaces, archivedIds: [], pinnedIds: [],
    orchestrated: { 'uuid-recent': recent, 'uuid-old': old },
  });
  assert.equal(withRecent.workspaces[0].id, ORCA_WORKSPACE_ID);
  assert.deepEqual(withRecent.workspaces[0].sessions.map((s) => s.id), ['uuid-recent'], '按日志 recent updatedAt 判断，不按派工时间误杀');
  const none = buildIndex({
    now: NOW,
    summaries: [summary('uuid-old', { updatedAt: NOW - 70 * MIN })],
    workspaces, archivedIds: [], pinnedIds: [],
    orchestrated: { 'uuid-old': old },
  });
  assert.equal(none.workspaces.some((w) => w.id === ORCA_WORKSPACE_ID), false, '空组不返回');
  assert.equal(none.workspaces.some((w) => w.sessions.some((s) => s.id === 'uuid-old')), false);
});

test('buildIndex：未登记但不是 Orca 的裸会话仍走原「未分组」逻辑', () => {
  const index = buildIndex({
    now: NOW,
    summaries: [summary('bare-other', { cwd: 'C:\\Users\\Administrator' })],
    workspaces: [{ id: 'w-home', title: 'home-design', path: '/work/home-design', status: 'ok', sessionIds: [] }],
    archivedIds: [], pinnedIds: [], orchestrated: {},
  });
  assert.equal(index.workspaces.some((w) => w.id === ORCA_WORKSPACE_ID), false);
  assert.deepEqual(index.workspaces.at(-1).sessions.map((s) => s.id), ['bare-other']);
  assert.equal(index.workspaces.at(-1).title, '未分组');
});

test('observeSessionFacts：读投影 values 与宿主态 turnBoundary/titleInput，并在 finally 释放租约', async () => {
  let disposed = 0;
  const seen = [];
  const ctx = { get: (name) => name === 'sessionQuery' ? {
    observeSession: async (id, options) => {
      seen.push([id, options]);
      return {
        projections: { values: { title: 'You are working inside Orca,' } },
        data: { getState: (key) => ({ value: { key } }) },
        header: { id, createdAt: 1 },
        events: [{ seq: 0, time: 111 }, { seq: 1, time: 222 }],
        [Symbol.dispose]: () => { disposed += 1; },
      };
    },
  } : undefined };
  const got = await observeSessionFacts(ctx, ORCA_ID);
  assert.deepEqual(seen, [[ORCA_ID, { projectionMode: 'all' }]]);
  assert.equal(got.values.title, 'You are working inside Orca,');
  assert.equal(got.states.turnBoundary.key, 'turnBoundary');
  assert.equal(got.states.titleInput.key, 'titleInput');
  assert.equal(got.lastEventTime, 222);
  assert.equal(disposed, 1, '租约必须释放');
  assert.equal(await observeSessionFacts({}, ORCA_ID), null, '宿主没挂 sessionQuery 返回 null');
});

test('hostSessionsSource.listOrchestrated：观察所有未登记根会话并补全 tasks/agents，旧会话也要识别成 Orca 供上层隐藏', async () => {
  const observed = [];
  const ctx = {
    get: (name) => ({
      sessionController: { list: async () => ({ items: [] }) },
      workspaceRegistry: { list: () => [{ id: 'w-home', title: 'home-design', path: '/work/home-design', status: async () => 'ok', sessionIds: ['session-normal'] }] },
      sessionQuery: {
        observeSession: async (id, options) => {
          observed.push([id, options]);
          return {
            projections: { values: {
              title: 'You are working inside Orca,',
              modelSelection: { lastUsed: { provider: 'workbuddy', model: 'deepseek-v4.1-flash' } },
              todos: [{ content: '核查', status: 'in_progress' }],
              subagentCatalog: [{ id: 'child-1', label: 'helper' }],
            } },
            data: { getState: (key) => ({ value: key === 'titleInput' ? { first: { seq: 9, text: ORCA_PROMPT } } : undefined }) },
            header: { id, createdAt: id === 'uuid-old' ? NOW - 2 * HOUR : NOW - 10 * MIN },
            events: [{ seq: 0, time: id === 'uuid-old' ? NOW - 2 * HOUR : NOW - 2 * MIN }],
            [Symbol.dispose]: () => {},
          };
        },
      },
      agents: { get: () => undefined },
    })[name],
  };
  const src = hostSessionsSource(ctx, { now: () => NOW });
  const workspaces = await src.listWorkspaces();
  assert.deepEqual(workspaces[0].sessionIds, ['session-normal'], 'listWorkspaces 要带出注册表成员，分组才知道哪些是未登记');
  const summaries = [
    summary('session-normal', { sessionId: 'session-normal', updatedAt: NOW - MIN }),
    summary(ORCA_ID, { updatedAt: NOW - 5 * MIN }),
    summary('uuid-old', { updatedAt: NOW - 90 * MIN }),
  ];
  const map = await src.listOrchestrated(summaries, workspaces);
  assert.deepEqual(Object.keys(map).sort(), [ORCA_ID, 'uuid-old'].sort(), '已登记的不观察；未登记的旧根会话也要识别，不能漏标回落普通工作区');
  assert.equal(observed.some(([id]) => id === 'session-normal'), false);
  assert.ok(observed.every(([, opt]) => opt.projectionMode === 'all'));
  assert.equal(map[ORCA_ID].orchestrated, true);
  assert.equal(map[ORCA_ID].title.startsWith('只读核查'), true);
  assert.equal(map[ORCA_ID].tasks.total, 1);
  assert.equal(map[ORCA_ID].tasks.inProgress, 1);
  assert.equal(map[ORCA_ID].agents.total, 1);
  const old = buildIndex({ now: NOW, summaries: [summaries[2]], workspaces, archivedIds: [], pinnedIds: [], orchestrated: map });
  assert.equal(old.workspaces.some((w) => w.sessions.some((s) => s.id === 'uuid-old')), false, '旧 Orca 必须隐藏');
});

test('buildIndex：未登记的旧根会话即使这轮还没观察到事实也不回落普通工作区或未分组', () => {
  const index = buildIndex({
    now: NOW,
    summaries: [summary('bare-old', { updatedAt: NOW - 2 * HOUR })],
    workspaces: [{ id: 'w-home', title: 'home-design', path: '/work/home-design', status: 'ok', sessionIds: [] }],
    archivedIds: [], pinnedIds: [], orchestrated: {},
  });
  assert.equal(index.workspaces.some((w) => w.sessions.some((s) => s.id === 'bare-old')), false);
  assert.equal(index.workspaces.some((w) => w.id === ORCA_WORKSPACE_ID), false);
});
test('hostSessionsSource.listOrchestrated：revision 未变时不重读日志，变了才更新 running', async () => {
  let revision = 'rev-1';
  let observes = 0;
  let runningSeq = null;
  const ctx = {
    get: (name) => ({
      workspaceRegistry: { list: () => [{ id: 'w-home', title: 'home-design', path: '/work/home-design', status: async () => 'ok', sessionIds: [] }] },
      sessionPersistence: { stat: async (id) => ({ header: { id }, revision }) },
      sessionQuery: {
        observeSession: async (id) => {
          observes += 1;
          return {
            projections: { values: { title: 'You are working inside Orca,' } },
            data: { getState: (key) => ({ value: key === 'titleInput' ? { first: { text: ORCA_PROMPT } } : (key === 'turnBoundary' ? { openTurnStartSeq: runningSeq } : undefined) }) },
            header: { id, createdAt: NOW - 10 * MIN },
            events: [{ seq: 0, time: NOW - 2 * MIN }],
            [Symbol.dispose]: () => {},
          };
        },
      },
      agents: { get: () => undefined },
    })[name],
  };
  const src = hostSessionsSource(ctx, { now: () => NOW });
  const workspaces = await src.listWorkspaces();
  const rows = [summary(ORCA_ID, { updatedAt: NOW - 5 * MIN })];
  const first = await src.listOrchestrated(rows, workspaces);
  assert.equal(first[ORCA_ID].running, false);
  assert.equal(observes, 1);
  const second = await src.listOrchestrated(rows, workspaces);
  assert.equal(second[ORCA_ID].title, first[ORCA_ID].title);
  assert.equal(observes, 1, '同一 revision 复用缓存，不每轮重折日志');
  revision = 'rev-2';
  runningSeq = 5;
  const third = await src.listOrchestrated(rows, workspaces);
  assert.equal(observes, 2, 'revision 变化必须重新观察');
  assert.equal(third[ORCA_ID].running, true);
});

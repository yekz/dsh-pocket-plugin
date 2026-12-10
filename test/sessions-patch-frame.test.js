// 会话 patch 帧：单会话体量、rev 单调、remove 精简、signal 兼容、心跳静默、陈旧丢弃。
import test from 'node:test';
import assert from 'node:assert/strict';

import { createSessionsHub, SESSIONS_STREAM_PATH } from '../lib/sessions.mjs';
import { SSE_HEARTBEAT_MS, SESSIONS_FRAME_PATCH, SESSIONS_FRAME_SIGNAL, SESSIONS_OP_REMOVE, SESSIONS_OP_UPSERT } from '../lib/protocol-constants.mjs';

const NOW = 1_800_000_000_000;
const WORKSPACES = [{ id: 'w1', title: 'Alpha', path: '/work/alpha', status: 'ok' }];

function summary(id, extra = {}) {
  const { title, ...rest } = extra;
  return {
    sessionId: id, updatedAt: NOW, running: false, blank: false, agentAvailable: true, cwd: '/work/alpha',
    ...rest,
    ...(title === undefined ? {} : { projections: { values: { ...(rest.projections?.values ?? {}), title } } }),
  };
}

function fakeRes() {
  const writes = [];
  return {
    writeHead() {},
    write(chunk) { writes.push(String(chunk)); },
    end() {},
    on() {},
    get body() { return writes.join(''); },
  };
}
function fakeReq(url) { return { url, on() {}, once() {} }; }

function frames(body) {
  const out = [];
  let event = '';
  let data = '';
  for (const line of body.split('\n')) {
    if (line.startsWith('event: ')) { event = line.slice(7); data = ''; continue; }
    if (line.startsWith('data: ')) { data += line.slice(6); continue; }
    if (line.trim() === '') {
      if (event && data) { try { out.push({ event, data: JSON.parse(data) }); } catch { /* 非 JSON 帧 */ } }
      event = ''; data = '';
    }
  }
  return out;
}

function makeHub(initial = [summary('s1', { title: '标题A' }), summary('s2', { title: '另一个标题' })]) {
  let items = initial.map((s) => ({ ...s }));
  const hub = createSessionsHub({
    now: () => NOW,
    listSummaries: async () => items.map((s) => ({ ...s })),
    listWorkspaces: () => WORKSPACES.map((w) => ({ ...w })),
    pinnedIds: () => [],
    archivedIds: () => [],
    refreshDebounceMs: 5,
    pollMs: 100000,
  });
  return { hub, setItems: (next) => { items = next.map((s) => ({ ...s })); } };
}

test('单会话变更推 patch：rev 递增、只带一行、不含其它会话字段', async () => {
  const { hub, setItems } = makeHub();
  const res = fakeRes();
  await hub.handleStream(fakeReq(SESSIONS_STREAM_PATH), res);
  const first = frames(res.body).at(-1);
  assert.equal(first.event, 'snapshot');
  assert.ok(Number.isInteger(first.data.rev), '首帧也要带 rev');
  const mark = res.body.length;
  setItems([summary('s1', { title: '标题B' }), summary('s2', { title: '另一个标题' })]);
  await hub.touchNow({ scope: { sessionId: 's1' } });
  const appended = res.body.slice(mark);
  const patch = frames(appended).at(-1);
  assert.equal(patch.event, SESSIONS_FRAME_PATCH);
  assert.ok(patch.data.rev > first.data.rev, 'rev 必须单调递增');
  assert.equal(patch.data.op, SESSIONS_OP_UPSERT);
  assert.equal(patch.data.id, 's1');
  assert.equal(patch.data.workspaceId, 'w1');
  assert.equal(patch.data.row.title, '标题B');
  assert.equal(appended.includes('另一个标题'), false, '单会话 patch 不得带其它会话');
  hub.stop();
});

test('归档推 remove 帧，只有 rev/op/id/workspaceId', async () => {
  const { hub, setItems } = makeHub();
  const res = fakeRes();
  await hub.handleStream(fakeReq(SESSIONS_STREAM_PATH), res);
  const mark = res.body.length;
  setItems([summary('s2', { title: '另一个标题' })]);
  await hub.touchNow({ scope: { sessionId: 's1' } });
  const patch = frames(res.body.slice(mark)).at(-1);
  assert.equal(patch.event, SESSIONS_FRAME_PATCH);
  assert.equal(patch.data.op, SESSIONS_OP_REMOVE);
  assert.deepEqual(Object.keys(patch.data).sort(), ['id', 'op', 'rev', 'workspaceId']);
  hub.stop();
});

test('没有会话 id 的变更仍推 signal 帧，兼容旧 App', async () => {
  const { hub } = makeHub();
  const res = fakeRes();
  await hub.handleStream(fakeReq(SESSIONS_STREAM_PATH), res);
  const mark = res.body.length;
  await hub.touchNow();
  const appended = res.body.slice(mark);
  assert.match(appended, /^event: signal\ndata: \{\}\n\n$/, '无 id 时回落信号帧');
  assert.equal(SESSIONS_FRAME_SIGNAL, 'signal');
  hub.stop();
});

test('普通变更在合并窗口后也推单会话 patch', async () => {
  const { hub, setItems } = makeHub();
  const res = fakeRes();
  await hub.handleStream(fakeReq(SESSIONS_STREAM_PATH), res);
  const mark = res.body.length;
  setItems([summary('s1', { title: '防抖标题' }), summary('s2', { title: '另一个标题' })]);
  hub.touch({ scope: { sessionId: 's1' } });
  await new Promise((r) => setTimeout(r, 30));
  const patch = frames(res.body.slice(mark)).at(-1);
  assert.equal(patch.event, SESSIONS_FRAME_PATCH);
  assert.equal(patch.data.row.title, '防抖标题');
  hub.stop();
});

test('心跳只写 ping，不产生 signal 或 patch', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout', 'setInterval'] });
  const { hub } = makeHub();
  const res = fakeRes();
  await hub.handleStream(fakeReq(SESSIONS_STREAM_PATH), res);
  const mark = res.body.length;
  t.mock.timers.tick(SSE_HEARTBEAT_MS);
  await new Promise((r) => setImmediate(r));
  const appended = res.body.slice(mark);
  assert.match(appended, /: ping/, '心跳必须仍能续命');
  assert.doesNotMatch(appended, /event: (patch|signal)/, '心跳不能惊动壳重算');
  hub.stop();
});

test('build 在途时到达的更新作废陈旧 patch', async () => {
  let call = 0;
  let release;
  const gate = new Promise((r) => { release = r; });
  let title = '基线';
  const hub = createSessionsHub({
    now: () => NOW,
    listSummaries: async () => {
      call += 1;
      if (call === 2) await gate;
      return [summary('s1', { title })];
    },
    listWorkspaces: () => WORKSPACES,
    pinnedIds: () => [],
    archivedIds: () => [],
    refreshDebounceMs: 5,
    pollMs: 100000,
  });
  const res = fakeRes();
  await hub.handleStream(fakeReq(SESSIONS_STREAM_PATH), res);
  title = '旧';
  const stale = hub.touchNow({ scope: { sessionId: 's1' } });
  await new Promise((r) => setImmediate(r));
  title = '新';
  await hub.touchNow({ scope: { sessionId: 's1' } });
  release();
  await stale;
  const patches = frames(res.body).filter((f) => f.event === SESSIONS_FRAME_PATCH);
  assert.equal(patches.some((f) => f.data.row?.title === '旧'), false, '陈旧 patch 不能上屏');
  assert.equal(patches.at(-1).data.row.title, '新');
  hub.stop();
});

test('合并窗口内多条会话各推一条 patch，rev 依次递增', async () => {
  const { hub, setItems } = makeHub();
  const res = fakeRes();
  await hub.handleStream(fakeReq(SESSIONS_STREAM_PATH), res);
  const mark = res.body.length;
  setItems([summary('s1', { title: 'A2' }), summary('s2', { title: 'B2' })]);
  hub.touch({ scope: { sessionId: 's1' } });
  hub.touch({ scope: { sessionId: 's2' } });
  await new Promise((r) => setTimeout(r, 30));
  const patches = frames(res.body.slice(mark)).filter((f) => f.event === SESSIONS_FRAME_PATCH);
  assert.deepEqual(patches.map((p) => p.data.id).sort(), ['s1', 's2']);
  assert.ok(patches[1].data.rev > patches[0].data.rev, '同一窗口的多帧也要单调');
  hub.stop();
});

test('没有 scope 时用 raw.sessionId 定位单会话', async () => {
  const { hub, setItems } = makeHub();
  const res = fakeRes();
  await hub.handleStream(fakeReq(SESSIONS_STREAM_PATH), res);
  const mark = res.body.length;
  setItems([summary('s1', { title: '回合开始' }), summary('s2', { title: '另一个标题' })]);
  await hub.touchNow({ raw: { type: 'turn/start', sessionId: 's1' } });
  const patch = frames(res.body.slice(mark)).at(-1);
  assert.equal(patch.event, SESSIONS_FRAME_PATCH);
  assert.equal(patch.data.id, 's1');
  assert.equal(patch.data.row.turnAt, 0);
  hub.stop();
});

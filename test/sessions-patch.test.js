// 单会话 patch 行与帧数据：必须复用 rowOf 与同一套工作区分组，不另写状态规则。
import test from 'node:test';
import assert from 'node:assert/strict';

import { buildIndex, buildSessionPatch, rowOf, workspaceGroupIdOf } from '../lib/sessions.mjs';
import { SESSIONS_FRAME_PATCH, SESSIONS_FRAME_SIGNAL, SESSIONS_OP_REMOVE, SESSIONS_OP_UPSERT } from '../lib/protocol-constants.mjs';

const NOW = 1_800_000_000_000;
const WORKSPACES = [{ id: 'w1', title: 'Alpha', path: '/work/alpha', status: 'ok' }];

function summary(id, extra = {}) {
  return { sessionId: id, updatedAt: NOW, running: false, blank: false, agentAvailable: true, cwd: '/work/alpha', ...extra };
}

test('patch 常量来自契约生成物，不是各模块字面量', async () => {
  const generated = await import('../lib/generated/contracts.mjs');
  assert.equal(SESSIONS_FRAME_PATCH, generated.FRAME_PATCH_EVENT);
  assert.equal(SESSIONS_FRAME_SIGNAL, generated.FRAME_SIGNAL_EVENT);
  assert.equal(SESSIONS_OP_UPSERT, generated.FRAME_OP_UPSERT);
  assert.equal(SESSIONS_OP_REMOVE, generated.FRAME_OP_REMOVE);
});

test('patch 行由 rowOf 同一函数派生，字段与全量快照逐项相等', () => {
  const s = summary('s1', { projections: { values: { title: '新标题' } } });
  const signals = { s1: { waiting: '问题正文', kind: 'ask', error: '', turnAt: 123 } };
  const tasks = { total: 2, completed: 1, inProgress: 1, pending: 0 };
  const agents = { total: 1, working: 1, rows: [] };
  const patch = buildSessionPatch({
    rev: 7, op: SESSIONS_OP_UPSERT, id: 's1', workspaceId: 'w1', index: 0,
    summary: s, pinned: true, tasks, agents, signals,
  });
  assert.deepEqual(patch.row, rowOf(s, true, tasks, agents, signals));
  assert.equal(patch.row.title, '新标题');
  assert.equal(patch.row.pinned, true);
  assert.equal(patch.row.waitKind, 'ask');
  assert.equal(patch.row.tasks, tasks);
});

test('remove patch 只带 rev/op/id/workspaceId，不带行与位置', () => {
  const patch = buildSessionPatch({ rev: 8, op: SESSIONS_OP_REMOVE, id: 's1', workspaceId: 'w1' });
  assert.deepEqual(Object.keys(patch).sort(), ['id', 'op', 'rev', 'workspaceId']);
});

test('workspaceGroupIdOf 与 buildIndex 的分组口径一致，含未分组兜底', () => {
  const snap = buildIndex({
    now: NOW, summaries: [summary('s1')], workspaces: WORKSPACES,
    archivedIds: [], pinnedIds: [],
  });
  assert.equal(snap.workspaces[0].id, workspaceGroupIdOf(WORKSPACES, '/work/alpha'));
  assert.equal(workspaceGroupIdOf(WORKSPACES, '/other/path'), '__unassigned__');
});

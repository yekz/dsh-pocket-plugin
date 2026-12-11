import test from 'node:test';
import assert from 'node:assert/strict';

import { createSessionsHub } from '../lib/sessions.mjs';

// 宿主投影读取偶发卡住时，整次 build 必须有总时限，否则抽屉端点仍会撞穿 App 的 3 秒预算。
test('build 的投影读取卡住时 snapshot 仍在预算内返回', async () => {
  const hub = createSessionsHub({
    now: () => Date.now(),
    listSummaries: async () => [{ sessionId: 's1', updatedAt: Date.now(), running: true, blank: false, agentAvailable: true }],
    listWorkspaces: () => [],
    listTasks: () => new Promise((resolve) => setTimeout(() => resolve({}), 6000)),
    listAgents: () => ({}),
    hostInfo: () => ({}),
  });

  const started = Date.now();
  const snap = await Promise.race([
    hub.snapshot(),
    new Promise((resolve) => setTimeout(() => resolve(null), 4000)),
  ]);
  const elapsed = Date.now() - started;
  assert.ok(snap, `投影读取卡住时 snapshot 必须在 4s 内返回，实际 ${elapsed}ms`);
  assert.ok(elapsed < 3500, `实际 ${elapsed}ms 仍会撞穿 App 的 3s 预算`);
});

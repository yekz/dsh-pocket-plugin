import test from 'node:test';
import assert from 'node:assert/strict';

import { createSessionsHub } from '../lib/sessions.mjs';

// 事件流持续到达时 generation 每次加一。build() 结尾发现 gen !== generation 返回 stale，
// snapshot() 的 for(;;) 无限重来。事件比构建快时端点永远拿不到快照，抽屉就报超时。
test('snapshot 在事件流持续到达时仍能在有界时间内返回', async () => {
  const buildDelayMs = 25;
  const eventEveryMs = 5;
  let builds = 0;

  const hub = createSessionsHub({
    now: () => Date.now(),
    listSummaries: async () => {
      builds += 1;
      await new Promise((resolve) => setTimeout(resolve, buildDelayMs));
      return [{ sessionId: 's1', updatedAt: Date.now(), running: true, blank: false, agentAvailable: true }];
    },
    listWorkspaces: () => [],
    hostInfo: () => ({}),
  });

  let stop = false;
  const emitter = (async () => {
    while (!stop) {
      hub.touch({ sessionId: 's1', type: 'tool/result' });
      await new Promise((resolve) => setTimeout(resolve, eventEveryMs));
    }
  })();

  const started = Date.now();
  const limitMs = 1500;
  let timedOut = false;
  const snap = await Promise.race([
    hub.snapshot(),
    new Promise((resolve) => setTimeout(() => { timedOut = true; resolve(null); }, limitMs)),
  ]);
  const elapsed = Date.now() - started;
  stop = true;
  await emitter;

  assert.equal(timedOut, false, `事件间隔 ${eventEveryMs}ms 小于构建耗时 ${buildDelayMs}ms 时 snapshot 被饿死；重算 ${builds} 次、等待 ${elapsed}ms`);
  assert.ok(snap, 'snapshot 必须在有界时间内返回快照');
});

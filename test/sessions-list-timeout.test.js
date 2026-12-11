import test from 'node:test';
import assert from 'node:assert/strict';

import { hostSessionsSource } from '../lib/sessions.mjs';

// live 侧给 controller.list 挂了 AbortSignal.timeout；会话侧的 list 也要有界，
// 否则宿主偶发卡住时，抽屉端点只能等 App 的 3 秒预算先到。
test('hostSessionsSource.listSummaries 给宿主 list 设超时门', async () => {
  const source = hostSessionsSource({
    get(name) {
      if (name === 'sessionController') return {
        list: async (_opts, signal) => {
          // 宿主挂住时，signal 必须在有界时间内 abort。
          await new Promise((resolve, reject) => {
            const timer = setTimeout(resolve, 5000);
            signal?.addEventListener('abort', () => { clearTimeout(timer); reject(new Error('aborted')); });
          });
          return { items: [] };
        },
      };
      return null;
    },
  });

  const started = Date.now();
  const items = await source.listSummaries(new AbortController().signal);
  const elapsed = Date.now() - started;
  assert.deepEqual(items, [], '宿主挂住时降级为空列表');
  assert.ok(elapsed < 3000, `listSummaries 必须在 App 预算内返回，实际 ${elapsed}ms`);
});

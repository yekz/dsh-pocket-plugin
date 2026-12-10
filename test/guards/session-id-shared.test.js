// 会话 id 提取必须只有一套：index.js 与 sessions.mjs 都走 lib/event-id.mjs。
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL(`../../${p}`, import.meta.url), 'utf8');

test('index.js 与 sessions.mjs 共用 event-id 的会话 id 提取', () => {
  for (const p of ['lib/index.js', 'lib/sessions.mjs']) {
    const src = read(p);
    assert.match(src, /import \{[^}]*sessionIdOfEvent[^}]*\} from '\.\/event-id\.mjs'/, `${p} 必须从 event-id.mjs 导入`);
    assert.doesNotMatch(src, /const\s+sessionIdOfEvent\s*=\s*\(event\)/, `${p} 不得自带窄版提取器`);
  }
  assert.doesNotMatch(read('lib/index.js'), /session\?\.id\s*\?\?\s*session\?\.sessionId\s*\?\?\s*rawEvent\?\.sessionId/);
});

test('debug 端点在代理里挂载，且 handler 只接受 GET', () => {
  const proxy = read('lib/proxy.mjs');
  assert.match(proxy, /DEBUG_EVENTS_PATH/);
  assert.match(proxy, /debugEvents\.handleRequest\(req, res\)/);
  const debug = read('lib/debug-events.mjs');
  assert.match(debug, /method[^\n]*!== 'GET'/);
});

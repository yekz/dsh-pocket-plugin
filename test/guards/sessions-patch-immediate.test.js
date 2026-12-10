// immediate 同步必须带会话 id：否则 patch 退化成全量 signal。
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL(`../../${p}`, import.meta.url), 'utf8');
const linesOf = (src) => src.split('\n').map((line, i) => ({ line, no: i + 1 }));

test('归档与新建的 immediate 请求都带 scope.sessionId', () => {
  const src = read('lib/index.js');
  for (const reason of ['archive', 'new-session']) {
    const hits = linesOf(src).filter(({ line }) => line.includes(`reason: '${reason}'`) && line.includes('touch:'));
    assert.ok(hits.length >= 1, `index.js 必须有 reason=${reason} 的同步请求`);
    for (const { line, no } of hits) {
      assert.match(line, /priority:\s*'immediate'/, `第 ${no} 行 ${reason} 缺 immediate`);
      assert.match(line, /scope:\s*\{\s*sessionId/, `第 ${no} 行 ${reason} 缺 scope.sessionId`);
    }
  }
});

test('归档与新建 handler 把会话 id 交给 touch', () => {
  for (const p of ['lib/archive.mjs', 'lib/native-new-session.mjs']) {
    const src = read(p);
    assert.match(src, /touch\(sessionId\)/, `${p} 必须以 sessionId 调 touch`);
    assert.doesNotMatch(src, /touch\(\);/, `${p} 不得再裸调 touch()`);
  }
});

test('同步总线把整条事件交给会话中枢', () => {
  const src = read('lib/index.js');
  assert.match(src, /sessionsHub\.touchNow\(event\)/, 'touchNow 必须收到事件才能定位单会话');
  assert.match(src, /sessionsHub\.touch\(event\)/, 'touch 必须收到事件才能定位单会话');
});

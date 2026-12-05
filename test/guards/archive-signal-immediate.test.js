// 归档是用户动作：写宿主成功后必须立刻推 sessions 信号，
// 不能落进普通 300ms 合并窗口——那会让抽屉里归档的行过一会儿才消失。
// 口径与新建会话的 new-session immediate 一致。
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const INDEX = readFileSync(new URL('../../lib/index.js', import.meta.url), 'utf8');

test('归档请求都走 immediate 同步，不落合并窗口', () => {
  const requests = INDEX.split('\n')
    .map((line, i) => ({ line, no: i + 1 }))
    .filter(({ line }) => line.includes("reason: 'archive'"));
  assert.ok(requests.length >= 1, 'index.js 必须有归档同步请求');
  for (const { line, no } of requests) {
    assert.match(
      line,
      /priority:\s*'immediate'/,
      `第 ${no} 行归档请求 ${line.trim()} 缺 priority:'immediate'，会落进 300ms 合并窗口`
    );
  }
});

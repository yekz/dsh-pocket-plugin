// 会话 id 提取：新建事件顶层字段全空时仍要从嵌套位置拿到 id。
import test from 'node:test';
import assert from 'node:assert/strict';

import { sessionIdCandidates, sessionIdOfEvent } from '../lib/event-id.mjs';

test('rawEvent.session.id 能定位新建会话', () => {
  const input = { session: {}, rawEvent: { type: 'session/new', session: { id: 'new-1' } } };
  assert.equal(sessionIdOfEvent(input), 'new-1');
});

test('rawEvent.session.sessionId 能定位事件', () => {
  assert.equal(sessionIdOfEvent({ rawEvent: { session: { sessionId: 's-2' } } }), 's-2');
});

test('rawEvent.data.sessionId 与 payload.sessionId 都能定位事件', () => {
  assert.equal(sessionIdOfEvent({ rawEvent: { data: { sessionId: 'd-1' } } }), 'd-1');
  assert.equal(sessionIdOfEvent({ rawEvent: { payload: { sessionId: 'p-1' } } }), 'p-1');
});

test('event.id 能定位事件，且候选路径名可用于调试', () => {
  const input = { rawEvent: { type: 'session/new', id: 'e-1' } };
  assert.equal(sessionIdOfEvent(input), 'e-1');
  const candidates = sessionIdCandidates(input);
  assert.deepEqual(candidates, [{ path: 'event.id', value: 'e-1' }]);
});

test('同步总线的 scope.sessionId 与 raw 事件都能被同一函数读取', () => {
  assert.equal(sessionIdOfEvent({ scope: { sessionId: 'scope-1' }, raw: { type: 'turn/start' } }), 'scope-1');
  assert.equal(sessionIdOfEvent({ scope: {}, raw: { session: { id: 'raw-1' } } }), 'raw-1');
});

test('空的、非字符串的候选被跳过；没有候选时返回空串', () => {
  assert.equal(sessionIdOfEvent({ session: { id: '', sessionId: 42 }, rawEvent: { sessionId: null } }), '');
  assert.equal(sessionIdOfEvent(undefined), '');
});

test('候选只含 id 值，不含问题正文等敏感内容', () => {
  const input = { rawEvent: { type: 'tool/call', data: { sessionId: 's-9', question: '敏感问题正文', title: '机密标题' } } };
  const text = JSON.stringify(sessionIdCandidates(input));
  assert.ok(text.includes('s-9'));
  assert.ok(!text.includes('敏感问题正文'));
  assert.ok(!text.includes('机密标题'));
});

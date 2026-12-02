import { test } from 'node:test';
import assert from 'node:assert/strict';
import { deriveTurns } from '../lib/native/history.mjs';

const user = (text, turn = 1) => ({
  seq: 1, type: 'user/message', time: 1000,
  data: { turn, source: { kind: 'user' }, content: [{ type: 'text', text }] },
});
const tool = (callId, turn = 1) => ({
  seq: 2, type: 'tool/call', time: 1100,
  data: { turn, name: 'bash', callId, arguments: '{}' },
});
const turnEnd = (kind, message, turn = 1, seq = 3) => ({
  seq, type: 'turn/end', time: 1200,
  data: { turn, reason: { kind, ...(message ? { error: { message } } : {}) } },
});

test('deriveTurns：turn/end error 在该 assistant 轮落一块轮内错误块', () => {
  const turns = deriveTurns([user('继续'), tool('c1'), turnEnd('error', '上游 429 限流')]);
  const assistants = turns.filter((t) => t.role === 'assistant');
  assert.equal(assistants.length, 1);
  const block = assistants[0].blocks.find((b) => b.kind === 'error');
  assert.ok(block, '失败要落进会话流的该轮，不能只在会话级 error 里');
  assert.equal(block.text, '上游 429 限流');
});

test('deriveTurns：错误只落在失败的那一轮，completed 轮不落块', () => {
  const turns = deriveTurns([
    user('第一轮'), tool('c1'), turnEnd('error', '第一轮失败', 1),
    user('继续', 2), tool('c2', 2), turnEnd('completed', '', 2, 4),
  ]);
  const assistants = turns.filter((t) => t.role === 'assistant');
  assert.equal(assistants.length, 2);
  assert.equal(assistants[0].blocks.filter((b) => b.kind === 'error').length, 1);
  assert.equal(assistants[1].blocks.filter((b) => b.kind === 'error').length, 0);
});

test('deriveTurns：同一轮重复的 turn/end error 不叠加第二块', () => {
  const turns = deriveTurns([user('继续'), tool('c1'), turnEnd('error', '限流', 1, 3), turnEnd('error', '限流', 1, 4)]);
  assert.equal(turns.find((t) => t.role === 'assistant').blocks.filter((b) => b.kind === 'error').length, 1);
});

test('deriveTurns：错误摘要取 code 兜底，两者都缺给默认文案', () => {
  const byCode = deriveTurns([
    user('继续'), tool('c1'),
    { seq: 3, type: 'turn/end', time: 1200, data: { turn: 1, reason: { kind: 'error', error: { code: 6004 } } } },
  ]);
  assert.equal(byCode.find((t) => t.role === 'assistant').blocks.find((b) => b.kind === 'error').text, '6004');
  const bare = deriveTurns([user('继续'), tool('c1'), turnEnd('error', '')]);
  assert.equal(bare.find((t) => t.role === 'assistant').blocks.find((b) => b.kind === 'error').text, '任务异常终止');
});

test('deriveTurns：aborted / completed 不落错误块', () => {
  for (const kind of ['completed', 'aborted']) {
    const turns = deriveTurns([user('继续'), tool('c1'), turnEnd(kind, '')]);
    assert.equal(turns.find((t) => t.role === 'assistant').blocks.some((b) => b.kind === 'error'), false, `${kind} 不该画失败`);
  }
});

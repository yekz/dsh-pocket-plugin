// 会话 id 提取的唯一口径。宿主跨版本的事件形状不一，顶层字段常常全空，
// 所以这里按固定优先级扫一遍所有可能的位置；同一份候选也供 debug 端点展示。

/** 按优先级取第一个非空字符串候选。 */
function pick(...values) {
  for (const value of values) {
    if (typeof value === 'string' && value !== '') return value;
  }
  return '';
}

/**
 * 列出所有 id 候选及它们的来源路径。
 * 接受两种形状：index.js 的 {session, rawEvent}，以及 syncBus 的 {scope, raw}。
 * 只取 id 值，不取事件正文——调用方可以安全地把结果写进调试缓冲。
 */
export function sessionIdCandidates(input) {
  if (!input || typeof input !== 'object') return [];
  const session = input.session;
  const raw = input.rawEvent ?? input.raw ?? input.event ?? null;
  const event = raw ?? input;
  const candidates = [
    ['scope.sessionId', input.scope?.sessionId],
    ['session.id', session?.id],
    ['session.sessionId', session?.sessionId],
    ['rawEvent.sessionId', event?.sessionId],
    ['rawEvent.session.id', event?.session?.id],
    ['rawEvent.session.sessionId', event?.session?.sessionId],
    ['rawEvent.data.sessionId', event?.data?.sessionId],
    ['rawEvent.payload.sessionId', event?.payload?.sessionId],
    ['event.id', raw ? event?.id : input.id],
  ];
  return candidates
    .filter(([, value]) => typeof value === 'string' && value !== '')
    .map(([path, value]) => ({ path, value }));
}

/** 取最可信的那一个候选；没有就返回空串，让调用方走全量回落。 */
export function sessionIdOfEvent(input) {
  return sessionIdCandidates(input)[0]?.value ?? '';
}
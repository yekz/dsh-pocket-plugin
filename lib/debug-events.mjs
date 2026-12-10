// 会话事件诊断缓冲：只记键名与 id 候选，不记问题/标题等正文。
// 端点由代理统一 authCheck 保护，未带 PIN 的请求到不了这里。
import { sendJson } from './http-json.mjs';
import { sessionIdCandidates, sessionIdOfEvent } from './event-id.mjs';

/** debug 事件端点（本地短路，不转发上游）。 */
export const DEBUG_EVENTS_PATH = '/__dsh-pocket/debug/events';
/** 环形缓冲默认容量。 */
export const DEBUG_EVENTS_MAX = 100;
const MAX_KEYS = 40;
const MAX_TEXT = 128;

function keysOf(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return [];
  return Object.keys(value).slice(0, MAX_KEYS);
}
function textOf(value) {
  return typeof value === 'string' ? value.slice(0, MAX_TEXT) : '';
}

/**
 * @param {object} [opts]
 * @param {number} [opts.max] 环形容量。
 * @param {()=>number} [opts.now] 时钟（测试注入）。
 */
export function createDebugEventsBuffer({ max = DEBUG_EVENTS_MAX, now = () => Date.now() } = {}) {
  const items = [];
  const limit = Number.isInteger(max) && max > 0 ? max : DEBUG_EVENTS_MAX;

  function record(session, rawEvent) {
    const input = { session, rawEvent };
    items.push({
      at: now(),
      type: textOf(rawEvent?.type),
      keys: keysOf(rawEvent),
      sessionKeys: keysOf(session),
      nestedKeys: {
        session: keysOf(rawEvent?.session),
        data: keysOf(rawEvent?.data),
        payload: keysOf(rawEvent?.payload),
      },
      candidates: sessionIdCandidates(input),
      resolved: sessionIdOfEvent(input),
    });
    if (items.length > limit) items.splice(0, items.length - limit);
  }

  function list() {
    return { at: now(), total: items.length, items: items.map((item) => ({ ...item })) };
  }

  /** 只读 GET；POST/PUT 等一律 405，端点本身不改任何状态。 */
  function handleRequest(req, res) {
    const url = new URL(req.url ?? '/', 'http://localhost');
    if (url.pathname !== DEBUG_EVENTS_PATH) {
      sendJson(res, 404, { error: 'not-found' });
      return;
    }
    if (String(req.method ?? 'GET').toUpperCase() !== 'GET') {
      sendJson(res, 405, { error: 'method-not-allowed' });
      return;
    }
    sendJson(res, 200, list());
  }

  return { record, list, handleRequest };
}
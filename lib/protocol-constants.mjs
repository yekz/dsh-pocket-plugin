// 跨模块共享常量的稳定导出面。事实源是 contracts/domains/*.json。
// 生成物禁手改；消费者只认这里的导出名，不关心生成器里的字段名。
import {
  NODEKEY_PATTERN,
  LIMITS_NATIVE_IMAGE_BASE64_MAX,
  LIMITS_SSE_HEARTBEAT_MS,
  FRAME_SNAPSHOT_EVENT,
  FRAME_PATCH_EVENT,
  FRAME_SIGNAL_EVENT,
  FRAME_OP_UPSERT,
  FRAME_OP_REMOVE,
} from './generated/contracts.mjs';

/** 手机 nodekey 判据：契约给出模式串，这里构造 RegExp 供 .test() 使用。 */
export const NODEKEY_RE = new RegExp(NODEKEY_PATTERN);

/** 原生端点单张图片 base64 上限。 */
export const NATIVE_IMAGE_BASE64_MAX = LIMITS_NATIVE_IMAGE_BASE64_MAX;

/** SSE 心跳间隔。 */
export const SSE_HEARTBEAT_MS = LIMITS_SSE_HEARTBEAT_MS;

/** 会话推流帧名与操作名；事实源是 contracts/domains/sessions-frame.json。 */
export const SESSIONS_FRAME_SNAPSHOT = FRAME_SNAPSHOT_EVENT;
export const SESSIONS_FRAME_PATCH = FRAME_PATCH_EVENT;
export const SESSIONS_FRAME_SIGNAL = FRAME_SIGNAL_EVENT;
export const SESSIONS_OP_UPSERT = FRAME_OP_UPSERT;
export const SESSIONS_OP_REMOVE = FRAME_OP_REMOVE;

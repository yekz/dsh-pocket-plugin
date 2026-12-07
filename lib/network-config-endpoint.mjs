// 启动时网络配置自愈：把插件算出的当前内网地址交给 App。
// 与积分端点同构：挂在代理已有的 3081 端口，走 proxy 统一 ?token= 鉴权，不转发上游。

/** 内网配置端点路径（SSOT：proxy 短路与 Rust 请求都引用它）。 */
export const NETWORK_CONFIG_PATH = '/__dsh-pocket/network-config';

/**
 * @param {{ lanUrl: () => Promise<string|null>|string|null }} options
 */
export function createNetworkConfigEndpoint({ lanUrl }) {
  async function handleRequest(req, res) {
    const send = (code, obj) => {
      const body = JSON.stringify(obj);
      try {
        res.writeHead(code, {
          'content-type': 'application/json; charset=utf-8',
          'cache-control': 'no-store',
          'content-length': Buffer.byteLength(body),
        });
        res.end(body);
      } catch { try { res.destroy(); } catch { /* 已断开 */ } }
    };
    let pathname;
    try { pathname = new URL(req.url ?? '/', 'http://localhost').pathname; } catch {
      return send(400, { ok: false, error: 'bad-request' });
    }
    if (pathname !== NETWORK_CONFIG_PATH) return send(404, { ok: false, error: 'not-found' });
    if (req.method !== 'GET') return send(405, { ok: false, error: 'method-not-allowed' });
    try {
      const value = await lanUrl();
      return send(200, { ok: true, value: { lanUrl: typeof value === 'string' ? value : '' } });
    } catch (err) {
      return send(200, { ok: false, error: String(err?.message ?? err) });
    }
  }
  return { handleRequest };
}

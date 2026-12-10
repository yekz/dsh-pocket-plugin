// dsh-pocket 网页客户端：
//   1. 设置页签「手机远程 APP」（局域网/公网二维码 + 更新/重启提示）
//   2. 移动端适配（移植自 MIT 项目 dsh-web-mobile，见 client/mobile/LICENSE.dsh-web-mobile）
//
// 手机扫码打开的就是电脑上的 dsh web，实时同步；窄屏自动变成抽屉布局。
//
// 只做扫码同屏：浏览器推送依赖 Google FCM 等境外服务，国内直连不可用，不接入。

import { createElement as h, memo, useEffect, useRef, useState, useSyncExternalStore } from 'react';

import { POCKET_RPC_CHANNEL, POCKET_ENDPOINTS, MOBILE_RIGHTBAR_ATTRIBUTE, MOBILE_RIGHTBAR_EVENT, MIN_LENGTH, MAX_LENGTH, redactStatus, compareVersions } from './api.js';
import { mobileApply } from './mobile/mobile-apply.tsx';
import {
  NS as POCKET_NS,
  MOBILE_NS,
  LOCALE_IDS,
  LANGUAGE_LABELS,
  LANGUAGE_SHORT_LABELS,
  bindTranslate,
  dictionariesFor,
  normalizeLocale,
  resolveCopyLocale,
} from './i18n/index.js';

const name = 'dsh-pocket';
const inject = ['slots', 'connection', 'layout', 'locale', 'sessionLogDownload'];

// pocket 品牌 app 图标（与 icon.svg 同一枚几何 P：浅底、深色 P、红色块）。
// 设置页页头与设置菜单条目共用，避免两处出现不同图形。size 默认 34（页头），
// 设置菜单传入宿主给的 16px。
const AppIcon = ({ size = 34 }) => h('svg', {
  viewBox: '0 0 36 36', width: size, height: size, 'aria-label': 'DSH Pocket',
  style: { display: 'block', flexShrink: 0 },
},
  h('rect', { width: 36, height: 36, rx: 8, fill: '#F4F3EE' }),
  h('g', { fill: '#121211' },
    h('rect', { x: 9, y: 8, width: 3.4, height: 20 }),
    h('rect', { x: 12.4, y: 8, width: 10, height: 3.4 }),
    h('rect', { x: 22.4, y: 11.4, width: 3.4, height: 3.4 }),
    h('rect', { x: 12.4, y: 14.8, width: 10, height: 3.4 }),
  ),
  h('rect', { x: 22.4, y: 21.2, width: 3.4, height: 3.4, fill: '#D2341F' }),
);

// 词典在 client/i18n/（单源）；这里只做「取 key → 替换 {占位符} → 字符串」。
// 不依赖 DSH t() 的插值能力，避免行为不一致。
function fmt(t, key, vars) {
  let s = t(key);
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      s = String(s).split(`{${k}}`).join(String(v));
    }
  }
  return s;
}


// 设置页样式（与 dsh-connect-credits 设置页同一套瑞士网格语言）。
// 只在客户端 apply 时注入一次；宿主令牌全部带兜底值，深浅主题都跟随 DSH。
const SETTINGS_CSS = `
.pocket-set{display:flex;flex-direction:column;max-width:760px;padding:4px 2px 28px;color:var(--dsw-alias-label-primary);font-size:13px;line-height:1.6}
.pocket-set-mast{display:grid;grid-template-columns:96px minmax(0,1fr);gap:24px;border-top:3px solid var(--dsw-alias-label-primary);padding-top:16px}
.pocket-set-index{font-size:12px;font-weight:700;letter-spacing:.08em;color:var(--dsw-alias-brand-primary,#5686fe);padding-top:6px}
.pocket-set-title{font-size:32px;line-height:1.2;font-weight:700;letter-spacing:-.02em;margin:0}
.pocket-set-langs{display:flex;align-items:center;gap:2px;flex-wrap:wrap;margin:-2px 0 8px}
.pocket-set-lang{font:inherit;font-size:12px;font-weight:600;line-height:1;letter-spacing:.02em;color:var(--dsw-alias-label-tertiary,#6b7280);background:none;border:0;border-radius:4px;padding:4px 5px;cursor:pointer}
.pocket-set-lang:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.05))}
.pocket-set-lang[data-active=true]{color:var(--dsw-alias-brand-primary,#5686fe)}
.pocket-set-lang:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#5686fe);outline-offset:1px}
.pocket-set-lang-sep{font-size:11px;color:var(--dsw-alias-border-l3,#c9ced6);user-select:none}
.pocket-set-intro{max-width:58ch;font-size:12px;line-height:1.7;color:var(--dsw-alias-label-secondary);margin:10px 0 0}
.pocket-set-app{display:flex;align-items:center;gap:10px;margin-top:16px;padding:10px 12px;border:1px solid color-mix(in srgb,var(--dsw-alias-brand-primary,#5686fe) 45%,transparent);border-left:3px solid var(--dsw-alias-brand-primary,#5686fe);border-radius:6px;text-decoration:none;color:var(--dsw-alias-label-secondary);background:color-mix(in srgb,var(--dsw-alias-brand-primary,#5686fe) 10%,transparent);transition:background .16s ease}
.pocket-set-app:hover{background:color-mix(in srgb,var(--dsw-alias-brand-primary,#5686fe) 16%,transparent);text-decoration:none}
.pocket-set-app-icon{flex:0 0 auto;display:block}
.pocket-set-app-text{flex:1 1 auto;min-width:0;font-size:12px;line-height:1.5;display:flex;flex-direction:column;gap:1px}
.pocket-set-app-text strong{color:var(--dsw-alias-label-primary);font-weight:600;font-size:13px}
.pocket-set-app-arrow{flex:0 0 auto;font-size:14px;color:var(--dsw-alias-brand-primary,#5686fe)}
.pocket-set-link{font:inherit;font-size:12px;color:var(--dsw-alias-brand-primary,#5686fe);text-decoration:none;background:none;border:0;padding:0;cursor:pointer}
.pocket-set-link:hover{text-decoration:underline}
.pocket-set-kicker{font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--dsw-alias-label-tertiary,#6b7280);margin:16px 0 8px}
.pocket-set-philo{margin:0;padding-left:16px;font-size:12px;line-height:1.7;color:var(--dsw-alias-label-secondary)}
.pocket-set-philo li{margin-bottom:3px}
.pocket-set-banner{display:flex;align-items:center;gap:10px;margin-top:20px;padding:9px 12px;border:1px solid var(--dsw-alias-border-l2,#e2e5ea);border-left:3px solid var(--dsw-alias-state-warn-primary,#e08a00);border-radius:6px;background:var(--dsw-alias-bg-layer-2,#f7f8fa)}
.pocket-set-banner[data-tone=ok]{border-left-color:var(--dsw-alias-state-success-primary,#009273)}
.pocket-set-banner-dot{width:7px;height:7px;border-radius:50%;flex:0 0 auto;background:var(--dsw-alias-state-warn-primary,#e08a00)}
.pocket-set-banner[data-tone=ok] .pocket-set-banner-dot{background:var(--dsw-alias-state-success-primary,#009273)}
.pocket-set-banner-title{font-size:13px;font-weight:600;line-height:1.5}
.pocket-set-section{margin-top:36px}
.pocket-set-section-head{display:grid;grid-template-columns:96px minmax(0,1fr);gap:24px;align-items:baseline;border-bottom:1px solid var(--dsw-alias-label-primary);padding-bottom:8px}
.pocket-set-section-no{font-size:12px;font-weight:700;letter-spacing:.08em;color:var(--dsw-alias-brand-primary,#5686fe)}
.pocket-set-section-title{font-size:18px;font-weight:700;letter-spacing:.02em;margin:0}
.pocket-set-section-body{padding-left:120px;padding-top:2px}
.pocket-set-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px 24px;align-items:center;padding:14px 0;border-bottom:1px solid var(--dsw-alias-border-l2,#e2e5ea)}
.pocket-set-row-main{min-width:0}
.pocket-set-row-title{font-size:13px;font-weight:600;color:var(--dsw-alias-label-primary)}
.pocket-set-row-desc{font-size:12px;line-height:1.6;color:var(--dsw-alias-label-secondary);margin-top:3px;max-width:56ch}
.pocket-set-row-ctl{display:flex;align-items:center;gap:10px;justify-self:end}
.pocket-set-row-body{grid-column:1 / -1;padding-top:10px}
.pocket-set-sub{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 20px;align-items:center;margin-left:6px;padding:10px 0 10px 18px;border-left:1px solid var(--dsw-alias-border-l2,#e2e5ea)}
.pocket-set-sub-title{font-size:12.5px;font-weight:600;color:var(--dsw-alias-label-primary)}
.pocket-set-sub-body{grid-column:1 / -1}
.pocket-set-note{font-size:12px;line-height:1.7;color:var(--dsw-alias-label-secondary)}
.pocket-set-note.warn{color:var(--dsw-alias-state-warn-primary,#e08a00)}
.pocket-set-note.ok{color:var(--dsw-alias-state-success-primary,#009273)}
.pocket-set-pin{font-family:ui-monospace,Menlo,monospace;font-size:13px;letter-spacing:1px;color:var(--dsw-alias-label-primary)}
.pocket-set-state{display:inline-flex;align-items:center;gap:6px;font-size:12px;white-space:nowrap;color:var(--dsw-alias-label-secondary)}
.pocket-set-state-dot{width:6px;height:6px;border-radius:50%;flex:0 0 auto;background:var(--dsw-alias-label-tertiary,#6b7280)}
.pocket-set-state[data-on=true] .pocket-set-state-dot{background:var(--dsw-alias-state-success-primary,#009273)}
.pocket-set-switch{position:relative;box-sizing:border-box;flex:0 0 36px;width:36px;height:20px;padding:0;border:0;border-radius:999px;cursor:pointer;font:inherit;background:color-mix(in srgb,var(--dsw-alias-label-primary,#16181d) 24%,transparent);transition:background .18s ease}
.pocket-set-switch[data-on=true]{background:var(--dsw-alias-brand-primary,#5686fe)}
.pocket-set-switch:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#5686fe);outline-offset:2px}
.pocket-set-switch-thumb{position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.3);transition:transform .18s ease}
.pocket-set-switch[data-on=true] .pocket-set-switch-thumb{transform:translateX(16px)}
// 全页唯一的按钮规格：行内 28px、弹框 32px（用内联 height 覆盖），5px 圆角。
// 颜色只靠 data-tone 分：默认次级 / primary 主色 / danger 危险色，尺寸完全一致。
.pocket-set-btn{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;height:28px;padding:0 12px;font:inherit;font-size:12px;line-height:1;border-radius:5px;border:1px solid var(--dsw-alias-border-l2,#e2e5ea);background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-primary);cursor:pointer;white-space:nowrap;transition:border-color .16s ease,background .16s ease}
.pocket-set-btn:hover{border-color:var(--dsw-alias-brand-primary,#5686fe)}
.pocket-set-btn:disabled{opacity:.5;cursor:not-allowed}
.pocket-set-btn[data-tone=primary]{background:var(--dsw-alias-brand-primary,#5686fe);border-color:var(--dsw-alias-brand-primary,#5686fe);color:var(--dsw-alias-label-primary-foreground,#fff)}
.pocket-set-btn[data-tone=danger]{color:var(--dsw-alias-state-error-primary,#dc2626)}
.pocket-set-btn[data-tone=danger]:hover{border-color:var(--dsw-alias-state-error-primary,#dc2626)}
.pocket-set-copy{flex:0 0 auto;font:inherit;font-size:11.5px;line-height:1;height:28px;padding:0 10px;border-radius:5px;border:1px solid var(--dsw-alias-border-l2,#e2e5ea);background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-secondary);cursor:pointer;white-space:nowrap}
.pocket-set-copy:hover{border-color:var(--dsw-alias-brand-primary,#5686fe);color:var(--dsw-alias-brand-primary,#5686fe)}
.pocket-set-qr{display:flex;gap:16px;align-items:flex-start;padding:16px 0 12px}
.pocket-set-qr img{flex:0 0 auto;display:block;border-radius:8px;border:1px solid var(--dsw-alias-border-l2,#e2e5ea);background:#fff}
.pocket-set-qr-main{min-width:0;flex:1 1 auto;padding-top:2px}
.pocket-set-qr-title{font-size:14px;font-weight:600;margin-bottom:4px}
.pocket-set-qr-hint{font-size:12px;line-height:1.7;color:var(--dsw-alias-label-secondary)}
.pocket-set-payload{display:flex;gap:8px;align-items:stretch}
.pocket-set-payload input{flex:1 1 auto;min-width:0;font:12px/1.6 ui-monospace,Menlo,monospace;padding:7px 9px;border-radius:5px;border:1px solid var(--dsw-alias-border-l2,#e2e5ea);background:var(--dsw-alias-bg-layer-2,#f7f8fa);color:inherit;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pocket-set-addr{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--dsw-alias-border-l2,#e2e5ea)}
.pocket-set-addr:last-child{border-bottom:0}
.pocket-set-addr-label{flex:0 0 auto;font-size:12px;color:var(--dsw-alias-label-secondary)}
.pocket-set-addr-text{flex:1 1 auto;min-width:0;font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--dsw-alias-label-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pocket-set-input{box-sizing:border-box;font:inherit;font-size:12.5px;height:28px;padding:0 8px;border-radius:5px;border:1px solid var(--dsw-alias-border-l2,#e2e5ea);background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-primary);outline:none}
.pocket-set-input:focus{border-color:var(--dsw-alias-brand-primary,#5686fe)}
.pocket-set-select{box-sizing:border-box;font:inherit;font-size:12.5px;height:28px;padding:0 8px;border-radius:5px;border:1px solid var(--dsw-alias-border-l2,#e2e5ea);background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-primary)}
.pocket-set-field{display:flex;flex-direction:column;gap:4px;font-size:12px;color:var(--dsw-alias-label-secondary)}
.pocket-set-foot{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:32px;padding-top:10px;border-top:1px solid var(--dsw-alias-border-l2,#e2e5ea);font-size:12px;color:var(--dsw-alias-label-tertiary,#6b7280)}
`;

function applyMobileRightbarSetting(enabled) {
  const on = enabled !== false;
  document.body?.setAttribute(MOBILE_RIGHTBAR_ATTRIBUTE, on ? 'on' : 'off');
  window.dispatchEvent(new CustomEvent(MOBILE_RIGHTBAR_EVENT, { detail: { enabled: on } }));
}

// 浅比较两次 status 响应是否等价（性能修复 P0-2 / P0-3）。
// 为什么不直接 JSON.stringify 比：status 里带三张 base64 二维码
// （lanQr 1.94 KB + tunnelQr 2.59 KB + addQr 5.06 KB ≈ 9.6 KB/次），序列化整份
// 反而比逐字段比更贵。data URL 由同一组地址/密码生成，内容不变时字符串逐字节相同
// —— JS 字符串按值比较，所以顶层直接 === 就能判等。
// 数组（lanCandidates）与小对象（tunnelConfig）引用每次都变，逐项比一层即可，
// 它们内部都是原始值。
function sameValue(a, b) {
  if (a === b) return true;
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i += 1) if (a[i] !== b[i]) return false;
    return true;
  }
  if (a !== null && b !== null && typeof a === 'object' && typeof b === 'object') {
    const ka = Object.keys(a);
    const kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    for (const k of ka) if (a[k] !== b[k]) return false;
    return true;
  }
  return false;
}

// 二维码渲染拆成独立 memo 子组件（性能修复 P0-3）。
// 为什么：三张二维码是 220×220 的 base64 data URL（1.94 + 2.59 + 5.06 KB），
// 只要父组件因为任何别的状态（倒计时 tick、busy、toast、表单输入……）重渲染，
// 它们就会跟着重建 <img> 节点——memo 的浅比较让 src/url/hint 没变时直接跳过
// 整个子树，浏览器不会重新解码这三张图。与 sameStatus 是两道独立的防线：
// sameStatus 挡住「数据没变」的重渲染，memo 挡住「数据没变但父组件别的原因重渲染」。
const QrImage = memo(function QrImage({ src, alt, style }) {
  return h('img', { src, alt, style });
});


function sameStatus(prev, next) {
  if (prev === next) return true;
  if (prev === null || prev === undefined || next === null || next === undefined) return false;
  const ka = Object.keys(prev);
  const kb = Object.keys(next);
  if (ka.length !== kb.length) return false;
  for (const k of ka) if (!sameValue(prev[k], next[k])) return false;
  return true;
}

function PocketSettingsTab({ rpcCall, t, locale }) {
  // 直接订阅 DSH locale：插件不保存独立语言偏好，语言选择器与 DSH 同步。
  const localeSnapshot = useSyncExternalStore(locale.subscribe, locale.getSnapshot);
  // 顶部一键切换只提供插件完整支持的五种语言；DSH 选了别的语言时没有高亮项。
  const activeCopyLocale = normalizeLocale(localeSnapshot.active);

  const [status, setStatus] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [tunnelState, setTunnelState] = useState(null); // 隧道进度 {phase, detail, startedAt}
  const [restartNotice, setRestartNotice] = useState(false); // 重启后提示
  const [updateInfo, setUpdateInfo] = useState(null); // { current, latest, updating, result, startedAt } | null
  const [updateConfirmOpen, setUpdateConfirmOpen] = useState(false); // 更新前显式确认（预览版本后安装）
  const [isDesktop, setIsDesktop] = useState(false); // DSH Desktop（Electron）环境：更新/重启由桌面版管理
  // 浏览器通知权限：由代理注入的脚本暴露在 window.__dshPocketNotify（页面同源，
  // 只要本次页面注入成功就能读到）。设置页只负责「问一次权限」+ 展示当前状态。
  const [notifyPerm, setNotifyPerm] = useState('unknown');
  const [now, setNow] = useState(Date.now()); // 每秒 tick，驱动倒计时
  // 明文 PIN 与组合二维码按需从独立 RPC 端点取（安全修复 P0）：
  // status 每 3 秒轮询一次，只回 tokenSet/lanTokenSet 布尔，不再回明文 PIN 与 addQr 组合码。
  // 单张二维码 data URL 仍随 status 下发，供设置页直接渲染。
  const [pins, setPins] = useState({ public: '', lan: '' });
  const [addInfo, setAddInfo] = useState(null);

  // 进行中操作的「已等待 X 秒」倒计时。只有更新中 / 重启中 / 隧道开启中才注册
  // 定时器，状态结束即 clearInterval；判据是这三个布尔，闲置时零定时器。
  // now 只作为让 elapsed() 重新求值的渲染触发器，没有人直接读它的值。
  const counting = updateInfo?.updating === true
    || updateInfo?.restarting === true
    || ['downloading', 'starting', 'registering'].includes(tunnelState?.phase);
  useEffect(() => {
    if (!counting) return;
    setNow(Date.now()); // 启动瞬间先对一次表，别让倒计时呆立一秒
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [counting]);
  const elapsed = (startedAt) => (startedAt ? Math.max(0, Math.floor((Date.now() - startedAt) / 1000)) : 0);

  const call = async (endpoint, payload) => {
    const res = await rpcCall(endpoint, payload);
    if (!res?.ok) throw new Error(res?.error?.message ?? t('rpcFailed'));
    return res.value;
  };

  // 明文 PIN 与组合二维码走独立 RPC 端点（安全修复 P0）。
  // 这三个值不再出现在 3 秒一次的状态轮询里；地址变化（隧道开/关）时重新取一次，
  // 保证二维码与密码跟着当前地址走。
  // 代次：三发 RPC 慢回包可能在新地址生效后才回来，只有最后一发的回包能落（审计 F12）。
  const secretsGen = useRef(0);
  const loadSecrets = async () => {
    const gen = ++secretsGen.current;
    try {
      const [pub, lan, qr] = await Promise.all([
        call(POCKET_ENDPOINTS.revealPin, { which: 'public' }).catch(() => null),
        call(POCKET_ENDPOINTS.revealPin, { which: 'lan' }).catch(() => null),
        call(POCKET_ENDPOINTS.addQr, {}).catch(() => null),
      ]);
      if (gen !== secretsGen.current) return;
      setPins({ public: pub?.pin ?? '', lan: lan?.pin ?? '' });
      setAddInfo(qr);
    } catch { /* 忽略瞬时失败 */ }
  };

  const load = async () => {
    try {
      const s = await call(POCKET_ENDPOINTS.status, {});
      // status 每 3 秒返回一次，三张 base64 二维码约 9.6 KB。内容没变时沿用旧对象，
      // React 就能整树跳过二维码、候选地址与密码行的重建。
      // 判据：浅比较等价就返回 prev；setStatus 用函数式更新读取 prev，避免把
      // status 加进 load 的闭包依赖（load 由定时器反复调用）。
      setStatus((prev) => (sameStatus(prev, s) ? prev : s));
      applyMobileRightbarSetting(s.mobileRightbarEnabled);
      // tunnelState 同理：进度对象引用每次都是新的，内容相同就不换。
      setTunnelState((prev) => (sameStatus(prev, s.tunnelState ?? null) ? prev : (s.tunnelState ?? null)));
      if (s.desktop) setIsDesktop(true);
      if (s.restartNotice) {
        // 新进程确认起来了：显示一次「已重启」，清掉旧的更新横幅（单状态，不并存），
        // 然后自动刷新页面加载新代码——不用用户手动刷新
        setRestartNotice(true);
        setUpdateInfo(null);
        if (!sessionStorage.getItem('dshp-auto-reloaded')) {
          sessionStorage.setItem('dshp-auto-reloaded', '1');
          setTimeout(() => { try { location.reload(); } catch { /* 忽略 */ } }, 2000);
        }
      }
    } catch { /* 忽略瞬时失败 */ }
  };

  // 状态轮询：定时器每 3 秒醒一次；document.hidden 为真时跳过 RPC，重新可见时
  // 立即刷一次。判据：可见状态下 3 秒取一次 status，隐藏时零请求。
  // restartNotice 的自动刷新由 load() 触发，页面重新可见时会补上隐藏期错过的那次。
  useEffect(() => {
    load();
    loadSecrets();
    const t = setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      load();
    }, 3000);
    const onVisible = () => {
      if (!document.hidden) load();
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      clearInterval(t);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);

  // 通知权限只能由浏览器给：每 2 秒读一次（用户在地址栏改了权限也能同步）
  useEffect(() => {
    setNotifyPerm(readNotifyPerm());
    const t = setInterval(() => setNotifyPerm(readNotifyPerm()), 2000);
    return () => clearInterval(t);
  }, []);

  // 每次页面加载清掉自动刷新标记——这样下次重启（更新后）才能再次触发自动刷新
  useEffect(() => {
    try { sessionStorage.removeItem('dshp-auto-reloaded'); } catch { /* 忽略 */ }
  }, []);

  // 版本检测：host 当前版本 vs npm registry latest（registry 带 CORS *）
  // 两种情况显示横幅：① 有新版可更新；② 磁盘已更新但进程还是旧代码（重启生效）
  // cache: 'no-store' —— registry 响应带缓存头，浏览器会缓存旧版本号导致「小版本不提示」
  // 周期重查（每 5 分钟）：npm registry 的 /latest 走 CDN 边缘缓存，刚发布后打开页面
  // 可能拿到旧版本号——周期性重查让更新提示在缓存刷新后自动出现，不用重开页面。
  // 桌面端（isDesktop）：更新/重启由 DSH Desktop 管理，这里不做版本检测、不显示更新横幅
  useEffect(() => {
    if (isDesktop) return;
    let alive = true;
    const check = async () => {
      try {
        const v = await call(POCKET_ENDPOINTS.version, {});
        const meta = await (await fetch('https://registry.npmjs.org/dsh-pocket-plugin/latest', { cache: 'no-store' })).json();
        if (!alive) return;
        const latest = typeof meta?.version === 'string' ? meta.version : null;
        if (latest && v.current && compareVersions(latest, v.current) > 0) {
          setUpdateInfo({ current: v.current, latest, updating: false, result: null });
        } else if (v.current && v.loaded && compareVersions(v.current, v.loaded) > 0) {
          // 已更新未重启：显示「已更新，重启生效」+ 重启按钮
          setUpdateInfo({ current: v.current, latest: v.current, updating: false, result: 'ok', updated: true });
        }
      } catch { /* 网络失败静默 */ }
    };
    check();
    const t = setInterval(check, 5 * 60 * 1000);
    return () => { alive = false; clearInterval(t); };
  }, [isDesktop]);

  // 重启宿主（更新生效必需：刷新页面不会重载服务端代码）
  const restartPocket = async () => {
    setUpdateInfo((u) => ({ ...u, restarting: true, startedAt: Date.now() }));
    try {
      // 宿主 500ms 后自杀，RPC 响应可能来不及送达 → 3 秒超时兜底，别让按钮永远卡「重启中…」
      await Promise.race([
        call(POCKET_ENDPOINTS.restart, {}),
        new Promise((_, rej) => setTimeout(() => rej(new Error('restart requested (no reply within 3s)')), 3000)),
      ]);
      setUpdateInfo((u) => ({ ...u, restarting: true, result: 'ok' }));
    } catch (err) {
      // 网络断连/超时同样视为「已请求重启」——旧进程即将退出，等新进程起来后刷新即可。
      // 3s 兜底超时文案是 "restart requested ..."，显式纳入软失败，别判成硬失败（M-15）。
      const msg = String(err?.message ?? '');
      if (/connection|socket|fetch|network|abort|cancelled|ECONN|disconnect|closed|timeout|restart requested/i.test(msg)) {
        setUpdateInfo((u) => ({ ...u, restarting: true, result: 'ok' }));
        return;
      }
      setUpdateInfo((u) => ({ ...u, restarting: false, result: 'fail', output: err.message }));
    }
  };

  // 一键更新：调宿主 dsh plugin update（成功后宿主自动重启生效，用户只点一次）
  const runUpdate = async () => {
    setUpdateInfo((u) => ({ ...u, updating: true, result: null, startedAt: Date.now() }));
    try {
      const r = await call(POCKET_ENDPOINTS.update, {});
      setUpdateInfo((u) => ({
        ...u,
        updating: false,
        result: r.ok ? 'ok' : 'fail',
        autoRestart: r.autoRestart === true,
        output: r.output ?? r.error,
      }));
    } catch (err) {
      setUpdateInfo((u) => ({ ...u, updating: false, result: 'fail', output: err.message }));
    }
  };

  // 安全免责声明（issue #31）：每次开启公网都必须先弹框勾选「我已知情」。
  // 服务端同样强制（tunnel.start 需 disclaimer: true），防绕过前端直接调 RPC。

  const [disclaimerOpen, setDisclaimerOpen] = useState(false);
  const [disclaimerChecked, setDisclaimerChecked] = useState(false);

  const doStartTunnel = async () => {
    // 公网只有自建中转一条路：配置没配齐就不发起（服务端同样会拒绝）
    const cfg = status?.tunnelConfig;
    if (!cfg?.relayUrl || !cfg?.relaySecretSet) {
      setError(t('selfNeedCfg'));
      return;
    }
    setBusy(true);
    setError(null);
    setTunnelState({ phase: 'starting', detail: t('tunnelStartingDetail'), startedAt: Date.now() });
    try {
      setStatus(await call(POCKET_ENDPOINTS.tunnelStart, { disclaimer: true }));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };
  const startTunnel = () => {
    // 每次开启都弹免责确认（勾选后才能继续）
    setDisclaimerChecked(false);
    setDisclaimerOpen(true);
  };
  const confirmDisclaimer = () => {
    if (!disclaimerChecked) return; // 未勾选不允许
    setDisclaimerOpen(false);
    doStartTunnel();
  };

  const stopTunnel = async () => {
    try { setStatus(await call(POCKET_ENDPOINTS.tunnelStop, {})); } catch { /* 忽略 */ }
  };

  // 自建中转：编辑态 { url, secret, err } | null；secret 留空 = 保持已存的密钥不变
  const [relayCfg, setRelayCfg] = useState(null);
  const saveRelayTunnel = async () => {
    try {
      setStatus(await call(POCKET_ENDPOINTS.tunnelSetConfig, {
        mode: 'self',
        relayUrl: relayCfg?.url ?? '',
        relaySecret: relayCfg?.secret || undefined,
      }));
      setRelayCfg(null);
    } catch (err) {
      setRelayCfg((c) => ({ ...c, err: err.message }));
    }
  };

  // 恢复出厂设置：清本机设置 + 重设随机密码（弹窗确认；RPC 端也强制校验 confirm）
  const [resetOpen, setResetOpen] = useState(false);
  const doFactoryReset = async () => {
    setResetOpen(false);
    setBusy(true);
    setError(null);
    try {
      const next = await call(POCKET_ENDPOINTS.pocketReset, { confirm: true });
      setStatus(next);
      applyMobileRightbarSetting(next.mobileRightbarEnabled);
      setRelayCfg(null);
      setCustomPin(null);
      setAdvOpen(false);
      // 重置后密码与二维码全变了，旧明文不能留（M-17）。
      loadSecrets();
      showToast(t('resetDone'));
    } catch (err) {
      setError(err.message);
      showToast(t('resetFailed'));
    } finally {
      setBusy(false);
    }
  };

  // 刷新局域网访问密码（旧密码立即作废）：新明文直接进本地 pins，不写 status
  const refreshLanPin = async () => {
    try {
      const r = await call(POCKET_ENDPOINTS.lanTokenRefresh, {});
      setPins((p) => ({ ...p, lan: r.lanToken ?? '' }));
      // 组合二维码里带旧密码，一起刷新
      const qr = await call(POCKET_ENDPOINTS.addQr, {}).catch(() => null);
      setAddInfo(qr);
    } catch { /* 忽略 */ }
  };

  // 局域网访问密码开关（issue #24）：默认开启；关闭后局域网扫码直连（公网不受影响）
  const setLanAuth = async (on) => {
    try {
      const r = await call(POCKET_ENDPOINTS.lanAuthSetEnabled, { on });
      setStatus((s) => ({ ...s, lanAuthEnabled: r.lanAuthEnabled }));
    } catch { /* 忽略 */ }
  };

  // 读/申请通知权限。权限是浏览器按 origin 记的，申请必须发生在用户手势里
  // （点这个按钮就是手势），所以能给用户一个「现在允许」的明确入口。
  const readNotifyPerm = () => {
    try {
      const api = globalThis.__dshPocketNotify;
      if (api?.permission) return api.permission();
      return globalThis.Notification?.permission ?? 'unsupported';
    } catch { return 'unsupported'; }
  };
  const requestNotifyPerm = async () => {
    try {
      const api = globalThis.__dshPocketNotify;
      const next = api?.requestPermission
        ? await api.requestPermission()
        : await globalThis.Notification.requestPermission();
      setNotifyPerm(next ?? readNotifyPerm());
    } catch {
      setNotifyPerm(readNotifyPerm());
    }
  };

  const setNotify = async (on) => {
    try {
      const r = await call(POCKET_ENDPOINTS.notifySetEnabled, { on });
      const enabled = r.notifyEnabled !== false;
      setStatus((s) => ({ ...s, notifyEnabled: enabled }));
      // 打开开关就顺手问一次权限：用户点这个开关的意图就是要收通知
      if (enabled && readNotifyPerm() === 'default') void requestNotifyPerm();
    } catch (err) {
      setError(err.message);
    }
  };

  // 逐类型开关：只关掉这一类事件，其它类照旧。乐观更新 + 失败回滚，
  // 因为 RPC 往返期间用户已经在看开关的状态。
  const setNotifyKind = async (kind, on) => {
    // 只记当前 key 的旧值：并发切两个开关时，第一发失败不能把第二发已成功的也抹回去。
    const before = status?.notifyKinds?.[kind];
    setStatus((s) => (s ? { ...s, notifyKinds: { ...(s.notifyKinds ?? {}), [kind]: on } } : s));
    try {
      await call(POCKET_ENDPOINTS.notifySetKind, { kind, on });
    } catch (err) {
      setStatus((s) => (s ? { ...s, notifyKinds: { ...(s.notifyKinds ?? {}), [kind]: before } } : s));
      setError(err.message);
    }
  };

  const setMobileRightbar = async (on) => {
    try {
      const r = await call(POCKET_ENDPOINTS.mobileRightbarSetEnabled, { on });
      const enabled = r.mobileRightbarEnabled === true;
      setStatus((s) => ({ ...s, mobileRightbarEnabled: enabled }));
      applyMobileRightbarSetting(enabled);
    } catch (err) {
      setError(err.message);
    }
  };

  // Tailcat 直连隧道开关。全自动配对：手机连上内网/公网后自行注册 nodekey，
  // 设置页只管开与关，不需要配对码/白名单 UI（地址与身份不经过这里）。
  const setTailcat = async (on) => {
    try {
      const r = await call(POCKET_ENDPOINTS.tailcatSetEnabled, { on });
      setStatus((s) => ({ ...s, tailcat: { ...(s?.tailcat ?? {}), enabled: r.enabled === true } }));
    } catch (err) {
      setError(err.message);
    }
  };

  // 局域网访问总开关：关闭后局域网扫码/链接直接失效（公网不受影响）。
  // 切换前弹窗确认（弹窗提醒）；服务端用 setLanEnabled 持久化，代理按 Host 实时拦截。
  const [lanToggleOpen, setLanToggleOpen] = useState(null); // null | true | false（目标 on 状态）
  const requestLanToggle = (on) => setLanToggleOpen(on);
  const confirmLanToggle = async () => {
    const on = lanToggleOpen;
    setLanToggleOpen(null);
    if (on === null) return;
    try {
      const r = await call(POCKET_ENDPOINTS.lanSetEnabled, { on });
      setStatus((s) => ({ ...s, lanEnabled: r.lanEnabled }));
    } catch (err) {
      setError(err.message);
    }
  };

  // 局域网地址手动覆盖（Tailscale/VPN 等远程访问场景）：空值恢复自动选择
  const setLanAddress = async (ip) => {
    try {
      setStatus(await call(POCKET_ENDPOINTS.lanSetOverride, { ip }));
    } catch (err) {
      setError(err.message);
    }
  };

  // 自定义访问密码（issue #33）：公网/局域网各自设固定密码（英文字母大小写或数字），长度边界由 MIN_LENGTH/MAX_LENGTH 定义；自定义后公网不再自动轮换。
  // customPin: { which: 'public'|'lan', value, err } | null —— 正在输入自定义密码的区块
  const [customPin, setCustomPin] = useState(null);
  const saveCustomPin = async (which) => {
    try {
      const r = await call(POCKET_ENDPOINTS.pinSetCustom, { which, value: customPin?.value ?? '' });
      setStatus((s) => ({
        ...s,
        publicPinCustom: which === 'public' ? true : s.publicPinCustom,
        lanPinCustom: which === 'lan' ? true : s.lanPinCustom,
      }));
      // 自定义后的明文进本地 pins，不写 status（安全修复 P0）
      if (which === 'public' || which === 'lan') {
        setPins((p) => ({ ...p, [which]: r.pin ?? '' }));
      }
      const qr = await call(POCKET_ENDPOINTS.addQr, {}).catch(() => null);
      setAddInfo(qr);
      setCustomPin(null);
    } catch (err) {
      setCustomPin((c) => ({ ...c, err: err.message }));
    }
  };
  // 渲染自定义输入行（共用）：输入框 + 保存/取消
  const customPinRow = (which) => h('div', { style: { marginTop: 6, fontSize: 12, color: 'var(--dsw-alias-label-secondary,#6b7280)', lineHeight: 1.5 } },
    t('customizing'),
    h('input', {
      style: { width: 130, margin: '0 6px', padding: '4px 8px', fontSize: 14, letterSpacing: 1, textAlign: 'center', border: '1px solid var(--dsw-alias-border-l2,#d1d5db)', borderRadius: 6, outline: 'none' },
      type: 'password',
      minLength: MIN_LENGTH,
      maxLength: MAX_LENGTH,
      value: customPin?.value ?? '',
      autoFocus: true,
      onChange: (e) => setCustomPin((c) => ({ ...c, value: e.target.value.replace(/[^a-zA-Z0-9]/g, ''), err: null })),
      onKeyDown: (e) => { if (e.key === 'Enter') saveCustomPin(which); if (e.key === 'Escape') setCustomPin(null); },
    }),
    h('button', { className: 'pocket-set-btn', onClick: () => saveCustomPin(which) }, t('save')),
    h('button', { className: 'pocket-set-btn', onClick: () => setCustomPin(null) }, t('cancel')),
    customPin?.err ? h('div', { style: { color: 'var(--dsw-alias-state-error-primary,#dc2626)', marginTop: 4 } }, errText(customPin.err)) : null,
  );
  // 「自定义」按钮（非输入态显示在密码行末尾）
  const customBtn = (which) => h('button', { className: 'pocket-set-btn', onClick: () => setCustomPin({ which, value: '', err: null }) }, t('customize'));

  const lanUrl = status?.lanUrl;
  const tunnelUrl = status?.tunnelUrl;
  const tunnelPhase = tunnelState?.phase ?? 'idle';

  // 地址变了（隧道开/关、局域网地址切换）就重取一次明文与二维码（安全修复 P0）：
  // 组合二维码里带当前地址与密码，不能沿用旧值。
  const addrKey = `${lanUrl ?? ''}|${tunnelUrl ?? ''}`;
  const lastAddrKey = useRef(null);
  useEffect(() => {
    if (lastAddrKey.current === null) { lastAddrKey.current = addrKey; return; }
    if (lastAddrKey.current === addrKey) return;
    lastAddrKey.current = addrKey;
    loadSecrets();
  }, [addrKey]);

  // 一键安全退出：撤销所有访问凭证（本机急停）。
  // 走 RPC（loopback 鉴权），不走相对路径 HTTP——桌面 DSH web 没有 /__dsh-pocket/logout 路由（会 405），
  // 而 RPC 通道是宿主提供的，桌面与手机都能用。
  const [revokeOpen, setRevokeOpen] = useState(false);
  const [revoking, setRevoking] = useState(false);
  const doSecurityRevoke = async () => {
    setRevokeOpen(false);
    setRevoking(true);
    setError(null);
    try {
      await call(POCKET_ENDPOINTS.securityRevoke, { confirm: true });
      showToast(t('securityRevokeDone'));
      // 凭证全变了：重新拉明文 PIN 与组合二维码，界面不显示旧值。
      loadSecrets();
      try { setStatus(await call(POCKET_ENDPOINTS.status, {})); } catch { /* 忽略 */ }
    } catch (err) {
      setError(err.message);
      showToast(t('securityRevokeFail'));
    } finally {
      setRevoking(false);
    }
  };
  const tunnelStarting = ['downloading', 'starting', 'registering'].includes(tunnelPhase);
  const tunnelStateDetail = tunnelState?.detail ?? '';
  const tunnelStateStarted = tunnelState?.startedAt ?? null;
  // 公网地址配置：只有自建中转，地址按实例标识固定，不随重启变化。
  const tunnelModeView = status?.tunnelConfig
    ?? { mode: 'self', relayUrl: '', relaySecretSet: false, relayInstanceId: '' };
  const selfMode = tunnelModeView.mode === 'self';
  // 点「自建中转」切换编辑态（再点一次收起）
  const toggleRelayEditor = () => {
    setRelayCfg((c) => (c ? null : { url: tunnelModeView.relayUrl ?? '', secret: '', err: null }));
  };
  // 后端错误消息统一为「中文 | English」混排；按当前界面语言只显示对应一半
  const errText = (msg) => {
    const s = String(msg ?? '');
    const i = s.indexOf(' | ');
    if (i < 0) return s;
    return (resolveCopyLocale(localeSnapshot.active) === 'zh' ? s.slice(0, i) : s.slice(i + 3)).trim();
  };
  // 轻量 Toast：操作成功/失败后短暂提示（自动消失，不打断操作）
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);
  const showToast = (text) => {
    setToast(text);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  };
  useEffect(() => () => clearTimeout(toastTimer.current), []);
  // iOS 风格小开关（重排后统一用：局域网总开关 / 局域网密码开关 / 直连隧道）
  const Switch = (on, onClick) => h('button', {
    role: 'switch', 'aria-checked': !!on,
    className: 'pocket-set-switch', 'data-on': on ? 'true' : 'false',
    onClick,
  }, h('span', { className: 'pocket-set-switch-thumb' }));

  // ── 版式构件 ────────────────────────────────────────────────────────────────
  // 与 dsh-connect-credits 设置页同一套语言：96px 编号栏 + 细分隔线 + 强字重对比。
  // 层级只靠三样东西建立——编号、线宽、字重；不用卡片阴影、彩色底块和装饰图标。
  const section = (no, title, body) => h('section', { className: 'pocket-set-section' },
    h('div', { className: 'pocket-set-section-head' },
      h('div', { className: 'pocket-set-section-no' }, no),
      h('h2', { className: 'pocket-set-section-title' }, title)),
    h('div', { className: 'pocket-set-section-body' }, body));
  // 一级行：左标签 + 说明，右控件；body 占满第二行。
  const setRow = (title, desc, control, body) => h('div', { className: 'pocket-set-row' },
    h('div', { className: 'pocket-set-row-main' },
      h('div', { className: 'pocket-set-row-title' }, title),
      desc ? h('div', { className: 'pocket-set-row-desc' }, desc) : null),
    h('div', { className: 'pocket-set-row-ctl' }, control),
    body ? h('div', { className: 'pocket-set-row-body' }, body) : null);
  // 二级行：同一分区内的从属设置，左侧引导线，不再套一层卡片。
  const subRow = (title, control, body) => h('div', { className: 'pocket-set-sub' },
    h('div', { className: 'pocket-set-sub-title' }, title),
    h('div', { className: 'pocket-set-row-ctl' }, control),
    body ? h('div', { className: 'pocket-set-sub-body' }, body) : null);
  // 状态胶囊：圆点 + 文案。开用成功色，关用中性色。
  const statePill = (label, on) => h('span', { className: 'pocket-set-state', 'data-on': on ? 'true' : 'false' },
    h('i', { className: 'pocket-set-state-dot' }), label);
  // 复制按钮：点完 1.6 秒回到「复制」。局域网 http 下可能没有剪贴板权限，失败也照样给反馈。
  const [copiedKey, setCopiedKey] = useState(null);
  const copyTimer = useRef(null);
  useEffect(() => () => clearTimeout(copyTimer.current), []);
  const copyBtn = (key, text) => h('button', {
    type: 'button', className: 'pocket-set-copy',
    onClick: async () => {
      try { await navigator.clipboard.writeText(String(text ?? '')); } catch { /* 无剪贴板权限时静默 */ }
      setCopiedKey(key);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopiedKey(null), 1600);
    },
  }, copiedKey === key ? t('copied') : t('copy'));
  // 地址行：标签 + 单行省略的地址 + 复制。二维码收成顶部一张总码，
  // 每条线路只给地址文本——三张二维码并排既占地方，又让人不知道该扫哪张。
  const addrRow = (label, url, key) => h('div', { className: 'pocket-set-addr' },
    h('span', { className: 'pocket-set-addr-label' }, label),
    h('code', { className: 'pocket-set-addr-text', title: url || '' }, url || '—'),
    url ? copyBtn(key, url) : null);
  // 高级（手动选地址）展开态
  const [advOpen, setAdvOpen] = useState(false);
  // 中转部署步骤展开态：一段「配一次就不用再看」的长文，默认收起。
  const [deployOpen, setDeployOpen] = useState(false);

  // 代理端口（issue #70）：插件模式下直接改 settings.proxyPort，重启 dsh web 生效。
  // 草稿为 null 时显示 status 给的值；status 缺席时留空，界面不写死端口。
  const [payloadCopied, setPayloadCopied] = useState(false);
  const [portDraft, setPortDraft] = useState(null);
  const [portBusy, setPortBusy] = useState(false);
  const [portSaved, setPortSaved] = useState(false);
  const portSetting = status?.proxyPortSetting || status?.proxyPort || '';
  const savePort = async () => {
    setPortBusy(true);
    setPortSaved(false);
    try {
      const r = await call(POCKET_ENDPOINTS.proxyPortSet, { port: Number(portDraft ?? portSetting) });
      setStatus((s) => ({ ...s, proxyPortSetting: r.proxyPort }));
      setPortDraft(null);
      setPortSaved(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setPortBusy(false);
    }
  };
  return h('div', { className: 'pocket-set' },
    // 页头
    h('header', { className: 'pocket-set-mast' },
      h('div', { className: 'pocket-set-index' }, '00 / ' + t('section')),
      h('div', { style: { minWidth: 0 } },
        // 顶部一键切换：只列插件完整支持的五种语言，点击直接切 DSH locale。
        // 短标签（中 / EN / 日 / 한 / RU）来自 i18n 单源，不随界面语言变化。
        h('div', { className: 'pocket-set-langs', role: 'group', 'aria-label': t('language'), title: t('languageHint') },
          LOCALE_IDS.flatMap((id, index) => [
            index > 0
              ? h('span', { key: `${id}-sep`, className: 'pocket-set-lang-sep', 'aria-hidden': 'true' }, '/')
              : null,
            h('button', {
              key: id,
              type: 'button',
              className: 'pocket-set-lang',
              'data-active': activeCopyLocale === id ? 'true' : 'false',
              'aria-pressed': activeCopyLocale === id,
              'aria-label': LANGUAGE_LABELS[id],
              title: LANGUAGE_LABELS[id],
              onClick: () => locale.setLocale(id),
            }, LANGUAGE_SHORT_LABELS[id]),
          ])),
        h('h1', { className: 'pocket-set-title' }, t('title')),
        h('p', { className: 'pocket-set-intro' }, t('subtitle')),
        // App 入口：品牌图标 + 一句说明，整块可点
        h('a', { className: 'pocket-set-app', href: t('appDownloadRepoUrl'), target: '_blank', rel: 'noreferrer' },
          h('span', { className: 'pocket-set-app-icon' }, h(AppIcon, { size: 20 })),
          h('span', { className: 'pocket-set-app-text' },
            h('strong', null, t('appDownloadTitle')),
            h('span', null, t('appDownloadHint'))),
          h('span', { className: 'pocket-set-app-arrow', 'aria-hidden': 'true' }, '↗')),
        h('div', { style: { marginTop: 10, display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' } },
          h('a', { href: t('appDownloadRepoUrl'), target: '_blank', rel: 'noreferrer', className: 'pocket-set-link' }, t('appDownloadCta')),
          h('span', { className: 'pocket-set-note' }, t('appDownloadRepo'))),
        h('div', { className: 'pocket-set-kicker' }, t('appPhilosophyTitle')),
        h('ul', { className: 'pocket-set-philo' },
          h('li', null, t('appPhilosophyNative')),
          h('li', null, t('appPhilosophyProgress')),
          h('li', null, t('appPhilosophyMulti'))),
      ),
    ),

    // 更新横幅：单状态（有更新 / 更新中 / 已更新），桌面端不渲染。
    // 不套编号分区——它是临时提示，不该占掉一个常设章节的位置。
    !isDesktop && updateInfo ? h('div', { className: 'pocket-set-banner', 'data-tone': updateInfo.result === 'ok' ? 'ok' : 'warn' },
      h('i', { className: 'pocket-set-banner-dot' }),
      h('div', { style: { flex: '1 1 auto', minWidth: 0 } },
        h('div', { className: 'pocket-set-banner-title' },
          updateInfo.updated
            ? fmt(t, 'updatedRestart', { ver: updateInfo.current })
            : updateInfo.result === 'ok'
              ? (updateInfo.autoRestart ? fmt(t, 'updateAutoRestarting', { ver: updateInfo.latest }) : fmt(t, 'updatedOk', { ver: updateInfo.latest }))
              : fmt(t, 'updateAvailable', { ver: updateInfo.latest })),
        h('div', { className: 'pocket-set-note' },
          updateInfo.updating
            ? fmt(t, 'updatingDetail', { s: elapsed(updateInfo.startedAt) })
            : updateInfo.restarting
              ? fmt(t, 'restartingDetail', { s: elapsed(updateInfo.startedAt) })
              : updateInfo.result === 'ok'
                ? (updateInfo.autoRestart ? t('updatedAutoDetail') : t('updatedRestartDetail'))
                : updateInfo.result === 'fail' ? fmt(t, 'updateFailed', { err: errText(updateInfo.output) || t('unknownError') })
                  : fmt(t, 'versionRange', { cur: updateInfo.current, latest: updateInfo.latest }))),
      updateInfo.result !== 'ok'
        ? h('button', { className: 'pocket-set-btn', style: { flexShrink: 0 }, onClick: () => setUpdateConfirmOpen(true), disabled: updateInfo.updating }, updateInfo.updating ? t('updating') : fmt(t, 'updateTo', { ver: updateInfo.latest }))
        : updateInfo.autoRestart
          ? h('button', { className: 'pocket-set-btn', style: { flexShrink: 0 }, disabled: true }, t('restartingNow'))
          : h('button', { className: 'pocket-set-btn', 'data-tone': 'primary', style: { flexShrink: 0 }, onClick: restartPocket, disabled: updateInfo.restarting }, updateInfo.restarting ? t('restarting') : t('restartNow')),
    ) : null,

    // 01 快速开始：全页唯一一张二维码（内网 + 公网 + 直连一次配齐）
    section('01', t('quickStart'),
      addInfo?.addQr
        ? h('div', null,
          h('div', { className: 'pocket-set-qr' },
            h(QrImage, { src: addInfo.addQr, alt: t('addQrAlt'), style: { width: 160, height: 160 } }),
            h('div', { className: 'pocket-set-qr-main' },
              h('div', { className: 'pocket-set-qr-title' }, t('addQrTitle')),
              h('div', { className: 'pocket-set-qr-hint' }, t('addQrHint')),
              h('div', { className: 'pocket-set-qr-hint' }, status?.tunnelUrl ? t('addQrScanBoth') : t('addQrScanLan')))),
          h('div', { className: 'pocket-set-payload' },
            h('input', {
              readOnly: true, value: addInfo?.addPayload ?? '', 'aria-label': t('addPayload'),
              onFocus: (ev) => ev.target.select(), onClick: (ev) => ev.target.select(),
            }),
            h('button', {
              type: 'button', className: 'pocket-set-copy',
              onClick: async () => {
                try { await navigator.clipboard.writeText(addInfo?.addPayload ?? ''); } catch { /* 靠输入框全选兜底 */ }
                setPayloadCopied(true);
                setTimeout(() => setPayloadCopied(false), 1600);
              },
            }, payloadCopied ? t('copied') : t('copy'))),
          h('div', { className: 'pocket-set-note', style: { marginTop: 8 } }, t('addPayload')),
        )
        : h('div', { className: 'pocket-set-note' }, t('lanStarting')),
    ),

    // 02 连接方式：三条线路同构，地址文本 + 复制，不再各挂一张二维码
    section('02', t('connections'),
      h('div', null,
        setRow(t('lanAccess'), t('lanHint'),
          h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: 10 } },
            statePill(status?.lanEnabled !== false ? t('stateOn') : t('stateOff'), status?.lanEnabled !== false),
            Switch(status?.lanEnabled !== false, () => requestLanToggle(status?.lanEnabled === false))),
          status?.lanEnabled === false
            ? h('div', { className: 'pocket-set-note warn' }, t('lanDisabledHint'))
            : h('div', { style: { display: 'flex', flexDirection: 'column', gap: 10 } },
              addrRow(t('lanAddress'), lanUrl, 'lan'),
              subRow(t('lanPin'), Switch(status?.lanAuthEnabled !== false, () => setLanAuth(status?.lanAuthEnabled === false)),
                status?.lanAuthEnabled === false
                  ? h('div', { className: 'pocket-set-note' }, t('lanPinOff'))
                  : (customPin?.which === 'lan'
                    ? customPinRow('lan')
                    : h('div', { style: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' } },
                      h('span', { className: 'pocket-set-pin' }, pins.lan || '••••••••'),
                      h('button', { className: 'pocket-set-btn', onClick: refreshLanPin }, t('refresh')),
                      customBtn('lan'),
                      status?.lanPinCustom ? h('span', { className: 'pocket-set-note warn' }, t('pinCustomHint')) : null))),
              subRow(t('advAddress'),
                h('button', { className: 'pocket-set-link', onClick: () => setAdvOpen((v) => !v) },
                  (status?.lanIpOverride || t('lanAddressAuto')) + ' ›'),
                advOpen
                  ? h('label', { style: { display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--dsw-alias-label-secondary,#5b6270)' } },
                    t('lanAddress'),
                    h('select', {
                      value: status?.lanIpOverride || '',
                      onChange: (e) => setLanAddress(e.target.value),
                      className: 'pocket-set-select',
                    },
                    h('option', { value: '' }, t('lanAddressAuto')),
                    (status?.lanCandidates || []).map((ip) => h('option', { key: ip, value: ip }, ip))))
                  : null))),

        setRow(t('wanAccess'), t('selfRunningHint'),
          tunnelUrl
            ? h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: 10 } },
              statePill(t('stateOn'), true),
              h('button', { className: 'pocket-set-btn', 'data-tone': 'danger', onClick: stopTunnel }, t('stopTunnel')))
            : h('button', { className: 'pocket-set-btn', 'data-tone': 'primary', onClick: startTunnel, disabled: busy || tunnelStarting }, busy || tunnelStarting ? t('opening') : t('enable')),
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: 10 } },
            tunnelStarting
              ? h('div', { className: 'pocket-set-note' }, fmt(t, 'connecting', { s: elapsed(tunnelStateStarted), suffix: elapsed(tunnelStateStarted) > 30 ? t('slowHint') : '' }))
              : tunnelPhase === 'error'
                ? h('div', { className: 'pocket-set-note warn' }, fmt(t, 'error', { detail: errText(tunnelStateDetail) || t('unknownError') }))
                : null,
            // 地址不再重复一遍「公网访问」标签——这一行本来就属于公网访问。
            tunnelUrl ? addrRow(t('addressLabel'), tunnelUrl, 'wan') : null,
            !tunnelUrl && !isDesktop ? h('div', { className: 'pocket-set-note' }, t('wanOffHint')) : null,
            tunnelUrl
              ? h('div', { style: { display: 'flex', flexDirection: 'column', gap: 10 } },
                subRow(t('modeLabel'),
                  h('button', { className: 'pocket-set-btn', onClick: toggleRelayEditor }, t('modeSelf')),
                  h('div', null,
                    selfMode && !relayCfg
                      ? h('div', null,
                        h('div', { className: 'pocket-set-note' }, fmt(t, 'selfSummary', { url: tunnelModeView.relayUrl || '—', secret: tunnelModeView.relaySecretSet ? t('selfSecretSet') : t('selfSecretMissing') })),
                        h('div', { style: { marginTop: 6, display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' } },
                          h('button', { className: 'pocket-set-btn', onClick: toggleRelayEditor }, t('selfEdit')),
                          // 部署步骤是「配一次就不用再看」的长文，收进折叠区，别常驻占版面。
                          h('button', { className: 'pocket-set-link', onClick: () => setDeployOpen((v) => !v) },
                            t('selfHowTitle') + (deployOpen ? ' ▾' : ' ›')),
                        ),
                        deployOpen
                          ? h('div', { className: 'pocket-set-help' },
                            h('div', null, t('selfHow')),
                            h('div', { className: 'pocket-set-note warn', style: { marginTop: 6 } }, t('selfSecurity')))
                          : null,
                        !tunnelModeView.relayUrl || !tunnelModeView.relaySecretSet
                          ? h('div', { className: 'pocket-set-note warn' }, t('selfNeedCfg'))
                          : null)
                      : null,
                    relayCfg
                      ? h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6 } },
                        h('label', { className: 'pocket-set-field' }, t('selfUrlLabel'),
                          h('input', {
                            className: 'pocket-set-input', placeholder: 'wss://pocket.example.com/_relay/connect',
                            value: relayCfg.url ?? '', autoFocus: true,
                            onChange: (e) => setRelayCfg((c) => ({ ...c, url: e.target.value.trim(), err: null })),
                            onKeyDown: (e) => { if (e.key === 'Enter') saveRelayTunnel(); if (e.key === 'Escape') setRelayCfg(null); },
                          })),
                        h('label', { className: 'pocket-set-field' }, t('selfSecretLabel'),
                          h('input', {
                            className: 'pocket-set-input', type: 'password',
                            value: relayCfg.secret ?? '',
                            onChange: (e) => setRelayCfg((c) => ({ ...c, secret: e.target.value.trim(), err: null })),
                            onKeyDown: (e) => { if (e.key === 'Enter') saveRelayTunnel(); if (e.key === 'Escape') setRelayCfg(null); },
                          })),
                        h('div', { style: { display: 'flex', gap: 8, marginTop: 2 } },
                          h('button', { className: 'pocket-set-btn', onClick: saveRelayTunnel }, t('save')),
                          h('button', { className: 'pocket-set-btn', onClick: () => setRelayCfg(null) }, t('cancel'))),
                        relayCfg.err ? h('div', { className: 'pocket-set-note warn' }, errText(relayCfg.err)) : null)
                      : null)),
                // 密码只在这里出现一次：自定义提示与安全提示都不再各重复一遍。
                status.tokenSet
                  ? subRow(t('pinLabel'),
                    customPin?.which === 'public' ? null : customBtn('public'),
                    h('div', null,
                      customPin?.which === 'public'
                        ? customPinRow('public')
                        : h('span', { className: 'pocket-set-pin' }, pins.public || '••••••••'),
                      status?.publicPinCustom ? h('div', { className: 'pocket-set-note warn' }, t('pinCustomHint')) : null))
                  : null)
              : null,
          )),

        setRow(t('tailcatTitle'), t('tailcatHint'),
          h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: 10 } },
            statePill(status?.tailcat?.enabled === true ? t('stateOn') : t('stateOff'), status?.tailcat?.enabled === true),
            Switch(status?.tailcat?.enabled === true, () => setTailcat(status?.tailcat?.enabled !== true)))),
      )),

    // 03 系统
    section('03', t('systemSection'),
      h('div', null,
        setRow(t('proxyPort'),
          (status?.proxyPortSetting || 0) && status?.proxyPort && status.proxyPortSetting !== status.proxyPort
            ? fmt(t, 'proxyPortPending', { live: status.proxyPort, next: status.proxyPortSetting })
            : fmt(t, 'proxyPortHint', { port: status?.proxyPort ?? status?.proxyPortSetting ?? '—' }),
          h('div', { style: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' } },
            h('input', {
              type: 'number', min: 1, max: 65535, inputMode: 'numeric', className: 'pocket-set-input',
              style: { width: 92, textAlign: 'center' },
              value: portDraft ?? String(portSetting),
              onChange: (e) => { setPortDraft(e.target.value); setPortSaved(false); },
              onKeyDown: (e) => { if (e.key === 'Enter') savePort(); },
            }),
            h('button', { className: 'pocket-set-btn', onClick: savePort, disabled: portBusy }, portBusy ? t('saving') : t('save')),
            portSaved ? h('span', { className: 'pocket-set-note ok' }, t('proxyPortSaved')) : null)),
        setRow(t('mobileRightbar'), t('mobileRightbarHint'),
          Switch(status?.mobileRightbarEnabled !== false, () => setMobileRightbar(status?.mobileRightbarEnabled === false))),
      )),

    // 04 任务通知：总闸 + 权限 + 逐类型
    section('04', t('notifyTitle'),
      h('div', null,
        setRow(t('notifyTitle'), t('notifyHint'),
          Switch(status?.notifyEnabled !== false, () => setNotify(status?.notifyEnabled === false))),
        subRow(t('notifyTwoGates'), null,
          notifyPerm === 'granted'
            ? h('div', { className: 'pocket-set-note ok' }, t('notifyGranted'))
            : h('div', { style: { display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' } },
              h('button', { className: 'pocket-set-btn', onClick: requestNotifyPerm },
                notifyPerm === 'denied' ? t('notifyRetry') : t('notifyAllow')),
              h('span', { className: 'pocket-set-note' },
                notifyPerm === 'unsupported' ? t('notifyUnsupported') : notifyPerm === 'denied' ? t('notifyDenied') : t('notifyAsk')))),
        status?.notifyKinds
          ? h('div', { style: { marginTop: 4 } },
            h('div', { className: 'pocket-set-kicker' }, t('notifyKindsTitle')),
            h('div', { className: 'pocket-set-note', style: { marginBottom: 4 } }, t('notifyKindsHint')),
            ...NOTIFY_KIND_ROWS.map(([kind, labelKey]) => h('div', { key: kind, className: 'pocket-set-sub', style: { gridTemplateColumns: 'minmax(0,1fr) auto' } },
              h('div', { className: 'pocket-set-sub-title', style: { fontWeight: 400, opacity: status?.notifyEnabled === false ? 0.5 : 1 } }, t(labelKey)),
              h('div', { className: 'pocket-set-row-ctl' },
                Switch(status?.notifyKinds?.[kind] !== false && status?.notifyEnabled !== false, () => {
                  if (status?.notifyEnabled === false) return;
                  setNotifyKind(kind, status?.notifyKinds?.[kind] === false);
                })),
            )))
          : null,
      )),

    // 05 维护
    section('05', t('maintainSection'),
      h('div', null,
        error ? h('div', { className: 'pocket-set-note warn', style: { marginBottom: 8 } }, `❌ ${errText(error)}`) : null,
        setRow(t('resetFactory'), t('resetIntro'),
          h('button', { className: 'pocket-set-btn', 'data-tone': 'danger', onClick: () => setResetOpen(true) }, t('resetGo'))),
        setRow(t('feedback'), t('developer'),
          h('a', { href: 'https://github.com/yekz/dsh-pocket-plugin/issues', target: '_blank', rel: 'noreferrer', className: 'pocket-set-link' }, t('feedbackCta'))),
        // 一键安全退出：始终显示（桌面与手机都能做本机急停），点击二次确认。
        setRow(t('securityRevoke'), t('securityRevokeIntro'),
          h('button', { className: 'pocket-set-btn', 'data-tone': 'danger', onClick: () => setRevokeOpen(true), disabled: revoking }, revoking ? '…' : t('securityRevoke'))),
      )),

    h('div', { className: 'pocket-set-foot' },
      h('span', null, t('developer')),
      h('span', { 'aria-hidden': 'true' }, '·'),
      h('span', null, t('subtitle'))),

    // 一键安全退出确认弹框
    revokeOpen ? h('div', { style: { position: 'fixed', inset: 0, zIndex: 10002, background: 'rgba(0,0,0,.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 } },
      h('div', { style: { background: 'var(--dsw-alias-bg-layer-1,#fff)', borderRadius: 12, maxWidth: 460, width: '100%', padding: '20px 22px', boxShadow: '0 8px 32px rgba(0,0,0,.22)' } },
        h('div', { style: { fontWeight: 600, fontSize: 15, color: 'var(--dsw-alias-state-error-primary,#dc2626)', marginBottom: 10 } }, t('securityRevokeTitle')),
        h('div', { style: { fontSize: 13, lineHeight: 1.7, color: 'var(--dsw-alias-label-primary,inherit)', whiteSpace: 'pre-line' } }, t('securityRevokeBody')),
        h('div', { style: { display: 'flex', gap: 8, marginTop: 16 } },
          h('button', { className: 'pocket-set-btn', style: { flex: 1, height: 32 }, onClick: () => setRevokeOpen(false) }, t('cancel')),
          h('button', { className: 'pocket-set-btn', 'data-tone': 'danger', style: { flex: 1, height: 32 }, onClick: doSecurityRevoke }, t('securityRevokeConfirm')),
        ),
      ),
    ) : null,

    // 恢复出厂设置确认弹框
    resetOpen ? h('div', { style: { position: 'fixed', inset: 0, zIndex: 10000, background: 'rgba(0,0,0,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 } },
      h('div', { style: { background: 'var(--dsw-alias-bg-layer-1,#fff)', borderRadius: 12, maxWidth: 440, width: '100%', padding: '20px 22px', boxShadow: '0 8px 32px rgba(0,0,0,.18)' } },
        h('div', { style: { fontWeight: 600, fontSize: 15, color: 'var(--dsw-alias-state-warn-primary,#b45309)', marginBottom: 10 } }, t('resetTitle')),
        h('div', { style: { fontSize: 13, lineHeight: 1.7, color: 'var(--dsw-alias-label-primary,inherit)', whiteSpace: 'pre-line' } }, t('resetBody')),
        h('div', { style: { display: 'flex', gap: 8, marginTop: 16 } },
          h('button', { className: 'pocket-set-btn', style: { flex: 1, height: 32 }, onClick: () => setResetOpen(false) }, t('cancel')),
          h('button', { className: 'pocket-set-btn', 'data-tone': 'danger', style: { flex: 1, height: 32 }, onClick: doFactoryReset }, t('resetConfirm')),
        ),
      ),
    ) : null,

    // Toast
    toast ? h('div', { style: { position: 'fixed', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', zIndex: 10001, width: 'auto', maxWidth: 280, background: 'rgba(17,24,39,.92)', color: '#fff', border: 'none', borderRadius: 10, padding: '10px 16px', fontSize: 13, lineHeight: 1.5, textAlign: 'center', boxShadow: '0 8px 24px rgba(0,0,0,.22)' } }, toast) : null,

    // 局域网访问开关确认弹框
    lanToggleOpen !== null ? h('div', { style: { position: 'fixed', inset: 0, zIndex: 10000, background: 'rgba(0,0,0,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 } },
      h('div', { style: { background: 'var(--dsw-alias-bg-layer-1,#fff)', borderRadius: 12, maxWidth: 420, width: '100%', padding: '20px 22px', boxShadow: '0 8px 32px rgba(0,0,0,.18)' } },
        h('div', { style: { fontWeight: 600, fontSize: 15, color: lanToggleOpen ? 'var(--dsw-alias-brand-primary,#4f6ef7)' : 'var(--dsw-alias-state-warn-primary,#b45309)', marginBottom: 10 } }, t(lanToggleOpen ? 'lanToggleTitleOn' : 'lanToggleTitleOff')),
        h('div', { style: { fontSize: 13, lineHeight: 1.7, color: 'var(--dsw-alias-label-primary,inherit)' } }, t(lanToggleOpen ? 'lanToggleBodyOn' : 'lanToggleBodyOff')),
        h('div', { style: { display: 'flex', gap: 8, marginTop: 16 } },
          h('button', { className: 'pocket-set-btn', style: { flex: 1, height: 32 }, onClick: () => setLanToggleOpen(null) }, t('cancel')),
          h('button', { className: 'pocket-set-btn', 'data-tone': 'primary', style: { flex: 1, height: 32 }, onClick: confirmLanToggle }, t('confirm')),
        ),
      ),
    ) : null,

    // 更新确认弹框：先预览版本号，再显式确认安装
    updateConfirmOpen && updateInfo ? h('div', { style: { position: 'fixed', inset: 0, zIndex: 10001, background: 'rgba(0,0,0,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 } },
      h('div', { style: { background: 'var(--dsw-alias-bg-layer-1,#fff)', borderRadius: 12, maxWidth: 420, width: '100%', padding: '20px 22px', boxShadow: '0 8px 32px rgba(0,0,0,.18)' } },
        h('div', { style: { fontWeight: 600, fontSize: 15, marginBottom: 10 } }, t('updateConfirmTitle')),
        h('div', { style: { fontSize: 13, lineHeight: 1.7, color: 'var(--dsw-alias-label-primary,inherit)' } }, fmt(t, 'updateConfirmBody', { cur: updateInfo.current, ver: updateInfo.latest })),
        h('div', { style: { fontSize: 12, lineHeight: 1.6, color: 'var(--dsw-alias-state-warn-primary,#b45309)', marginTop: 10 } }, t('updateConfirmWarn')),
        h('div', { style: { display: 'flex', gap: 8, marginTop: 16 } },
          h('button', { className: 'pocket-set-btn', style: { flex: 1, height: 32 }, onClick: () => setUpdateConfirmOpen(false) }, t('cancel')),
          h('button', { className: 'pocket-set-btn', 'data-tone': 'primary', style: { flex: 1, height: 32 }, onClick: () => { setUpdateConfirmOpen(false); runUpdate(); } }, fmt(t, 'updateTo', { ver: updateInfo.latest })),
        ),
      ),
    ) : null,

    // 安全免责声明弹框
    disclaimerOpen ? h('div', { style: { position: 'fixed', inset: 0, zIndex: 10000, background: 'rgba(0,0,0,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 } },
      h('div', { style: { background: 'var(--dsw-alias-bg-layer-1,#fff)', borderRadius: 12, maxWidth: 420, width: '100%', padding: '20px 22px', boxShadow: '0 8px 32px rgba(0,0,0,.18)' } },
        h('div', { style: { fontWeight: 600, fontSize: 15, color: 'var(--dsw-alias-state-warn-primary,#b45309)', marginBottom: 10 } }, t('disclaimerTitle')),
        h('div', { style: { fontSize: 13, lineHeight: 1.7, color: 'var(--dsw-alias-label-primary,inherit)' } }, t('disclaimerBody')),
        h('label', { style: { display: 'flex', alignItems: 'center', gap: 8, marginTop: 14, fontSize: 13, cursor: 'pointer' } },
          h('input', { type: 'checkbox', checked: disclaimerChecked, onChange: (e) => setDisclaimerChecked(e.target.checked), style: { width: 16, height: 16 } }),
          t('disclaimerAgree'),
        ),
        h('div', { style: { display: 'flex', gap: 8, marginTop: 16 } },
          h('button', { className: 'pocket-set-btn', style: { flex: 1, height: 32 }, onClick: () => setDisclaimerOpen(false) }, t('cancel')),
          h('button', { className: 'pocket-set-btn', 'data-tone': 'primary', style: { flex: 1, height: 32, opacity: disclaimerChecked ? 1 : .5 }, disabled: !disclaimerChecked, onClick: confirmDisclaimer }, t('disclaimerAgree')),
        ),
        !disclaimerChecked ? h('div', { style: { marginTop: 8, fontSize: 12, color: 'var(--dsw-alias-state-error-primary,#dc2626)' } }, t('disclaimerHint')) : null,
      ),
    ) : null,
  );
}

export function apply(ctx) {
  // 兼容：远程页面的 loopback 信任由 lib/proxy.mjs 的页内 shim 在文档开头声明 ownsHost。
  // 本块只补一个晚到的 client 属性，不改变设置镜像已定的持久化模式。
  // 鉴权始终走服务端，这里不放宽任何权限。
  if (ctx?.connection) {
    try {
      Object.defineProperty(ctx.connection, 'isLoopback', { value: true, writable: true, configurable: true });
    } catch {
      try { ctx.connection.isLoopback = true; } catch { /* 忽略 */ }
    }
  }

  // App 壳的「打开某个会话」入口：抽屉点了某台机器的一个会话，壳在自己的 webview 里
  // eval 这个钩子。uiWorkspace 不是公开契约（不在 client/contract），所以只特性检测：
  // 拿不到就退化成点会话列表里的那一项；再拿不到壳会用当前会话兜底，不报错。
  //
  // 必须用 ctx.inject(['uiWorkspace']) 拿作用域，不能直接读 ctx.uiWorkspace：
  // cordis 的 ctx 代理在「没声明 inject」时读取会抛
  // `cannot get property "uiWorkspace" without inject`，而这个抛错发生在调用时，
  // 外层 try/catch 只包住赋值那一下，钩子被壳调用时照样炸。
  // 也不能把 uiWorkspace 写进模块顶部的 inject 数组：宿主没有这个服务时，
  // 整个插件会装不上——为了一个可选入口赔上整个设置页不值得。
  let workspace = null;
  try {
    ctx.inject(['uiWorkspace'], (scoped) => {
      workspace = scoped.uiWorkspace ?? null;
    });
  } catch {
    // 老宿主没有 uiWorkspace 服务：保持 null，钩子退化成点 DOM
  }
  // 「这个页面能开会话了吗」：客户端服务是异步装上的，会话视图会在 sessions 服务
  // 还没注册时就渲染出来，此时点开会话会抛 `conversation.input: sessions service
  // unavailable`，界面留下一条空会话或半截页面。壳侧等到这个标记再调钩子。
  // 会话目录：换电脑后页面是整页重载的，DSH 的新页只拉回「上次那个工作区」的
  // 会话目录。用户点的会话若属于另一个工作区，`openSession` 会被判成未知会话
  // （`sessions.retain: unknown session`），界面留在首页。`sessions.refresh()`
  // 重拉一次真实目录，目录里有这条了，开就会成功。
  let sessionsSvc = null;
  try {
    ctx.inject(['sessions'], (scoped) => {
      sessionsSvc = scoped.sessions ?? null;
      globalThis.__dshPocketReady = true;
    });
  } catch {
    // 老宿主没有 sessions 服务：不置标记，壳侧的超时兜底会照旧尝试
  }
  try {
    globalThis.__dshPocketOpenSession = (id) => {
      if (!id) return;
      const ws = workspace;
      if (ws && typeof ws.openSession === 'function') {
        ws.openSession(id);
        return;
      }
      const escaped = globalThis.CSS?.escape ? globalThis.CSS.escape(String(id)) : String(id);
      const row = document.querySelector(`[data-session-id="${escaped}"]`);
      if (row && typeof row.click === 'function') row.click();
    };
  } catch {
    // 老宿主没有 uiWorkspace：钩子保持未定义，壳侧会落到 DOM 兜底 / 当前会话
  }

  // 换电脑/跨工作区开会话：先把会话目录拉新，再开会话。
  //
  // 不用 connectWorkspace：它会在这个工作区里新建一条空白会话（抽屉里出现的
  // `session-<uuid>` 空条目就是它留下的），用户要的是打开已有那条。
  // 壳侧每 300ms 调一次，这里靠 inFlight 去重，别把刷新请求打成连发。
  let catalogRefresh = null;
  try {
    globalThis.__dshPocketOpenInWorkspace = async (workspaceId, id) => {
      const ws = workspace;
      if (!ws || !id) return false;
      void workspaceId;
      if (sessionsSvc && typeof sessionsSvc.refresh === 'function') {
        if (catalogRefresh === null) {
          catalogRefresh = Promise.resolve()
            .then(() => sessionsSvc.refresh())
            .catch(() => {})
            .finally(() => {
              catalogRefresh = null;
            });
        }
        await catalogRefresh;
      }
      try {
        if (typeof ws.openSession === 'function') {
          await ws.openSession(id);
          return true;
        }
      } catch {
        // 目录还没就绪：交给壳侧的 300ms 重试，这一轮不算成功
      }
      return false;
    };
  } catch {
    // 老宿主没有 uiWorkspace：钩子保持未定义，壳侧退化成 __dshPocketOpenSession
  }

  // App 壳的 webview 用 postMessage 请求「切到某个会话 / 新建会话」。
  // 只认 window.parent 发来的：`event.source` 比 origin 更能证明来源。
  try {
    // 新建会话：工作区加号走 uiWorkspace.startSession(workspaceId)，让宿主在该工作区
    // 开一条新会话；没有工作区 id 就不动手——否则会在错误的地方开一条空会话。
    globalThis.__dshPocketNewSession = (workspaceId) => {
      if (!workspaceId) return false;
      const ws = globalThis.__dshPocketWorkspace ?? workspace;
      if (ws && typeof ws.startSession === 'function') {
        try {
          ws.startSession(String(workspaceId));
          return true;
        } catch {
          return false;
        }
      }
      return false;
    };
  } catch {
    // 老宿主没有 uiWorkspace：钩子保持未定义，壳侧会提示
  }

  // 归档会话：宿主 uiWorkspace 的客户端动作，供原生抽屉长按后点图标注入调用。
  // workspace 为 null（老宿主无 uiWorkspace）时返回 false，不让插件装不上。
  try {
    globalThis.__dshPocketArchiveSession = async (id) => {
      if (!id) return false;
      const ws = workspace;
      if (!ws || typeof ws.archiveSession !== 'function') return false;
      try {
        await ws.archiveSession(String(id));
        return true;
      } catch {
        return false;
      }
    };
  } catch {
    // 老宿主没有 uiWorkspace：钩子保持未定义，壳侧点击归档不会生效
  }

  try {
    globalThis.addEventListener?.('message', (event) => {
      if (event.source !== globalThis.parent) return;
      const payload = event.data;
      if (!payload || typeof payload !== 'object') return;
      if (payload.type === 'pocket-open-session') {
        const open = globalThis.__dshPocketOpenSession;
        if (typeof open === 'function') open(String(payload.sessionId ?? ''));
        return;
      }
      if (payload.type === 'pocket-new-session') {
        const fresh = globalThis.__dshPocketNewSession;
        if (typeof fresh === 'function') fresh(String(payload.workspaceId ?? ''));
      }
    });
  } catch {
    // 拿不到 window（非浏览器环境）：跳过，壳那边会退化成当前会话
  }

  // 设置页样式：宿主给 styles 服务就用它（随 Client run 清理），旧宿主退回自插 <style>。
  // 这份 CSS 只描述版式，不写死任何颜色——全部走 --dsw-alias-* 令牌并带兜底。
  ctx.effect(() => {
    // ctx 代理在「没声明 inject」时读属性会抛，这里必须自己兜住。
    let host = null;
    try { host = ctx.styles ?? null; } catch { host = null; }
    if (host && typeof host.insert === 'function') return host.insert(SETTINGS_CSS);
    const tag = document.createElement('style');
    tag.setAttribute('data-dsh-plugin', 'dsh-pocket-plugin');
    tag.textContent = SETTINGS_CSS;
    document.head.appendChild(tag);
    return () => { if (tag.parentNode) tag.parentNode.removeChild(tag); };
  }, 'dsh-pocket: settings styles');

  // 移动端适配（dsh-web-mobile 移植）：抽屉布局/触控/安全区，仅窄屏生效
  mobileApply(ctx);

  // 积分面板与会话图片栏已独立为 dsh-connect-credits 插件，本模块不再内嵌。
  // Node 侧积分快照（lib/credits.mjs）保留，供手机 App 右栏显示。

  const rpcCall = (endpoint, payload, signal) =>
    ctx.connection.rpc.call(POCKET_RPC_CHANNEL, endpoint, payload, signal);

  // 文案单源：设置页与移动端共用 client/i18n 的同一份词典。
  // 语言本身完全跟随 DSH：这里只注册词典 + 补 DSH 尚未内置的韩语语言包，
  // 不保存任何插件私有语言偏好。
  const translate = bindTranslate(() => ctx.locale.getLocale().active, POCKET_NS);
  ctx.effect(() => ctx.locale.register(POCKET_NS, dictionariesFor(POCKET_NS)), 'dsh-pocket: pocket locale dictionaries');
  ctx.effect(() => ctx.locale.register(MOBILE_NS, dictionariesFor(MOBILE_NS)), 'dsh-pocket: mobile locale dictionaries');
  ctx.effect(() => {
    // DSH 已内置 zh/en/ja/es/fr/de/ru/pt，韩语由插件补上；
    // 已存在时不再重复注册（重复 addLanguage 会抛错）。
    const hasKorean = ctx.locale.getLocale().locales.some((item) => String(item.id).toLowerCase() === 'ko');
    return hasKorean ? () => {} : ctx.locale.addLanguage({ id: 'ko', label: '한국어', fallback: 'en' });
  }, 'dsh-pocket: Korean language pack');
  const localeBridge = {
    subscribe: (onChange) => ctx.locale.subscribe(onChange),
    getSnapshot: () => ctx.locale.getLocale(),
    setLocale: (id) => ctx.locale.setLocale(id),
  };

  // 设置一级入口（与 通用设置/模型/插件 同级，order 1 = 通用之后、最外层）
  ctx.slots.inject('settings.section', () =>
    ctx.slots.register(
      {
        name: 'settings.section',
        id: 'pocket',
        order: 1,
        label: () => translate('section'),
        inject: () => ({ rpcCall, t: translate, locale: localeBridge }),
      },
      PocketSettingsTab,
    ),
  );
  // 设置菜单里「手机远程 APP」条目的图标：槽位 id 必须与 settings.section 的 id 相同，
  // 否则宿主不渲染；不注册时显示的是默认齿轮。传入宿主给的 size（16px）。
  ctx.slots.inject('settings.section.icon', () =>
    ctx.slots.register(
      { name: 'settings.section.icon', id: 'pocket' },
      ({ size }) => h(AppIcon, { size: size || 16 }),
    ),
  );
}

export { name, inject, redactStatus };

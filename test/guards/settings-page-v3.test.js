// 设置页 v4 落地守卫：瑞士网格版式（与 dsh-connect-credits 设置页同一套语言）。
// v3 钉的是「三张卡片 + 线路图标」；v4 换成编号分区 + 细线行 + 单张总码，
// 这里跟着改钉新版式的事实，防止后续改动把版式悄悄退回卡片堆。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const ui = readFileSync(new URL('../../client/index.jsx', import.meta.url), 'utf8');
const css = ui;
const { zh, en } = await import('../../client/i18n/index.js');

test('页面底部不再保留开发者/副标题页脚', () => {
  assert.doesNotMatch(ui, /pocket-set-foot/, '底部页脚块与样式都应移除');
  assert.doesNotMatch(ui, /'aria-hidden': 'true' \}, '·'\)/, '不再渲染开发者 · 副标题分隔行');
});

test('页头编号只留 00，不再重复页面标题', () => {
  assert.match(ui, /className: 'pocket-set-index' \}, '00'\)/, '页头编号只渲染 00');
  assert.doesNotMatch(ui, /'00 \/ ' \+ t\('section'\)/, '页头不再拼接 / 页面标题');
});

test('版式骨架：编号分区 + 96px 栏 + 细分隔线', () => {
  assert.match(ui, /const section = \(no, title, body\)/, '要有编号分区渲染器');
  assert.match(ui, /pocket-set-section-head/, '分区头要渲染');
  assert.match(ui, /pocket-set-section-no/, '分区编号要渲染');
  assert.match(css, /\.pocket-set-section-head\{display:grid;grid-template-columns:96px/, '分区头是 96px 编号栏网格');
  assert.match(css, /border-top:3px solid var\(--dsw-alias-label-primary\)/, '页头有 3px 顶线');
  assert.match(css, /border-bottom:1px solid var\(--dsw-alias-label-primary\)/, '分区头有实线分隔');
});

test('六个分区都有编号与标题', () => {
  for (const no of ['01', '02', '03', '04', '05', '06']) {
    assert.match(ui, new RegExp(`section\\('${no}'`), `缺少编号 ${no} 的分区`);
  }
  for (const key of ['quickStart', 'connections', 'systemSection', 'notifyTitle', 'maintainSection', 'feedbackSection']) {
    assert.match(ui, new RegExp(`t\\('${key}'\\)`), `${key} 要在设置页渲染`);
    assert.ok(Object.hasOwn(zh, key), `zh 缺 ${key}`);
    assert.ok(Object.hasOwn(en, key), `en 缺 ${key}`);
  }
});

test('连接方式只留一张总码，末尾反馈区另有一张微信码', () => {
  const qrImages = ui.match(/h\(QrImage,/g) ?? [];
  assert.equal(qrImages.length, 2, `总码 + 反馈码共两张，实际 ${qrImages.length} 张`);
  assert.equal((ui.match(/h\(QrImage, \{ src: addInfo\.addQr/g) ?? []).length, 1, '内网+公网组合码只留一张');
  assert.equal((ui.match(/h\(QrImage, \{ src: FEEDBACK_QR/g) ?? []).length, 1, '反馈区微信码只留一张');
  assert.doesNotMatch(ui, /status\.lanQr/, '局域网单码不再渲染');
  assert.doesNotMatch(ui, /status\.tunnelQr/, '公网单码不再渲染');
  assert.doesNotMatch(ui, /const QrArea/, '旧的二维码区块组件已移除');
});

test('每条线路给地址文本 + 复制按钮', () => {
  assert.match(ui, /const addrRow = \(label, url, key\)/, '要有地址行渲染器');
  assert.match(ui, /pocket-set-addr-text/, '地址用单行省略样式');
  assert.match(css, /\.pocket-set-addr-text\{[^}]*white-space:nowrap[^}]*text-overflow:ellipsis/, '地址不换行、超出省略');
  assert.match(ui, /const copyBtn = \(key, text\)/, '要有复制按钮');
  assert.match(ui, /addrRow\(t\('lanAddress'\), lanUrl, 'lan'\)/, '局域网地址带复制');
  assert.match(ui, /addrRow\(t\('addressLabel'\), tunnelUrl, 'wan'\)/, '公网地址带复制');
});

test('三线路共用状态胶囊与开关', () => {
  assert.match(ui, /const statePill = \(label, on\)/, '要有状态胶囊渲染器');
  assert.match(ui, /const Switch = \(on, onClick\)/, '要有开关渲染器');
  assert.match(css, /\.pocket-set-switch\{position:relative;box-sizing:border-box;flex:0 0 36px;width:36px;height:20px/, '开关是 36×20 规格');
  assert.ok(Object.hasOwn(zh, 'stateOn'), 'zh 缺 stateOn');
  assert.ok(Object.hasOwn(en, 'stateOn'), 'en 缺 stateOn');
  assert.ok(Object.hasOwn(zh, 'stateOff'), 'zh 缺 stateOff');
  assert.ok(Object.hasOwn(en, 'stateOff'), 'en 缺 stateOff');
});

test('通知区说明由 App 统一管理，电脑侧不再放开关', () => {
  assert.ok(Object.hasOwn(zh, 'notifyManagedByApp'), 'zh 缺 notifyManagedByApp');
  assert.ok(Object.hasOwn(en, 'notifyManagedByApp'), 'en 缺 notifyManagedByApp');
  assert.match(ui, /t\('notifyManagedByApp'\)/, '通知区要渲染 App 接管说明');
  assert.doesNotMatch(ui, /notifySetEnabled|notifySetKind/, '电脑侧设置页不再调用通知开关 RPC');
});

test('按钮规格统一：全页一个 .pocket-set-btn，颜色只用 data-tone 区分', () => {
  assert.match(css, /\.pocket-set-btn\{[^}]*height:28px[^}]*border-radius:5px/, '行内按钮统一 28px / 5px 圆角');
  assert.match(css, /\.pocket-set-btn\[data-tone=primary\]/, '主色按钮走 data-tone');
  assert.match(css, /\.pocket-set-btn\[data-tone=danger\]/, '危险色按钮走 data-tone');
  assert.doesNotMatch(ui, /styles\.(btn|primary)/, '旧的分散按钮样式已移除');
  assert.doesNotMatch(ui, /height: (24|26|36), padding: '0 (10|12|14|16)px'/, '不再有散落的行内按钮尺寸');
});

test('一键安全退出：始终显示、走 RPC、二次确认', () => {
  assert.doesNotMatch(ui, /viaProxy/, '不再用 viaProxy 隐藏——本机急停桌面与手机都要能用');
  assert.match(ui, /POCKET_ENDPOINTS\.securityRevoke/, '走 RPC 而非相对路径 HTTP，避免宿主 web 405');
  assert.match(ui, /const \[revokeOpen, setRevokeOpen\] = useState\(false\)/, '要有二次确认状态');
  assert.match(ui, /revokeOpen \? h\('div'/, '要有确认弹框');
  assert.match(ui, /t\('securityRevoke'\)/, '按钮文案走 i18n');
});

test('样式只在 apply 注入一次，且全部走宿主令牌', () => {
  assert.match(ui, /const SETTINGS_CSS = `/, '设置页样式集中在一个常量');
  assert.match(ui, /ctx\.effect\(\(\) => \{[\s\S]{0,400}SETTINGS_CSS/, '样式在 effect 里注入');
  assert.doesNotMatch(css, /--pocket-/, '不新造颜色变量，只用 --dsw-alias-*');
});

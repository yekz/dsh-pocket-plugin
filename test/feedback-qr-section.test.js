// 设置页底部「建议与问题反馈」：微信二维码内联、分区渲染、十五种语言文案。
// JSX 组件按仓库惯例用源码文本断言，不直接 import（无转译）。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { FEEDBACK_QR } from '../client/feedback-qr.js';
import { catalogs, LOCALE_IDS } from '../client/i18n/index.js';
import { renderFeedbackQrModule } from '../tools/gen-feedback-qr.mjs';
import { normalizeEol } from '../tools/eol.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (rel) => readFileSync(new URL(`../${rel}`, import.meta.url), 'utf8');
const KEYS = ['feedbackSection', 'feedbackQrTitle', 'feedbackQrHint', 'feedbackQrAlt'];

test('微信二维码资源存在，并以 webp data URL 内联供设置页渲染', () => {
  assert.ok(existsSync(new URL('../client/assets/wechat-feedback.webp', import.meta.url)), '缺少 client/assets/wechat-feedback.webp');
  assert.match(FEEDBACK_QR, /^data:image\/webp;base64,[A-Za-z0-9+/=]+$/, 'FEEDBACK_QR 必须是 webp data URL');
  const asset = readFileSync(new URL('../client/assets/wechat-feedback.webp', import.meta.url));
  assert.equal(FEEDBACK_QR, `data:image/webp;base64,${asset.toString('base64')}`, '内联二维码必须与资源文件字节一致');
  assert.ok(asset.length > 1000 && asset.length < 60000, `二维码体积异常：${asset.length} 字节`);
  assert.equal(normalizeEol(read('client/feedback-qr.js')), normalizeEol(renderFeedbackQrModule()), '内联模块与资源不同步，请跑 npm run gen:feedback-qr');
});

test('设置页底部渲染 06 建议与问题反馈，二维码可扫且保留 GitHub Issues 入口', () => {
  const src = read('client/index.jsx');
  assert.match(src, /import\s*\{[^}]*FEEDBACK_QR[^}]*\}\s*from\s*'\.\/feedback-qr\.js'/, '必须 import 内联二维码');
  assert.match(src, /section\('06'\s*,\s*t\('feedbackSection'\)/, '底部必须新增 06 分区');
  assert.match(src, /src:\s*FEEDBACK_QR/, '二维码 img 必须指向内联数据');
  assert.match(src, /t\('feedbackQrAlt'\)/, '二维码必须有本地化 alt');
  assert.match(src, /t\('feedbackCta'\)/, '仍保留 GitHub Issues 反馈入口');
  const at06 = src.indexOf("section('06'");
  const at05 = src.indexOf("section('05'");
  assert.ok(at06 > at05 && at06 > 0, '06 必须排在 05 之后（页面底部）');
});

test('十五种语言都有建议与问题反馈文案，页面不硬编码中文', () => {
  for (const id of LOCALE_IDS) {
    for (const key of KEYS) {
      assert.ok(Object.hasOwn(catalogs[id].pocket, key), `${id} 词典缺少 ${key}`);
      assert.ok(catalogs[id].pocket[key].trim().length > 0, `${id}.${key} 不能为空`);
    }
  }
  assert.equal(catalogs.zh.pocket.feedbackSection, '建议与问题反馈');
  const src = read('client/index.jsx');
  assert.doesNotMatch(src, /['"]建议与问题反馈['"]/, '标题必须走 t(feedbackSection)');
});

test('构建产物内联二维码与 06 分区（手机端无需额外图片请求）', () => {
  const bundle = read('client/client.js');
  assert.ok(bundle.includes(FEEDBACK_QR), 'client/client.js 缺少内联二维码');
  assert.match(bundle, /feedbackSection/, 'client/client.js 缺少 06 分区文案 key');
});

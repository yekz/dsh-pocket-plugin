// 把设置页的微信二维码内联进客户端包。
// 手机端没有独立静态资源服务，外链图片在局域网/离线场景会裂图，
// 所以二进制资源只作为生成源，运行时用 data URL。生成物禁手改。
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const output = join(root, 'client/feedback-qr.js');

/** client/feedback-qr.js 的完整内容。 */
const renderFeedbackQrModule = (rootDir = root) => {
  const bytes = readFileSync(join(rootDir, 'client/assets/wechat-feedback.webp'));
  const dataUrl = `data:image/webp;base64,${bytes.toString('base64')}`;
  return [
    '// 由 tools/gen-feedback-qr.mjs 从 client/assets/wechat-feedback.webp 生成，禁手改。',
    `export const FEEDBACK_QR = ${JSON.stringify(dataUrl)};`,
    '',
  ].join('\n');
};

const main = () => {
  writeFileSync(output, renderFeedbackQrModule(), 'utf8');
  console.log('feedback-qr: 已生成 client/feedback-qr.js');
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main();

export { renderFeedbackQrModule };

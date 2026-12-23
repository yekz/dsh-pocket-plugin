<h1 align="center"><img src="https://raw.githubusercontent.com/yekz/dsh-pocket-app/main/app/app-icon.svg" alt="DSH Pocket آئیکن" width="48" height="48" align="absmiddle"> DSH Pocket</h1>

<p align="center">
  <a href="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml"><img src="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/v/dsh-pocket-plugin" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/dm/dsh-pocket-plugin" alt="npm downloads"></a>
  <a href="https://github.com/the-shop/mitnc/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MITNC--1.0-red.svg" alt="License: MITNC-1.0"></a>
  <img src="https://img.shields.io/badge/i18n-15%20languages-blue" alt="i18n">
  <a href="https://dshfind.com/zh/plugins/yekz/dsh-pocket-plugin?ref=badge"><img src="https://dshfind.com/api/badge/yekz/dsh-pocket-plugin" alt="dshfind"></a>
  <a href="https://awesome-dsh-plugin.com/p/yekz/dsh-pocket-plugin/"><img src="https://awesome-dsh-plugin.com/badge.svg" alt="Awesome DSH Plugin"></a>
</p>

<p align="center"><a href="README.md">中文</a> | <a href="README.en.md">English</a> | <a href="README.ja.md">日本語</a> | <a href="README.ko.md">한국어</a> | <a href="README.ru.md">Русский</a> | <a href="README.hi.md">हिन्दी</a> | <a href="README.es.md">Español</a> | <a href="README.fr.md">Français</a> | <a href="README.ar.md">العربية</a> | <a href="README.bn.md">বাংলা</a> | <a href="README.pt.md">Português</a> | اردو | <a href="README.id.md">Bahasa Indonesia</a> | <a href="README.de.md">Deutsch</a> | <a href="README.tr.md">Türkçe</a></p>

> **ساتھی ایپ: [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app)، انسٹالر [Releases](https://github.com/yekz/dsh-pocket-app/releases/latest) میں۔**
>
> **یہ پلگ ان آپ کے کمپیوٹر کے DSH ڈیسک ٹاپ ایپ میں انسٹال ہوتا ہے۔** dsh-pocket-app کے ساتھ باہر ہوتے ہوئے بھی فون سے اسی کمپیوٹر کا DSH استعمال جاری رکھ سکتے ہیں؛ سیشن اسٹریم اور پیش رفت دیکھنے جیسے تجربے ڈیسک ٹاپ سے بھی بہتر ہیں (اگر آپ کو یہ ریئل ٹائم / تفصیلی / واضح سیشن اسٹریم اسٹائل پسند ہو)۔ ایک بار QR کوڈ اسکین کریں، کمپیوٹر کے سیشنز فون پر ریئل ٹائم نظر آئیں گے اور سیدھے چلائے جا سکیں گے۔

<p align="center">
  <img src="docs/assets/hero.png" alt="DSH Pocket: mobile session flow and Agent progress" width="100%">
</p>

## نمایاں خصوصیات

- **Android**: DSH سیشن کا مکمل اسٹریمنگ آؤٹ پٹ نیٹو انداز میں رینڈر کرتا ہے؛ زیادہ تر ٹول کالز کے لیے مخصوص نیٹو ٹول کارڈ ہوتا ہے، ویب پیج کا ریپر نہیں۔ ورک فلو ٹاسکس، سب ایجنٹس اور ہدف کی پیش رفت بصری طور پر دکھائی جاتی ہے، چلنے کی حالت ایک نظر میں واضح رہتی ہے۔
- **macOS / Windows**: ایک ہی کلائنٹ میں کئی کمپیوٹرز کا انتظام۔ ایک کلک میں ساتھ ساتھ اسپلٹ ویو، یا ایک کلک میں ونڈو خودکار طور پر تقسیم کر کے تمام جاری سیشنز ایک ساتھ دکھائیں۔
- **زبانیں**: سیٹنگز پیج اور فون کے متن DSH انٹرفیس زبان کی پیروی کرتے ہیں، مکمل طور پر 中文, English, 日本語, 한국어, Русский, हिन्दी, Español, Français, العربية, বাংলা, Português, اردو, Bahasa Indonesia, Deutsch, Türkçe فراہم کرتے ہیں؛ پہلی بار چلانے پر سسٹم زبان کے مطابق خودکار انتخاب ہوتا ہے، مماثل نہ ہونے پر پلگ ان کا متن چینی زبان پر واپس چلا جاتا ہے۔
- **One-click native and web mode switch.** Switch the same session between native views and the web page. Use native mode for tool cards and progress. Use web mode for the full page and extensions.
- **No user data collection.** This app has no tracking, analytics, or telemetry. Sessions, addresses, and access passwords stay on your phone and computer. Remote access only uses the LAN, your own relay, or a direct Tailcat connection that you configure.
- **Manage many machines in one place.** Add as many computers as you need to the address book. Each computer keeps its own lines, access password, and workspace list. Switch computers without scanning again. Sessions, progress, and file entries switch with it.

**فون**

<table>
<tr>
<td><img src="docs/assets/screenshots/mobile-task-tree.webp" alt="فون پر ٹاسک ٹری" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-code-diff.webp" alt="Mobile code diff" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-credits-status.webp" alt="Mobile credits and quota" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-mode.webp" alt="Mobile web mode" width="180"></td>
</tr>
<tr>
<td><img src="docs/assets/screenshots/mobile-diff.webp" alt="فون پر ڈف اعداد و شمار" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-design.webp" alt="Mobile web design board" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-diff.webp" alt="Mobile web diff" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-workspaces.webp" alt="فون پر ورک اسپیس ڈراور" width="180"></td>
</tr>
</table>

**ڈیسک ٹاپ**

<p align="center">
  <img src="docs/assets/screenshots/desktop-split-screen.webp" alt="ڈیسک ٹاپ پر متعدد مشینوں کا اسپلٹ ویو" width="100%">
</p>

<p align="center">
  <img src="docs/assets/screenshots/desktop-dashboard.webp" alt="ڈیسک ٹاپ پر تمام سیشنز کا جائزہ" width="100%">
  <img src="docs/assets/screenshots/desktop-session.webp" alt="ڈیسک ٹاپ پر سیشن صفحہ" width="100%">
</p>

## یہ کیا کرتا ہے

انسٹال کر کے `dsh web` دوبارہ چلائیں، سیٹنگز میں «فون ریموٹ ایپ» کا ایک صفحہ شامل ہو جائے گا۔ QR کوڈ، پاس ورڈ، کنکشن روٹ، پورٹ اور اطلاعات سب اسی صفحے پر ترتیب دی جاتی ہیں۔

- **لوکل پروکسی**: `dsh web` کو فون تک ریورس پروکسی کرتا ہے، `Host` اور `Origin` دوبارہ لکھتا ہے تاکہ فون کو کمپیوٹر کا اصل انٹرفیس ملے۔
- **فون ریموٹ ایپ سیٹنگز صفحہ**: QR کوڈ بناتا ہے، موجودہ پتہ اور پاس ورڈ دکھاتا ہے، LAN اور پبلک انٹری آن/آف کرتا ہے۔
- **تین کنکشن روٹس**: اسی WiFi پر LAN کے ذریعے براہ راست؛ باہر ہوں تو اپنے ریلے یا Tailcat ہول پنچنگ سے براہ راست۔ کمپیوٹر خود کنکشن کھولتا ہے، اس لیے پبلک IP یا پورٹ فارورڈنگ کی ضرورت نہیں۔
- **تصدیق اور ریٹ لمٹ**: LAN میں بطور ڈیفالٹ پاس ورڈ لازم ہے، پبلک رسائی میں ہمیشہ پاس ورڈ لازم ہے۔ پبلک PIN بے ترتیب 16 حروف و اعداد پر مشتمل ہوتا ہے، **خودکار طور پر تبدیل نہیں ہوتا**۔ ایک ہی IP سے 60 سیکنڈ میں 5 ناکامیوں پر 60 سیکنڈ کے لیے لاک ہو جاتا ہے، بروٹ فورس روکنے کے لیے۔
- **موبائل لے آؤٹ**: سیشن، ہسٹری، ماڈل انتخاب، ورک اسپیس ڈراور جیسے نیٹو شیل اینڈ پوائنٹس، اور تنگ اسکرین پر صفحے کے اسٹائل کی درستی۔
- **ٹاسک اطلاعات**: جواب کا انتظار، پلان ریویو، منظوری کا انتظار، مکمل، ناکام — پانچ قسم کے ایونٹس، قسم کے مطابق آن/آف؛ صفحہ سامنے ہو تو دوبارہ پاپ اپ نہیں ہوتا۔
- **ٹرانسپورٹ آپٹیمائزیشن**: بڑی رسپانسز کی اسٹریمنگ کمپریشن، کئی EventSource ایک WebSocket میں ضم، طویل سیشنز رکتیں نہیں۔

## انسٹالیشن

پہلے فون اور ڈیسک ٹاپ پر [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) انسٹال کریں (انسٹالر [Releases](https://github.com/yekz/dsh-pocket-app/releases/latest) میں)؛ پھر کمپیوٹر کے DSH ڈیسک ٹاپ میں یہ پلگ ان انسٹال کریں:

```sh
dsh plugin --profile web add dsh-pocket-plugin -w
npx @deepseek-ai/dsh web   # دوبارہ چلانے کے بعد فعال ہوگا
```

اپ گریڈ:

```sh
dsh plugin --profile web update dsh-pocket-plugin --latest -w
```

کمانڈ کے آخر میں `-w` pnpm 9 کی workspace روٹ پابندی سے بچنے کے لیے ہے۔ انسٹال یا اپ گریڈ کے بعد `dsh web` ضرور دوبارہ چلائیں؛ چلتا ہوا پروسیس نیا کوڈ ہاٹ لوڈ نہیں کرتا۔

## متعلقہ ریپوزٹریز

| ریپوزٹری | ذمہ داری |
| --- | --- |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | ڈیسک ٹاپ Tauri شیل اور Android نیٹو شیل: سیشن صفحہ، متعدد کمپیوٹرز کی ایڈریس بک، اسپلٹ ویو، اطلاعات |
| dsh-pocket-plugin (یہ ریپو) | DSH ہوسٹ پلگ ان: فون ریموٹ ایپ سیٹنگز صفحہ، لوکل پروکسی، تصدیق، تین کنکشن روٹس، موبائل لے آؤٹ |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | اپنا ریلے سرور، آپ کے اپنے سرور پر ڈیپلائے کیا جاتا ہے |
| [dsh-connect-credits](https://github.com/yekz/dsh-connect-credits) | کریڈٹس اور UI پلگ ان: سائیڈبار کریڈٹس کیپسول اور اسٹائل درستی |

دائیں کالم کا کریڈٹس اسنیپ شاٹ اسی ریپو میں Node کی طرف سے جمع کیا جاتا ہے۔ جب dsh-connect-credits تین ونڈو کوتا روٹ فراہم کرتا ہے تو اسنیپ شاٹ میں `goQuota` آتا ہے؛ نہ ملنے یا فیلڈ ادھوری ہونے پر وہ فیلڈ چھوڑ دی جاتی ہے، خالی حالت یا جھوٹا 0 نہیں دکھایا جاتا۔

## مسائل کی صورت میں

issue بناتے وقت دوبارہ پیدا کرنے کے مراحل، OS اور Node ورژن، اور مکمل ایرر متن شامل کریں۔ مسائل کی فہرست [dsh-pocket-app ریپو](https://github.com/yekz/dsh-pocket-app/blob/main/CHANGE_CHECKLIST-PITFALLS.md) میں ہے۔

## License

[MITNC-1.0](https://github.com/the-shop/mitnc/blob/main/LICENSE)。موبائل لے آؤٹ `dsh-pocket` (MIT لائسنس) سے پورٹ کیا گیا، کاپی رائٹ نوٹس `client/mobile/LICENSE.dsh-web-mobile` میں محفوظ ہے۔
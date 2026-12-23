<h1 align="center"><img src="https://raw.githubusercontent.com/yekz/dsh-pocket-app/main/app/app-icon.svg" alt="أيقونة DSH Pocket" width="48" height="48" align="absmiddle"> DSH Pocket</h1>

<p align="center">
  <a href="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml"><img src="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/v/dsh-pocket-plugin" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/dm/dsh-pocket-plugin" alt="npm downloads"></a>
  <a href="https://github.com/the-shop/mitnc/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MITNC--1.0-red.svg" alt="License: MITNC-1.0"></a>
  <img src="https://img.shields.io/badge/i18n-15%20languages-blue" alt="i18n">
  <a href="https://dshfind.com/zh/plugins/yekz/dsh-pocket-plugin?ref=badge"><img src="https://dshfind.com/api/badge/yekz/dsh-pocket-plugin" alt="dshfind"></a>
  <a href="https://awesome-dsh-plugin.com/p/yekz/dsh-pocket-plugin/"><img src="https://awesome-dsh-plugin.com/badge.svg" alt="Awesome DSH Plugin"></a>
</p>

<p align="center"><a href="README.md">中文</a> | <a href="README.en.md">English</a> | <a href="README.ja.md">日本語</a> | <a href="README.ko.md">한국어</a> | <a href="README.ru.md">Русский</a> | <a href="README.hi.md">हिन्दी</a> | <a href="README.es.md">Español</a> | <a href="README.fr.md">Français</a> | العربية | <a href="README.bn.md">বাংলা</a> | <a href="README.pt.md">Português</a> | <a href="README.ur.md">اردو</a> | <a href="README.id.md">Bahasa Indonesia</a> | <a href="README.de.md">Deutsch</a> | <a href="README.tr.md">Türkçe</a></p>

> **التطبيق المرافق: [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app)، وحزم التثبيت في [Releases](https://github.com/yekz/dsh-pocket-app/releases/latest).**
>
> **تُثبَّت هذه الإضافة في DSH على حاسوبك.** ومع dsh-pocket-app يمكنك، وأنت خارج المنزل، أن تتابع على هاتفك العمل نفسه على DSH في الحاسوب نفسه؛ بل إن تجربة الهاتف في تدفّق الجلسات ومتابعة التقدّم أفضل من تجربة سطح المكتب (إن كنت تحب أيضًا هذا الأسلوب المباشر والمفصّل والواضح في تدفّق الجلسات). يكفي مسح رمز QR مرة واحدة لتظهر جلسات الحاسوب على الهاتف مباشرةً وقابلة للتحكّم.

<p align="center">
  <img src="docs/assets/hero.png" alt="DSH Pocket: mobile session flow and Agent progress" width="100%">
</p>

## أبرز الميزات

- **Android**: عرض أصلي كامل لمخرجات جلسات DSH المتدفّقة؛ ومعظم استدعاءات الأدوات لها بطاقة أداة أصلية مخصّصة بدلًا من واجهة ويب مُغلَّفة. ومهام سير العمل والوكلاء الفرعيون وتقدّم الأهداف كلها مرئية، فحالة التشغيل واضحة بنظرة واحدة.
- **macOS / Windows**: إدارة عدّة حواسيب من عميل واحد. تقسيم العرض لعرض الحواسيب جنبًا إلى جنب بنقرة واحدة، أو تقسيم النافذة تلقائيًا بما يناسبها لتعرض كل الجلسات الجارية في الوقت نفسه.
- **تعدّد اللغات**: تتبع نصوص صفحة الإعدادات والهاتف لغة واجهة DSH، وتُتاح بالكامل بـ 中文 وEnglish و日本語 و한국어 وРусский وहिन्दी وEspañol وFrançais والعربية وবাংলা وPortuguês واردو وBahasa Indonesia وDeutsch وTürkçe؛ وعند أوّل تشغيل تُطابَق لغة النظام تلقائيًا، وإن لم توجد مطابقة تعود نصوص الإضافة إلى الصينية.
- **One-click native and web mode switch.** Switch the same session between native views and the web page. Use native mode for tool cards and progress. Use web mode for the full page and extensions.
- **No user data collection.** This app has no tracking, analytics, or telemetry. Sessions, addresses, and access passwords stay on your phone and computer. Remote access only uses the LAN, your own relay, or a direct Tailcat connection that you configure.
- **Manage many machines in one place.** Add as many computers as you need to the address book. Each computer keeps its own lines, access password, and workspace list. Switch computers without scanning again. Sessions, progress, and file entries switch with it.

**الهاتف**

<table>
<tr>
<td><img src="docs/assets/screenshots/mobile-task-tree.webp" alt="شجرة المهام على الهاتف" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-code-diff.webp" alt="Mobile code diff" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-credits-status.webp" alt="Mobile credits and quota" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-mode.webp" alt="Mobile web mode" width="180"></td>
</tr>
<tr>
<td><img src="docs/assets/screenshots/mobile-diff.webp" alt="إحصاءات الفروق على الهاتف" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-design.webp" alt="Mobile web design board" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-diff.webp" alt="Mobile web diff" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-workspaces.webp" alt="دُرج مساحات العمل على الهاتف" width="180"></td>
</tr>
</table>

**سطح المكتب**

<p align="center">
  <img src="docs/assets/screenshots/desktop-split-screen.webp" alt="العرض المقسّم لعدّة حواسيب على سطح المكتب" width="100%">
</p>

<p align="center">
  <img src="docs/assets/screenshots/desktop-dashboard.webp" alt="نظرة عامة على الجلسات على سطح المكتب" width="100%">
  <img src="docs/assets/screenshots/desktop-session.webp" alt="صفحة الجلسة على سطح المكتب" width="100%">
</p>

## ما الذي تقوم به

بعد التثبيت أعد تشغيل `dsh web`، وستظهر في صفحة الإعدادات صفحة إضافية باسم «تطبيق الهاتف عن بُعد». رموز QR وكلمة المرور ومسارات الاتصال والمنافذ والإشعارات كلها تُضبط في هذه الصفحة.

- **الوكيل المحلي**: يعكس `dsh web` إلى الهاتف بوصفه وكيلًا عكسيًا، ويعيد كتابة `Host` و`Origin` ليحصل الهاتف على الواجهة الحقيقية على الحاسوب.
- **صفحة إعدادات تطبيق الهاتف عن بُعد**: تُنشئ رموز QR، وتعرض العنوان وكلمة المرور الحاليَّين، وتُشغّل مدخلَي الشبكة المحلية والإنترنت أو تُوقفهما.
- **ثلاثة مسارات اتصال**: اتصال مباشر عبر الشبكة المحلية على شبكة WiFi نفسها؛ وعند الخروج اتصال مباشر عبر خادم ترحيل تستضيفه بنفسك أو عبر ثقب Tailcat. الحاسوب هو الذي يبادر بالاتصال، فلا حاجة إلى عنوان IP عام أو إعادة توجيه منافذ.
- **المصادقة وتحديد المعدّل**: الشبكة المحلية تتطلّب كلمة مرور افتراضيًا، والإنترنت يتطلّب كلمة مرور دائمًا. ورمز PIN العام عشوائي من 16 حرفًا ورقمًا، و**لا يُبدَّل تلقائيًا**. وخمس محاولات فاشلة من عنوان IP واحد خلال 60 ثانية تؤدّي إلى قفله 60 ثانية، وهو ما يصدّ التخمين العنيف.
- **تكييف الجوال**: نقاط نهاية أصلية للهيكل الخارجي تغطّي الجلسات والسجل واختيار النموذج ودُرج مساحات العمل، مع ضبط أنماط الصفحات على الشاشات الضيّقة.
- **إشعارات المهام**: خمسة أنواع من الأحداث — انتظار إجابتك، ومراجعة الخطة، وانتظار الموافقة، والإنجاز، والفشل — ويُشغَّل كل نوع أو يُوقَف على حدة، ولا يتكرّر التنبيه عندما تكون الصفحة في المقدّمة.
- **تحسين النقل**: ضغط متدفّق للاستجابات الكبيرة، ودمج عدّة EventSource في WebSocket واحد، فلا تتلكّأ الجلسات الطويلة.

## التثبيت

ثبّت أولًا [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) على الهاتف وسطح المكتب (حزم التثبيت في [Releases](https://github.com/yekz/dsh-pocket-app/releases/latest))؛ ثم ثبّت هذه الإضافة في DSH على الحاسوب:

```sh
dsh plugin --profile web add dsh-pocket-plugin -w
npx @deepseek-ai/dsh web   # تصبح فعّالة بعد إعادة التشغيل
```

الترقية:

```sh
dsh plugin --profile web update dsh-pocket-plugin --latest -w
```

تعمل `-w` في نهاية الأمر على تجاوز قيد pnpm 9 المفروض على جذر workspace. وبعد التثبيت أو الترقية يجب إعادة تشغيل `dsh web`؛ فالعملية الجارية لا تُحمّل الشيفرة الجديدة تحميلًا فوريًا.

## المستودعات ذات الصلة

| المستودع | الدور |
| --- | --- |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | هيكل Tauri لسطح المكتب وهيكل Android الأصلي: صفحة الجلسة، ودفتر عناوين الحواسيب المتعدّدة، والعرض المقسّم، والإشعارات |
| dsh-pocket-plugin (هذا المستودع) | إضافة مضيف DSH: صفحة إعدادات تطبيق الهاتف عن بُعد، والوكيل المحلي، والمصادقة، ومسارات الاتصال الثلاثة، وتكييف الجوال |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | خادم ترحيل تستضيفه بنفسك، ويُنشَر على خادمك الخاص |
| [dsh-connect-credits](https://github.com/yekz/dsh-connect-credits) | إضافة الأرصدة والواجهة: كبسولة الأرصدة في الشريط الجانبي وضبط الأنماط |

تُجمَّع لقطة الأرصدة في العمود الأيمن على جهة Node في هذا المستودع. وعندما يوفّر dsh-connect-credits مسار الحصص للنوافذ الثلاث، تحمل اللقطة `goQuota`؛ وإذا تعذّرت القراءة أو نقص أحد الحقول يُحذف الحقل بدلًا من عرض حالة فارغة أو صفر زائف.

## عند وجود مشكلة

عند فتح issue أرفق خطوات إعادة الإنتاج، ونظام التشغيل وإصدار Node، والنص الكامل للخطأ. وقائمة المزالق في [مستودع dsh-pocket-app](https://github.com/yekz/dsh-pocket-app/blob/main/CHANGE_CHECKLIST-PITFALLS.md).

## License

[MITNC-1.0](https://github.com/the-shop/mitnc/blob/main/LICENSE). تكييف الجوال منقول من `dsh-pocket` (رخصة MIT)، ويبقى إشعار حقوق النشر في `client/mobile/LICENSE.dsh-web-mobile`.
<h1 align="center"><img src="https://raw.githubusercontent.com/yekz/dsh-pocket-app/main/app/app-icon.svg" alt="DSH Pocket আইকন" width="48" height="48" align="absmiddle"> DSH Pocket</h1>

<p align="center">
  <a href="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml"><img src="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/v/dsh-pocket-plugin" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/dm/dsh-pocket-plugin" alt="npm downloads"></a>
  <a href="https://github.com/the-shop/mitnc/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MITNC--1.0-red.svg" alt="License: MITNC-1.0"></a>
  <img src="https://img.shields.io/badge/i18n-15%20languages-blue" alt="i18n">
  <a href="https://dshfind.com/zh/plugins/yekz/dsh-pocket-plugin?ref=badge"><img src="https://dshfind.com/api/badge/yekz/dsh-pocket-plugin" alt="dshfind"></a>
  <a href="https://awesome-dsh-plugin.com/p/yekz/dsh-pocket-plugin/"><img src="https://awesome-dsh-plugin.com/badge.svg" alt="Awesome DSH Plugin"></a>
</p>

<p align="center"><a href="README.md">中文</a> | <a href="README.en.md">English</a> | <a href="README.ja.md">日本語</a> | <a href="README.ko.md">한국어</a> | <a href="README.ru.md">Русский</a> | <a href="README.hi.md">हिन्दी</a> | <a href="README.es.md">Español</a> | <a href="README.fr.md">Français</a> | <a href="README.ar.md">العربية</a> | বাংলা | <a href="README.pt.md">Português</a> | <a href="README.ur.md">اردو</a> | <a href="README.id.md">Bahasa Indonesia</a> | <a href="README.de.md">Deutsch</a> | <a href="README.tr.md">Türkçe</a></p>

> **সঙ্গী অ্যাপ: [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app), ইনস্টলার [Releases](https://github.com/yekz/dsh-pocket-app/releases/latest)-এ।**
>
> **এই প্লাগইনটি আপনার কম্পিউটারের DSH ডেস্কটপ অ্যাপে ইনস্টল হয়।** dsh-pocket-app-এর সাথে বাইরে থাকলেও ফোন থেকে একই কম্পিউটারের DSH ব্যবহার চালিয়ে যেতে পারেন; সেশন স্ট্রিম, অগ্রগতি দেখা ইত্যাদি অভিজ্ঞতা ডেস্কটপের চেয়েও ভালো (যদি আপনি এই রিয়েল-টাইম / বিস্তারিত / স্পষ্ট সেশন-স্ট্রিম স্টাইল পছন্দ করেন)। একবার QR কোড স্ক্যান করলেই কম্পিউটারের সেশনগুলো ফোনে রিয়েল-টাইমে দেখা যাবে, সরাসরি চালানো যাবে।

<p align="center">
  <img src="docs/assets/hero.png" alt="DSH Pocket: mobile session flow and Agent progress" width="100%">
</p>

## বৈশিষ্ট্য

- **Android**: DSH সেশনের পূর্ণ স্ট্রিমিং আউটপুট নেটিভভাবে রেন্ডার করে; বেশিরভাগ টুল কলে আলাদা নেটিভ টুল কার্ড থাকে, ওয়েব পেজ মোড়ানো নয়। ওয়ার্কফ্লো টাস্ক, সাবএজেন্ট ও লক্ষ্যের অগ্রগতি ভিজ্যুয়ালাইজ করা, চলার অবস্থা এক নজরে স্পষ্ট।
- **macOS / Windows**: একই ক্লায়েন্টে একাধিক কম্পিউটার পরিচালনা করুন। এক ক্লিকে পাশাপাশি স্প্লিট ভিউ, বা এক ক্লিকে উইন্ডো স্বয়ংক্রিয়ভাবে ভাগ করে চলমান সব সেশন একসাথে দেখান।
- **ভাষা**: সেটিংস পেজ ও ফোনের লেখা DSH ইন্টারফেস ভাষা অনুসরণ করে, সম্পূর্ণভাবে 中文, English, 日本語, 한국어, Русский, हिन्दी, Español, Français, العربية, বাংলা, Português, اردو, Bahasa Indonesia, Deutsch, Türkçe প্রদান করে; প্রথম চালুতে সিস্টেম ভাষা অনুযায়ী স্বয়ংক্রিয়ভাবে মিলিয়ে নেয়, মিল না পেলে প্লাগইনের লেখা চীনা ভাষায় ফিরে যায়।
- **One-click native and web mode switch.** Switch the same session between native views and the web page. Use native mode for tool cards and progress. Use web mode for the full page and extensions.
- **No user data collection.** This app has no tracking, analytics, or telemetry. Sessions, addresses, and access passwords stay on your phone and computer. Remote access only uses the LAN, your own relay, or a direct Tailcat connection that you configure.
- **Manage many machines in one place.** Add as many computers as you need to the address book. Each computer keeps its own lines, access password, and workspace list. Switch computers without scanning again. Sessions, progress, and file entries switch with it.

**ফোন**

<table>
<tr>
<td><img src="docs/assets/screenshots/mobile-task-tree.webp" alt="ফোনে টাস্ক ট্রি" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-code-diff.webp" alt="Mobile code diff" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-credits-status.webp" alt="Mobile credits and quota" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-mode.webp" alt="Mobile web mode" width="180"></td>
</tr>
<tr>
<td><img src="docs/assets/screenshots/mobile-diff.webp" alt="ফোনে ডিফ পরিসংখ্যান" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-design.webp" alt="Mobile web design board" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-diff.webp" alt="Mobile web diff" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-workspaces.webp" alt="ফোনে ওয়ার্কস্পেস ড্রয়ার" width="180"></td>
</tr>
</table>

**ডেস্কটপ**

<p align="center">
  <img src="docs/assets/screenshots/desktop-split-screen.webp" alt="ডেস্কটপে একাধিক মেশিনের স্প্লিট ভিউ" width="100%">
</p>

<p align="center">
  <img src="docs/assets/screenshots/desktop-dashboard.webp" alt="ডেস্কটপে সব সেশনের সারসংক্ষেপ" width="100%">
  <img src="docs/assets/screenshots/desktop-session.webp" alt="ডেস্কটপে সেশন পেজ" width="100%">
</p>

## এটি কী কাজ করে

ইনস্টল করে `dsh web` রিস্টার্ট করুন, সেটিংসে «ফোন রিমোট অ্যাপ» নামে একটি পেজ যোগ হবে। QR কোড, পাসওয়ার্ড, সংযোগ রুট, পোর্ট ও বিজ্ঞপ্তি সবই এই পেজে কনফিগার হয়।

- **লোকাল প্রক্সি**: `dsh web` কে ফোনে রিভার্স প্রক্সি করে, `Host` ও `Origin` পুনর্লিখন করে, যাতে ফোন কম্পিউটারের আসল ইন্টারফেস পায়।
- **ফোন রিমোট অ্যাপ সেটিংস পেজ**: QR কোড তৈরি করে, বর্তমান ঠিকানা ও পাসওয়ার্ড দেখায়, ল্যান ও পাবলিক এন্ট্রি চালু/বন্ধ করে।
- **তিনটি সংযোগ রুট**: একই WiFi-তে ল্যানে সরাসরি; বাইরে থাকলে নিজের রিলে বা Tailcat হোল পাঞ্চিং দিয়ে সরাসরি। কম্পিউটার নিজেই সংযোগ খোলে, তাই পাবলিক IP বা পোর্ট ফরওয়ার্ডিং লাগে না।
- **প্রমাণীকরণ ও রেট লিমিট**: ল্যানে ডিফল্টে পাসওয়ার্ড লাগে, পাবলিক অ্যাক্সেসে সবসময় পাসওয়ার্ড লাগে। পাবলিক PIN বেলাছড়া 16 অক্ষরের অক্ষর-সংখ্যা, **স্বয়ংক্রিয়ভাবে বদলায় না**। একই IP থেকে 60 সেকেন্ডে 5 বার ব্যর্থ হলে 60 সেকেন্ডের জন্য লক হয়, ব্রুট-ফোর্স ঠেকাতে।
- **মোবাইল লেআউট**: সেশন, হিস্টোরি, মডেল নির্বাচন, ওয়ার্কস্পেস ড্রয়ার ইত্যাদি নেটিভ শেল এন্ডপয়েন্ট, এবং সরু স্ক্রিনে পেজের স্টাইল সমন্বয়।
- **টাস্ক বিজ্ঞপ্তি**: উত্তর অপেক্ষা, প্ল্যান রিভিউ, অনুমোদন অপেক্ষা, সম্পন্ন, ব্যর্থ — এই পাঁচ ধরনের ইভেন্ট, ধরন অনুযায়ী চালু/বন্ধ; পেজ সামনে থাকলে আবার পপআপ হয় না।
- **ট্রান্সপোর্ট অপ্টিমাইজেশন**: বড় রেসপন্সের স্ট্রিমিং কম্প্রেশন, একাধিক EventSource এক WebSocket-এ একত্রিত, দীর্ঘ সেশন আটকে যায় না।

## ইনস্টলেশন

আগে ফোন ও ডেস্কটপে [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) ইনস্টল করুন (ইনস্টলার [Releases](https://github.com/yekz/dsh-pocket-app/releases/latest)-এ); তারপর কম্পিউটারের DSH ডেস্কটপে এই প্লাগইন ইনস্টল করুন:

```sh
dsh plugin --profile web add dsh-pocket-plugin -w
npx @deepseek-ai/dsh web   # রিস্টার্টের পর কার্যকর হবে
```

আপগ্রেড:

```sh
dsh plugin --profile web update dsh-pocket-plugin --latest -w
```

কমান্ডের শেষের `-w` pnpm 9-এর workspace রুট সীমাবদ্ধতা এড়ায়। ইনস্টল বা আপগ্রেডের পর অবশ্যই `dsh web` রিস্টার্ট করুন; চলমান প্রসেস নতুন কোড হট-লোড করে না।

## সংশ্লিষ্ট রিপোজিটরি

| রিপোজিটরি | দায়িত্ব |
| --- | --- |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | ডেস্কটপ Tauri শেল ও Android নেটিভ শেল: সেশন পেজ, একাধিক কম্পিউটারের ঠিকানা বই, স্প্লিট ভিউ, বিজ্ঞপ্তি |
| dsh-pocket-plugin (এই রিপো) | DSH হোস্ট প্লাগইন: ফোন রিমোট অ্যাপ সেটিংস পেজ, লোকাল প্রক্সি, প্রমাণীকরণ, তিনটি সংযোগ রুট, মোবাইল লেআউট |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | নিজের রিলে সার্ভার, আপনার নিজের সার্ভারে ডিপ্লয় করা |
| [dsh-connect-credits](https://github.com/yekz/dsh-connect-credits) | ক্রেডিট ও UI প্লাগইন: সাইডবার ক্রেডিট ক্যাপসুল ও স্টাইল সমন্বয় |

ডান কলামের ক্রেডিট স্ন্যাপশট এই রিপো Node-এর দিকে একত্রিত করে। dsh-connect-credits তিন-উইন্ডো কোটা রুট দিলে স্ন্যাপশটে `goQuota` থাকে; না পাওয়া গেলে বা ফিল্ড অসম্পূর্ণ হলে ফিল্ডটি বাদ দেওয়া হয়, খালি অবস্থা বা ভুয়া 0 দেখানো হয় না।

## সমস্যা হলে

issue করার সময় পুনরুৎপাদনের ধাপ, OS ও Node ভার্সন, সম্পূর্ণ এরর লেখা দিন। সমস্যার তালিকা আছে [dsh-pocket-app রিপো](https://github.com/yekz/dsh-pocket-app/blob/main/CHANGE_CHECKLIST-PITFALLS.md)-তে।

## License

[MITNC-1.0](https://github.com/the-shop/mitnc/blob/main/LICENSE)। মোবাইল লেআউট `dsh-pocket` (MIT লাইসেন্স) থেকে পোর্ট করা, কপিরাইট নোটিশ `client/mobile/LICENSE.dsh-web-mobile`-এ রাখা আছে।
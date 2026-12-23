<h1 align="center"><img src="https://raw.githubusercontent.com/yekz/dsh-pocket-app/main/app/app-icon.svg" alt="DSH Pocket आइकन" width="48" height="48" align="absmiddle"> DSH Pocket</h1>

<p align="center">
  <a href="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml"><img src="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/v/dsh-pocket-plugin" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/dm/dsh-pocket-plugin" alt="npm downloads"></a>
  <a href="https://github.com/the-shop/mitnc/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MITNC--1.0-red.svg" alt="License: MITNC-1.0"></a>
  <img src="https://img.shields.io/badge/i18n-15%20languages-blue" alt="i18n">
  <a href="https://dshfind.com/zh/plugins/yekz/dsh-pocket-plugin?ref=badge"><img src="https://dshfind.com/api/badge/yekz/dsh-pocket-plugin" alt="dshfind"></a>
  <a href="https://awesome-dsh-plugin.com/p/yekz/dsh-pocket-plugin/"><img src="https://awesome-dsh-plugin.com/badge.svg" alt="Awesome DSH Plugin"></a>
</p>

<p align="center"><a href="README.md">中文</a> | <a href="README.en.md">English</a> | <a href="README.ja.md">日本語</a> | <a href="README.ko.md">한국어</a> | <a href="README.ru.md">Русский</a> | हिन्दी | <a href="README.es.md">Español</a> | <a href="README.fr.md">Français</a> | <a href="README.ar.md">العربية</a> | <a href="README.bn.md">বাংলা</a> | <a href="README.pt.md">Português</a> | <a href="README.ur.md">اردو</a> | <a href="README.id.md">Bahasa Indonesia</a> | <a href="README.de.md">Deutsch</a> | <a href="README.tr.md">Türkçe</a></p>

> **साथी ऐप: [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app), इंस्टॉलर [Releases](https://github.com/yekz/dsh-pocket-app/releases/latest) में हैं।**
>
> **यह प्लगइन आपके कंप्यूटर के DSH डेस्कटॉप में इंस्टॉल होता है।** dsh-pocket-app के साथ बाहर होने पर भी उसी कंप्यूटर के DSH को फ़ोन पर इस्तेमाल करते रह सकते हैं; सत्र-स्ट्रीम, प्रगति देखना जैसे अनुभव तो डेस्कटॉप से भी बेहतर हैं (अगर आपको यह रीयल-टाइम / विस्तृत / स्पष्ट सत्र-स्ट्रीम शैली पसंद है)। फ़ोन पर एक बार QR कोड स्कैन करें, कंप्यूटर के सत्र फ़ोन पर रीयल-टाइम में दिखने लगते हैं और सीधे संचालित किए जा सकते हैं।

<p align="center">
  <img src="docs/assets/hero.png" alt="DSH Pocket: mobile session flow and Agent progress" width="100%">
</p>

## मुख्य विशेषताएँ

- **Android**: DSH सत्र का पूरा स्ट्रीमिंग आउटपुट नेटिव रूप से रेंडर करता है; ज़्यादातर टूल कॉल के लिए समर्पित नेटिव टूल कार्ड होता है, वेब पेज का आवरण नहीं। वर्कफ़्लो कार्य, सबएजेंट और लक्ष्य की प्रगति विज़ुअलाइज़ होती है, चलने की स्थिति एक नज़र में साफ़ रहती है।
- **macOS / Windows**: कई कंप्यूटर एक ही जगह से प्रबंधित करें। एक क्लिक में स्प्लिट व्यू करके साथ-साथ दिखाएँ, या एक क्लिक में विंडो को अपने-आप उपयुक्त रूप से बाँटकर सभी चालू सत्र एक साथ प्रस्तुत करें।
- **बहुभाषी**: सेटिंग्स पेज और फ़ोन की सामग्री DSH इंटरफ़ेस की भाषा का अनुसरण करती है, और 中文、English、日本語、한국어、Русский、हिन्दी、Español、Français、العربية、বাংলা、Português、اردو、Bahasa Indonesia、Deutsch、Türkçe पूरी तरह उपलब्ध हैं; पहली बार शुरू होने पर सिस्टम भाषा से अपने-आप मिलान होता है, मेल न मिलने पर प्लगइन की सामग्री चीनी में फ़ॉलबैक हो जाती है।
- **One-click native and web mode switch.** Switch the same session between native views and the web page. Use native mode for tool cards and progress. Use web mode for the full page and extensions.
- **No user data collection.** This app has no tracking, analytics, or telemetry. Sessions, addresses, and access passwords stay on your phone and computer. Remote access only uses the LAN, your own relay, or a direct Tailcat connection that you configure.
- **Manage many machines in one place.** Add as many computers as you need to the address book. Each computer keeps its own lines, access password, and workspace list. Switch computers without scanning again. Sessions, progress, and file entries switch with it.

**फ़ोन**

<table>
<tr>
<td><img src="docs/assets/screenshots/mobile-task-tree.webp" alt="फ़ोन पर टास्क ट्री" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-code-diff.webp" alt="Mobile code diff" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-credits-status.webp" alt="Mobile credits and quota" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-mode.webp" alt="Mobile web mode" width="180"></td>
</tr>
<tr>
<td><img src="docs/assets/screenshots/mobile-diff.webp" alt="फ़ोन पर अंतर के आँकड़े" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-design.webp" alt="Mobile web design board" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-diff.webp" alt="Mobile web diff" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-workspaces.webp" alt="फ़ोन पर वर्कस्पेस ड्रॉअर" width="180"></td>
</tr>
</table>

**डेस्कटॉप**

<p align="center">
  <img src="docs/assets/screenshots/desktop-split-screen.webp" alt="डेस्कटॉप पर बहु-मशीन स्प्लिट व्यू" width="100%">
</p>

<p align="center">
  <img src="docs/assets/screenshots/desktop-dashboard.webp" alt="डेस्कटॉप पर सभी सत्रों का अवलोकन" width="100%">
  <img src="docs/assets/screenshots/desktop-session.webp" alt="डेस्कटॉप सत्र पेज" width="100%">
</p>

## यह क्या करता है

इंस्टॉल करने के बाद `dsh web` को फिर से शुरू करें, सेटिंग्स में "फ़ोन रिमोट ऐप" नाम का एक पेज जुड़ जाता है। QR कोड, पासवर्ड, कनेक्शन लाइनें, पोर्ट और सूचनाएँ सब इसी पेज पर कॉन्फ़िगर होती हैं।

- **लोकल प्रॉक्सी**: `dsh web` को फ़ोन तक रिवर्स-प्रॉक्सी करता है, `Host` और `Origin` को फिर से लिखता है, जिससे फ़ोन को कंप्यूटर का असली इंटरफ़ेस मिलता है।
- **फ़ोन रिमोट ऐप सेटिंग्स पेज**: QR कोड बनाता है, मौजूदा पता और पासवर्ड दिखाता है, लैन और पब्लिक प्रवेश चालू/बंद करता है।
- **तीन कनेक्शन लाइनें**: उसी WiFi पर लैन से सीधा कनेक्शन; बाहर होने पर अपना रिले या Tailcat पंच-थ्रू से सीधा कनेक्शन। कनेक्शन कंप्यूटर खुद बाहर की ओर बनाता है, सार्वजनिक IP या पोर्ट फ़ॉरवर्डिंग की ज़रूरत नहीं।
- **प्रमाणीकरण और रेट लिमिट**: लैन पर डिफ़ॉल्ट रूप से पासवर्ड ज़रूरी है, पब्लिक पहुँच पर हमेशा पासवर्ड ज़रूरी है। पब्लिक PIN बेतरतीब 16 अक्षरों का अल्फ़ान्यूमेरिक होता है और **अपने-आप नहीं बदलता**। एक ही IP से 60 सेकंड में 5 बार विफलता पर 60 सेकंड के लिए लॉक हो जाता है, जिससे ब्रूट-फ़ोर्स रुकता है।
- **मोबाइल अनुकूलन**: सत्र, इतिहास, मॉडल चयन, वर्कस्पेस ड्रॉअर जैसे नेटिव-शेल एंडपॉइंट, और संकरी स्क्रीन पर पेज स्टाइल की अंतिम ट्यूनिंग।
- **टास्क सूचनाएँ**: उत्तर की प्रतीक्षा, योजना समीक्षा, स्वीकृति की प्रतीक्षा, पूर्ण और विफल — पाँच तरह की घटनाएँ, प्रकार के अनुसार चालू/बंद; पेज सामने होने पर दोबारा पॉपअप नहीं होता।
- **ट्रांसपोर्ट ऑप्टिमाइज़ेशन**: बड़े रिस्पॉन्स का स्ट्रीमिंग कंप्रेशन, कई EventSource एक ही WebSocket में मिला दिए जाते हैं, लंबे सत्र अटकते नहीं।

## इंस्टॉल

पहले फ़ोन और डेस्कटॉप पर [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) इंस्टॉल करें (इंस्टॉलर [Releases](https://github.com/yekz/dsh-pocket-app/releases/latest) में हैं); फिर कंप्यूटर के DSH डेस्कटॉप में यह प्लगइन इंस्टॉल करें:

```sh
dsh plugin --profile web add dsh-pocket-plugin -w
npx @deepseek-ai/dsh web   # फिर से शुरू करने के बाद लागू होता है
```

अपग्रेड:

```sh
dsh plugin --profile web update dsh-pocket-plugin --latest -w
```

कमांड के अंत में `-w` pnpm 9 की workspace रूट सीमा को बायपास करता है। इंस्टॉल या अपग्रेड के बाद `dsh web` को फिर से शुरू करना ज़रूरी है; चल रहा प्रोसेस नया कोड हॉट-रीलोड नहीं करता।

## संबंधित रेपो

| रेपो | ज़िम्मेदारी |
| --- | --- |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | डेस्कटॉप Tauri शेल और Android नेटिव शेल: सत्र पेज, बहु-कंप्यूटर पता पुस्तिका, स्प्लिट व्यू और सूचनाएँ |
| dsh-pocket-plugin (यह रेपो) | DSH होस्ट प्लगइन: फ़ोन रिमोट ऐप सेटिंग्स पेज, लोकल प्रॉक्सी, प्रमाणीकरण, तीन कनेक्शन लाइनें, मोबाइल अनुकूलन |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | अपना रिले सर्वर, आपके अपने सर्वर पर डिप्लॉय किया जाता है |
| [dsh-connect-credits](https://github.com/yekz/dsh-connect-credits) | क्रेडिट और इंटरफ़ेस प्लगइन: साइडबार क्रेडिट कैप्सूल और स्टाइल ट्यूनिंग |

दाईं ओर का क्रेडिट स्नैपशॉट इस रेपो द्वारा Node की ओर से एकत्र किया जाता है। जब dsh-connect-credits तीन-विंडो कोटा मार्ग देता है, तब स्नैपशॉट में `goQuota` शामिल होता है; पढ़ा न जा सके या फ़ील्ड अधूरी हो तो वह फ़ील्ड छोड़ दी जाती है, खाली स्थिति या नकली 0 नहीं दिखाया जाता।

## समस्या आने पर

issue भेजते समय पुनरुत्पादन के चरण, सिस्टम और Node का संस्करण, और पूरा त्रुटि संदेश साथ दें। आम गड़बड़ियों की सूची [dsh-pocket-app रेपो](https://github.com/yekz/dsh-pocket-app/blob/main/CHANGE_CHECKLIST-PITFALLS.md) में है।

## लाइसेंस

[MITNC-1.0](https://github.com/the-shop/mitnc/blob/main/LICENSE)। मोबाइल अनुकूलन `dsh-pocket` (MIT लाइसेंस) से पोर्ट किया गया है, कॉपीराइट सूचना `client/mobile/LICENSE.dsh-web-mobile` में सुरक्षित रखी गई है।
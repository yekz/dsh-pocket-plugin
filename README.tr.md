<h1 align="center"><img src="https://raw.githubusercontent.com/yekz/dsh-pocket-app/main/app/app-icon.svg" alt="DSH Pocket simgesi" width="48" height="48" align="absmiddle"> DSH Pocket</h1>

<p align="center">
  <a href="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml"><img src="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/v/dsh-pocket-plugin" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/dm/dsh-pocket-plugin" alt="npm downloads"></a>
  <a href="https://github.com/the-shop/mitnc/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MITNC--1.0-red.svg" alt="License: MITNC-1.0"></a>
  <img src="https://img.shields.io/badge/i18n-15%20languages-blue" alt="i18n">
  <a href="https://dshfind.com/zh/plugins/yekz/dsh-pocket-plugin?ref=badge"><img src="https://dshfind.com/api/badge/yekz/dsh-pocket-plugin" alt="dshfind"></a>
  <a href="https://awesome-dsh-plugin.com/p/yekz/dsh-pocket-plugin/"><img src="https://awesome-dsh-plugin.com/badge.svg" alt="Awesome DSH Plugin"></a>
</p>

<p align="center"><a href="README.md">中文</a> | <a href="README.en.md">English</a> | <a href="README.ja.md">日本語</a> | <a href="README.ko.md">한국어</a> | <a href="README.ru.md">Русский</a> | <a href="README.hi.md">हिन्दी</a> | <a href="README.es.md">Español</a> | <a href="README.fr.md">Français</a> | <a href="README.ar.md">العربية</a> | <a href="README.bn.md">বাংলা</a> | <a href="README.pt.md">Português</a> | <a href="README.ur.md">اردو</a> | <a href="README.id.md">Bahasa Indonesia</a> | <a href="README.de.md">Deutsch</a> | Türkçe</p>

> **Birlikte kullanılan uygulama: [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app), kurulum paketleri [Releases](https://github.com/yekz/dsh-pocket-app/releases/latest) sayfasında.**
>
> **Bu eklenti, bilgisayarınızdaki DSH masaüstü tarafına kurulur.** dsh-pocket-app ile dışarıdayken de aynı bilgisayarın DSH'sini telefonunuzdan kullanmaya devam edebilirsiniz; oturum akışı ve ilerleme görüntüleme gibi deneyimler masaüstündekinden bile daha iyidir (canlı / ayrıntılı / net bu oturum akışı tarzını seviyorsanız). Telefonla QR kodunu bir kez okutun; bilgisayardaki oturumlar telefonda gerçek zamanlı olarak görünür ve doğrudan kullanılabilir.

<p align="center">
  <img src="docs/assets/hero.png" alt="DSH Pocket: mobile session flow and Agent progress" width="100%">
</p>

## Öne çıkanlar

- **Android**: DSH oturumunun akış çıktısını yerel olarak eksiksiz işler; araç çağrılarının neredeyse tamamında özel yerel araç kartı bulunur, web sayfası sarmalaması değildir. İş akışı görevleri, alt ajanlar ve hedef ilerlemesi görselleştirilir, çalışma durumu bir bakışta anlaşılır.
- **macOS / Windows**: birden çok bilgisayarı tek yerden yönetin. Tek tıkla bölünmüş yan yana görünümü, ya da tek tıkla otomatik uyarlanan pencere bölmeyi destekler; süren tüm oturumları aynı anda gösterir.
- **Çok dilli**: ayarlar sayfası ve telefon metinleri DSH arayüz dilini izler; 中文, English, 日本語, 한국어, Русский, हिन्दी, Español, Français, العربية, বাংলা, Português, اردو, Bahasa Indonesia, Deutsch, Türkçe dillerinin tamamı sunulur; ilk açılışta sistem dili otomatik eşleştirilir, eşleşme yoksa eklenti metinleri Çinceye döner.
- **One-click native and web mode switch.** Switch the same session between native views and the web page. Use native mode for tool cards and progress. Use web mode for the full page and extensions.
- **No user data collection.** This app has no tracking, analytics, or telemetry. Sessions, addresses, and access passwords stay on your phone and computer. Remote access only uses the LAN, your own relay, or a direct Tailcat connection that you configure.
- **Manage many machines in one place.** Add as many computers as you need to the address book. Each computer keeps its own lines, access password, and workspace list. Switch computers without scanning again. Sessions, progress, and file entries switch with it.

**Telefon**

<table>
<tr>
<td><img src="docs/assets/screenshots/mobile-task-tree.webp" alt="Telefonda görev ağacı" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-code-diff.webp" alt="Mobile code diff" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-credits-status.webp" alt="Mobile credits and quota" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-mode.webp" alt="Mobile web mode" width="180"></td>
</tr>
<tr>
<td><img src="docs/assets/screenshots/mobile-diff.webp" alt="Telefonda fark istatistikleri" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-design.webp" alt="Mobile web design board" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-diff.webp" alt="Mobile web diff" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-workspaces.webp" alt="Telefonda çalışma alanı çekmecesi" width="180"></td>
</tr>
</table>

**Masaüstü**

<p align="center">
  <img src="docs/assets/screenshots/desktop-split-screen.webp" alt="Masaüstünde çoklu makine bölünmüş görünüm" width="100%">
</p>

<p align="center">
  <img src="docs/assets/screenshots/desktop-dashboard.webp" alt="Masaüstünde oturum genel görünümü" width="100%">
  <img src="docs/assets/screenshots/desktop-session.webp" alt="Masaüstünde oturum sayfası" width="100%">
</p>

## Ne yapar

Kurduktan sonra `dsh web` komutunu yeniden başlatın; ayarlar sayfasına “Telefon Uzak Uygulaması” adlı bir sayfa eklenir. QR kodu, parola, bağlantı yolları, port ve bildirimler bu sayfada yapılandırılır.

- **Yerel proxy**: `dsh web` hizmetini telefona ters proxy olarak aktarır, `Host` ve `Origin` başlıklarını yeniden yazar, böylece telefon bilgisayardaki gerçek arayüzü alır.
- **Telefon Uzak Uygulaması ayarlar sayfası**: QR kodu üretir, geçerli adresi ve parolayı gösterir, yerel ağ ve genel ağ girişini açar veya kapatır.
- **Üç bağlantı yolu**: aynı WiFi üzerinden yerel ağ ile doğrudan; dışarıdayken kendi relay sunucunuz veya Tailcat delik açma ile doğrudan. Bağlantıyı bilgisayar başlatır, genel IP ya da port yönlendirme gerekmez.
- **Kimlik doğrulama ve hız sınırı**: yerel ağ varsayılan olarak parola ister, genel ağ her zaman parola ister. Genel PIN rastgele 16 haneli alfanümeriktir ve **otomatik olarak yenilenmez**. Aynı IP'den 60 saniyede 5 başarısız deneme 60 saniye kilitler, kaba kuvvet denemelerini engeller.
- **Mobil uyarlama**: oturum, geçmiş, model seçimi, çalışma alanı çekmecesi gibi yerel kabuk uç noktaları ve dar ekranda sayfa stillerinin toparlanması.
- **Görev bildirimleri**: yanıt bekleyen, plan incelemesi, onay bekleyen, tamamlandı, başarısız olmak üzere beş olay türü, türe göre açılıp kapatılır; sayfa ön plandayken tekrar açılır pencere göstermez.
- **Aktarım iyileştirmesi**: büyük yanıtlar akış halinde sıkıştırılır, birden çok EventSource tek bir WebSocket'te birleştirilir, uzun oturumlar takılmaz.

## Kurulum

Önce telefon ve masaüstüne [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) kurun (kurulum paketleri [Releases](https://github.com/yekz/dsh-pocket-app/releases/latest) sayfasında); ardından bu eklentiyi bilgisayardaki DSH masaüstü tarafına kurun:

```sh
dsh plugin --profile web add dsh-pocket-plugin -w
npx @deepseek-ai/dsh web   # yeniden başlattıktan sonra geçerli olur
```

Yükseltme:

```sh
dsh plugin --profile web update dsh-pocket-plugin --latest -w
```

Komut sonundaki `-w`, pnpm 9'un workspace kökü kısıtlamasını atlar. Kurulumdan ya da yükseltmeden sonra `dsh web` mutlaka yeniden başlatılmalıdır; çalışan süreç yeni kodu sıcak yüklemez.

## İlgili depolar

| Depo | Rolü |
| --- | --- |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | Masaüstü Tauri kabuğu ve Android yerel kabuğu: oturum sayfası, çoklu bilgisayar adres defteri, bölünmüş görünüm ve bildirimler |
| dsh-pocket-plugin (bu depo) | DSH ana makine eklentisi: Telefon Uzak Uygulaması ayarlar sayfası, yerel proxy, kimlik doğrulama, üç bağlantı yolu, mobil uyarlama |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | Kendi sunucunuzda barındırdığınız relay sunucusu |
| [dsh-connect-credits](https://github.com/yekz/dsh-connect-credits) | Kredi ve arayüz eklentisi: kenar çubuğu kredi kapsülü ve stil toparlaması |

Sağ sütundaki kredi anlık görüntüsü bu depoda Node tarafında toplanır. dsh-connect-credits üç pencereli kota rotasını sağladığında anlık görüntü `goQuota` taşır; okunamazsa ya da alan eksikse bu alan atlanır, boş durum veya sahte 0 gösterilmez.

## Sorun mu var?

Issue açarken yeniden üretme adımlarını, sistem ve Node sürümünü, tam hata metnini ekleyin. Tuzak listesi [dsh-pocket-app deposunda](https://github.com/yekz/dsh-pocket-app/blob/main/CHANGE_CHECKLIST-PITFALLS.md).

## License

[MITNC-1.0](https://github.com/the-shop/mitnc/blob/main/LICENSE). Mobil uyarlama `dsh-pocket` projesinden (MIT lisansı) taşınmıştır; telif bildirimi `client/mobile/LICENSE.dsh-web-mobile` dosyasında korunur.
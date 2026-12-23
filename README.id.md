<h1 align="center"><img src="https://raw.githubusercontent.com/yekz/dsh-pocket-app/main/app/app-icon.svg" alt="Ikon DSH Pocket" width="48" height="48" align="absmiddle"> DSH Pocket</h1>

<p align="center">
  <a href="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml"><img src="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/v/dsh-pocket-plugin" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/dm/dsh-pocket-plugin" alt="npm downloads"></a>
  <a href="https://github.com/the-shop/mitnc/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MITNC--1.0-red.svg" alt="License: MITNC-1.0"></a>
  <img src="https://img.shields.io/badge/i18n-15%20languages-blue" alt="i18n">
  <a href="https://dshfind.com/zh/plugins/yekz/dsh-pocket-plugin?ref=badge"><img src="https://dshfind.com/api/badge/yekz/dsh-pocket-plugin" alt="dshfind"></a>
  <a href="https://awesome-dsh-plugin.com/p/yekz/dsh-pocket-plugin/"><img src="https://awesome-dsh-plugin.com/badge.svg" alt="Awesome DSH Plugin"></a>
</p>

<p align="center"><a href="README.md">中文</a> | <a href="README.en.md">English</a> | <a href="README.ja.md">日本語</a> | <a href="README.ko.md">한국어</a> | <a href="README.ru.md">Русский</a> | <a href="README.hi.md">हिन्दी</a> | <a href="README.es.md">Español</a> | <a href="README.fr.md">Français</a> | <a href="README.ar.md">العربية</a> | <a href="README.bn.md">বাংলা</a> | <a href="README.pt.md">Português</a> | <a href="README.ur.md">اردو</a> | Bahasa Indonesia | <a href="README.de.md">Deutsch</a> | <a href="README.tr.md">Türkçe</a></p>

> **Aplikasi pendamping: [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app), paket instalasi ada di [Releases](https://github.com/yekz/dsh-pocket-app/releases/latest).**
>
> **Plugin ini dipasang di DSH desktop pada komputer Anda.** Dengan dsh-pocket-app, saat sedang di luar Anda tetap bisa melanjutkan DSH di komputer yang sama dari ponsel; pengalaman seperti aliran sesi dan pemantauan progres bahkan lebih baik daripada di desktop (jika Anda juga menyukai gaya aliran sesi yang real-time / detail / jelas ini). Pindai kode QR sekali, dan sesi di komputer langsung terlihat real-time di ponsel serta bisa langsung dioperasikan.

<p align="center">
  <img src="docs/assets/hero.png" alt="DSH Pocket: mobile session flow and Agent progress" width="100%">
</p>

## Fitur unggulan

- **Android**: merender secara native seluruh keluaran streaming sesi DSH; hampir semua pemanggilan tool punya kartu tool native khusus, bukan halaman web yang dibungkus. Tugas alur kerja, subagen, dan progres goal divisualisasikan, sehingga status berjalan jelas sekilas.
- **macOS / Windows**: mengelola banyak komputer dalam satu tempat. Mendukung tampilan berdampingan satu klik, atau pembagian jendela otomatis satu klik yang menampilkan semua sesi yang sedang berjalan sekaligus.
- **Multi-bahasa**: teks halaman pengaturan dan ponsel mengikuti bahasa antarmuka DSH, tersedia lengkap dalam 中文, English, 日本語, 한국어, Русский, हिन्दी, Español, Français, العربية, বাংলা, Português, اردو, Bahasa Indonesia, Deutsch, Türkçe; peluncuran pertama mencocokkan bahasa sistem secara otomatis, dan bila tidak ada yang cocok, teks plugin kembali ke bahasa Mandarin.
- **One-click native and web mode switch.** Switch the same session between native views and the web page. Use native mode for tool cards and progress. Use web mode for the full page and extensions.
- **No user data collection.** This app has no tracking, analytics, or telemetry. Sessions, addresses, and access passwords stay on your phone and computer. Remote access only uses the LAN, your own relay, or a direct Tailcat connection that you configure.
- **Manage many machines in one place.** Add as many computers as you need to the address book. Each computer keeps its own lines, access password, and workspace list. Switch computers without scanning again. Sessions, progress, and file entries switch with it.

**Ponsel**

<table>
<tr>
<td><img src="docs/assets/screenshots/mobile-task-tree.webp" alt="Pohon tugas di ponsel" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-code-diff.webp" alt="Mobile code diff" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-credits-status.webp" alt="Mobile credits and quota" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-mode.webp" alt="Mobile web mode" width="180"></td>
</tr>
<tr>
<td><img src="docs/assets/screenshots/mobile-diff.webp" alt="Statistik diff di ponsel" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-design.webp" alt="Mobile web design board" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-diff.webp" alt="Mobile web diff" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-workspaces.webp" alt="Laci workspace di ponsel" width="180"></td>
</tr>
</table>

**Desktop**

<p align="center">
  <img src="docs/assets/screenshots/desktop-split-screen.webp" alt="Tampilan terbagi multi-komputer di desktop" width="100%">
</p>

<p align="center">
  <img src="docs/assets/screenshots/desktop-dashboard.webp" alt="Ikhtisar sesi di desktop" width="100%">
  <img src="docs/assets/screenshots/desktop-session.webp" alt="Halaman sesi di desktop" width="100%">
</p>

## Apa fungsinya

Setelah dipasang, mulai ulang `dsh web`, dan halaman pengaturan akan bertambah satu halaman “Aplikasi remote ponsel”. Kode QR, kata sandi, jalur koneksi, port, dan notifikasi semuanya diatur di halaman ini.

- **Proksi lokal**: melakukan reverse proxy `dsh web` ke ponsel, menulis ulang `Host` dan `Origin`, sehingga ponsel mendapat antarmuka asli dari komputer.
- **Halaman pengaturan Aplikasi remote ponsel**: membuat kode QR, menampilkan alamat dan kata sandi saat ini, serta menyalakan atau mematikan akses LAN dan akses publik.
- **Tiga jalur koneksi**: WiFi yang sama lewat LAN langsung; saat di luar, lewat relay mandiri atau Tailcat hole punching. Komputer yang aktif membuka koneksi, jadi tidak perlu IP publik atau port forwarding.
- **Autentikasi dan pembatasan laju**: LAN secara default memerlukan kata sandi, akses publik selalu memerlukan kata sandi. PIN publik berupa 16 karakter alfanumerik acak dan **tidak diperbarui otomatis**. Lima kegagalan dalam 60 detik dari IP yang sama mengunci 60 detik, menahan brute force.
- **Adaptasi seluler**: endpoint native shell untuk sesi, riwayat, pemilihan model, dan laci workspace, serta penyesuaian gaya halaman di layar sempit.
- **Notifikasi tugas**: lima jenis peristiwa—menunggu jawaban, tinjauan rencana, menunggu persetujuan, selesai, gagal—dapat dinyalakan per jenis, dan tidak muncul ganda saat halaman berada di depan.
- **Optimasi transfer**: respons besar dikompresi secara streaming, beberapa EventSource digabung menjadi satu WebSocket, sesi panjang tidak tersendat.

## Instalasi

Pasang [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) di ponsel dan desktop lebih dulu (paket instalasi ada di [Releases](https://github.com/yekz/dsh-pocket-app/releases/latest)); lalu pasang plugin ini di DSH desktop pada komputer:

```sh
dsh plugin --profile web add dsh-pocket-plugin -w
npx @deepseek-ai/dsh web   # berlaku setelah restart
```

Pembaruan:

```sh
dsh plugin --profile web update dsh-pocket-plugin --latest -w
```

`-w` di akhir perintah melewati batasan pnpm 9 pada workspace root. Setelah memasang atau memperbarui, `dsh web` harus dimulai ulang; proses yang berjalan tidak memuat kode baru secara hot.

## Repositori terkait

| Repositori | Peran |
| --- | --- |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | Shell Tauri desktop dan shell native Android: halaman sesi, buku alamat multi-komputer, tampilan terbagi, dan notifikasi |
| dsh-pocket-plugin (repo ini) | Plugin host DSH: halaman pengaturan Aplikasi remote ponsel, proksi lokal, autentikasi, tiga jalur koneksi, adaptasi seluler |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | Server relay mandiri, dipasang di server Anda sendiri |
| [dsh-connect-credits](https://github.com/yekz/dsh-connect-credits) | Plugin kredit dan antarmuka: kapsul kredit di sidebar dan penyesuaian gaya |

Snapshot kredit di kolom kanan diagregasi di sisi Node oleh repo ini. Saat dsh-connect-credits menyediakan rute kuota tiga jendela, snapshot membawa `goQuota`; jika tidak terbaca atau kolomnya tidak lengkap, kolom itu dihilangkan, bukan menampilkan keadaan kosong atau 0 palsu.

## Ada masalah?

Saat membuka issue, sertakan langkah reproduksi, versi sistem dan Node, serta teks galat lengkap. Daftar jebakan ada di [repo dsh-pocket-app](https://github.com/yekz/dsh-pocket-app/blob/main/CHANGE_CHECKLIST-PITFALLS.md).

## License

[MITNC-1.0](https://github.com/the-shop/mitnc/blob/main/LICENSE). Adaptasi seluler diadopsi dari `dsh-pocket` (lisensi MIT), pemberitahuan hak cipta dipertahankan di `client/mobile/LICENSE.dsh-web-mobile`.
<h1 align="center"><img src="https://raw.githubusercontent.com/yekz/dsh-pocket-app/main/app/app-icon.svg" alt="DSH Pocket Symbol" width="48" height="48" align="absmiddle"> DSH Pocket</h1>

<p align="center">
  <a href="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml"><img src="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/v/dsh-pocket-plugin" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/dm/dsh-pocket-plugin" alt="npm downloads"></a>
  <a href="https://github.com/the-shop/mitnc/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MITNC--1.0-red.svg" alt="License: MITNC-1.0"></a>
  <img src="https://img.shields.io/badge/i18n-15%20languages-blue" alt="i18n">
  <a href="https://dshfind.com/zh/plugins/yekz/dsh-pocket-plugin?ref=badge"><img src="https://dshfind.com/api/badge/yekz/dsh-pocket-plugin" alt="dshfind"></a>
  <a href="https://awesome-dsh-plugin.com/p/yekz/dsh-pocket-plugin/"><img src="https://awesome-dsh-plugin.com/badge.svg" alt="Awesome DSH Plugin"></a>
</p>

<p align="center"><a href="README.md">中文</a> | <a href="README.en.md">English</a> | <a href="README.ja.md">日本語</a> | <a href="README.ko.md">한국어</a> | <a href="README.ru.md">Русский</a> | <a href="README.hi.md">हिन्दी</a> | <a href="README.es.md">Español</a> | <a href="README.fr.md">Français</a> | <a href="README.ar.md">العربية</a> | <a href="README.bn.md">বাংলা</a> | <a href="README.pt.md">Português</a> | <a href="README.ur.md">اردو</a> | <a href="README.id.md">Bahasa Indonesia</a> | Deutsch | <a href="README.tr.md">Türkçe</a></p>

> **Begleit-App: [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app), die Installationspakete liegen unter [Releases](https://github.com/yekz/dsh-pocket-app/releases/latest).**
>
> **Dieses Plugin wird im DSH-Desktop auf deinem Computer installiert.** Zusammen mit dsh-pocket-app kannst du unterwegs auf dem Handy mit dem DSH desselben Computers weiterarbeiten; Sitzungsstrom und Fortschrittsansicht sind dort sogar besser als am Desktop (wenn dir dieser Stil eines live mitlaufenden, detaillierten und klaren Sitzungsstroms ebenfalls gefällt). Einmal den QR-Code scannen, schon sind die Sitzungen des Computers in Echtzeit auf dem Handy sichtbar und direkt bedienbar.

<p align="center">
  <img src="docs/assets/hero.png" alt="DSH Pocket: mobile session flow and Agent progress" width="100%">
</p>

## Highlights

- **Android**: natives Rendern der vollständigen Streaming-Ausgabe von DSH-Sitzungen; die meisten Tool-Aufrufe erhalten eine eigene native Tool-Karte statt einer in ein WebView verpackten Seite. Workflow-Aufgaben, Subagenten und Zielfortschritt werden visualisiert, der Laufzustand ist auf einen Blick klar.
- **macOS / Windows**: mehrere Computer zentral verwalten. Per Klick als Split-Screen nebeneinander anzeigen oder das Fenster automatisch passend aufteilen und damit alle laufenden Sitzungen gleichzeitig darstellen.
- **Mehrsprachig**: Texte in den Einstellungen und auf dem Handy folgen der DSH-Oberflächensprache; vollständig verfügbar sind 中文, English, 日本語, 한국어, Русский, हिन्दी, Español, Français, العربية, বাংলা, Português, اردو, Bahasa Indonesia, Deutsch und Türkçe. Beim ersten Start wird automatisch die Systemsprache gewählt; passt keine, fallen die Plugin-Texte auf Chinesisch zurück.
- **One-click native and web mode switch.** Switch the same session between native views and the web page. Use native mode for tool cards and progress. Use web mode for the full page and extensions.
- **No user data collection.** This app has no tracking, analytics, or telemetry. Sessions, addresses, and access passwords stay on your phone and computer. Remote access only uses the LAN, your own relay, or a direct Tailcat connection that you configure.
- **Manage many machines in one place.** Add as many computers as you need to the address book. Each computer keeps its own lines, access password, and workspace list. Switch computers without scanning again. Sessions, progress, and file entries switch with it.

**Handy**

<table>
<tr>
<td><img src="docs/assets/screenshots/mobile-task-tree.webp" alt="Aufgabenbaum auf dem Handy" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-code-diff.webp" alt="Mobile code diff" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-credits-status.webp" alt="Mobile credits and quota" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-mode.webp" alt="Mobile web mode" width="180"></td>
</tr>
<tr>
<td><img src="docs/assets/screenshots/mobile-diff.webp" alt="Diff-Statistik auf dem Handy" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-design.webp" alt="Mobile web design board" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-diff.webp" alt="Mobile web diff" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-workspaces.webp" alt="Workspace-Drawer auf dem Handy" width="180"></td>
</tr>
</table>

**Desktop**

<p align="center">
  <img src="docs/assets/screenshots/desktop-split-screen.webp" alt="Split-Screen mehrerer Rechner am Desktop" width="100%">
</p>

<p align="center">
  <img src="docs/assets/screenshots/desktop-dashboard.webp" alt="Sitzungsübersicht am Desktop" width="100%">
  <img src="docs/assets/screenshots/desktop-session.webp" alt="Sitzungsseite am Desktop" width="100%">
</p>

## Was es macht

Nach der Installation `dsh web` neu starten, dann erscheint in den Einstellungen die Seite **Telefon-Fernzugriff**. QR-Code, Passwort, Verbindungswege, Port und Benachrichtigungen werden alle auf dieser Seite konfiguriert.

- **Lokaler Proxy**: `dsh web` wird für das Handy als Reverse-Proxy bereitgestellt, dabei werden `Host` und `Origin` umgeschrieben, damit das Handy die echte Oberfläche des Computers bekommt.
- **Einstellungsseite Telefon-Fernzugriff**: erzeugt den QR-Code, zeigt die aktuelle Adresse und das Passwort und schaltet LAN- und öffentlichen Zugang.
- **Drei Verbindungswege**: im selben WLAN direkte LAN-Verbindung; unterwegs über einen selbst betriebenen Relay oder direkt per Tailcat-Hole-Punching. Der Computer baut die Verbindung ausgehend auf, eine öffentliche IP oder Portweiterleitung ist nicht nötig.
- **Authentifizierung und Ratenbegrenzung**: LAN verlangt standardmäßig ein Passwort, der öffentliche Zugang immer. Die öffentliche PIN besteht aus 16 zufälligen Buchstaben und Ziffern und wird **nicht automatisch gewechselt**. Fünf Fehlversuche von derselben IP innerhalb von 60 Sekunden sperren sie 60 Sekunden lang und blockieren so Brute-Force-Versuche.
- **Mobile Anpassung**: native Shell-Endpunkte für Sitzungen, Verlauf, Modellauswahl und Workspace-Drawer sowie Stil-Fixes für schmale Bildschirme.
- **Aufgaben-Benachrichtigungen**: fünf Ereignistypen (Antwort nötig, Plan-Prüfung, Freigabe nötig, erledigt, fehlgeschlagen), jeweils einzeln schaltbar; liegt die Seite im Vordergrund, wird nicht doppelt benachrichtigt.
- **Transport-Optimierung**: gestreamte Kompression großer Antworten, mehrere EventSources zu einem WebSocket gebündelt, damit lange Sitzungen flüssig bleiben.

## Installation

Zuerst [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) auf Handy und Desktop installieren (die Installationspakete liegen unter [Releases](https://github.com/yekz/dsh-pocket-app/releases/latest)); dann dieses Plugin im DSH-Desktop auf dem Computer installieren:

```sh
dsh plugin --profile web add dsh-pocket-plugin -w
npx @deepseek-ai/dsh web   # wirkt erst nach einem Neustart
```

Upgrade:

```sh
dsh plugin --profile web update dsh-pocket-plugin --latest -w
```

Das `-w` am Befehlsende umgeht die Beschränkung von pnpm 9 auf das Workspace-Root. Nach der Installation oder einem Upgrade muss `dsh web` neu gestartet werden; ein laufender Prozess lädt den neuen Code nicht im laufenden Betrieb nach.

## Verwandte Repositories

| Repository | Zuständig für |
| --- | --- |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | Tauri-Shell für den Desktop und native Android-Shell: Sitzungsseite, Adressbuch für mehrere Computer, Split-Screen und Benachrichtigungen |
| dsh-pocket-plugin (dieses Repo) | DSH-Host-Plugin: Einstellungsseite Telefon-Fernzugriff, lokaler Proxy, Authentifizierung, drei Verbindungswege, mobile Anpassung |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | Selbst betriebener Relay-Server, auf deinem eigenen Server deployed |
| [dsh-connect-credits](https://github.com/yekz/dsh-connect-credits) | Punkte- und UI-Plugin: Punkte-Kapsel in der Seitenleiste und Stil-Fixes |

Der Punkte-Snapshot in der rechten Spalte wird in diesem Repo auf der Node-Seite aggregiert. Liefert dsh-connect-credits die Kontingent-Route über drei Fenster, trägt der Snapshot `goQuota`; ist sie nicht lesbar oder sind Felder unvollständig, wird das Feld weggelassen, statt einen leeren Zustand oder eine falsche 0 anzuzeigen.

## Bei Problemen

Beim Erstellen eines Issues bitte Reproduktionsschritte, Betriebssystem- und Node-Version sowie den vollständigen Fehlertext mitgeben. Die Liste der Stolperfallen liegt im [dsh-pocket-app-Repo](https://github.com/yekz/dsh-pocket-app/blob/main/CHANGE_CHECKLIST-PITFALLS.md).

## License

[MITNC-1.0](https://github.com/the-shop/mitnc/blob/main/LICENSE). Die mobile Anpassung ist aus `dsh-pocket` (MIT-Lizenz) portiert; der Copyright-Hinweis bleibt in `client/mobile/LICENSE.dsh-web-mobile` erhalten.
<h1 align="center"><img src="https://raw.githubusercontent.com/yekz/dsh-pocket-app/main/app/app-icon.svg" alt="Icône DSH Pocket" width="48" height="48" align="absmiddle"> DSH Pocket</h1>

<p align="center">
  <a href="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml"><img src="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/v/dsh-pocket-plugin" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/dm/dsh-pocket-plugin" alt="npm downloads"></a>
  <a href="https://github.com/the-shop/mitnc/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MITNC--1.0-red.svg" alt="License: MITNC-1.0"></a>
  <img src="https://img.shields.io/badge/i18n-15%20languages-blue" alt="i18n">
  <a href="https://dshfind.com/zh/plugins/yekz/dsh-pocket-plugin?ref=badge"><img src="https://dshfind.com/api/badge/yekz/dsh-pocket-plugin" alt="dshfind"></a>
  <a href="https://awesome-dsh-plugin.com/p/yekz/dsh-pocket-plugin/"><img src="https://awesome-dsh-plugin.com/badge.svg" alt="Awesome DSH Plugin"></a>
</p>

<p align="center"><a href="README.md">中文</a> | <a href="README.en.md">English</a> | <a href="README.ja.md">日本語</a> | <a href="README.ko.md">한국어</a> | <a href="README.ru.md">Русский</a> | <a href="README.hi.md">हिन्दी</a> | <a href="README.es.md">Español</a> | Français | <a href="README.ar.md">العربية</a> | <a href="README.bn.md">বাংলা</a> | <a href="README.pt.md">Português</a> | <a href="README.ur.md">اردو</a> | <a href="README.id.md">Bahasa Indonesia</a> | <a href="README.de.md">Deutsch</a> | <a href="README.tr.md">Türkçe</a></p>

> **Application compagnon : [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app), installateurs dans les [Releases](https://github.com/yekz/dsh-pocket-app/releases/latest).**
>
> **Ce plugin s'installe dans DSH, sur l'ordinateur.** Avec dsh-pocket-app, vous pouvez continuer à utiliser le DSH de ce même ordinateur depuis votre téléphone, même en déplacement ; et pour les sessions, le suivi de progression et ce genre d'usages, l'expérience sur téléphone est même meilleure que sur le bureau (si vous aimez aussi ce style de flux de session en temps réel / détaillé / clair). Un seul scan de QR code et les sessions de l'ordinateur sont visibles en temps réel sur le téléphone, prêtes à être pilotées.

<p align="center">
  <img src="docs/assets/hero.png" alt="DSH Pocket: mobile session flow and Agent progress" width="100%">
</p>

## Points forts

- **Android** : rendu natif de la sortie de session DSH en streaming complète ; la grande majorité des appels d'outils disposent d'une carte d'outil native dédiée, et non d'une simple coque web. Les tâches de workflow, les sous-agents et la progression des objectifs sont visualisés, l'état d'exécution se lit d'un coup d'œil.
- **macOS / Windows** : plusieurs ordinateurs gérés au même endroit. Affichage côte à côte en un clic, ou découpage automatique et adaptatif de la fenêtre pour présenter d'un seul coup toutes les sessions en cours.
- **Multilingue** : les textes des réglages et du téléphone suivent la langue de l'interface DSH, avec la prise en charge complète de 中文, English, 日本語, 한국어, Русский, हिन्दी, Español, Français, العربية, বাংলা, Português, اردو, Bahasa Indonesia, Deutsch et Türkçe ; au premier démarrage, la langue du système est détectée automatiquement, et à défaut les textes du plugin reviennent au chinois.
- **One-click native and web mode switch.** Switch the same session between native views and the web page. Use native mode for tool cards and progress. Use web mode for the full page and extensions.
- **No user data collection.** This app has no tracking, analytics, or telemetry. Sessions, addresses, and access passwords stay on your phone and computer. Remote access only uses the LAN, your own relay, or a direct Tailcat connection that you configure.
- **Manage many machines in one place.** Add as many computers as you need to the address book. Each computer keeps its own lines, access password, and workspace list. Switch computers without scanning again. Sessions, progress, and file entries switch with it.

**Téléphone**

<table>
<tr>
<td><img src="docs/assets/screenshots/mobile-task-tree.webp" alt="Arborescence des tâches sur téléphone" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-code-diff.webp" alt="Mobile code diff" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-credits-status.webp" alt="Mobile credits and quota" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-mode.webp" alt="Mobile web mode" width="180"></td>
</tr>
<tr>
<td><img src="docs/assets/screenshots/mobile-diff.webp" alt="Statistiques de différences sur téléphone" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-design.webp" alt="Mobile web design board" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-diff.webp" alt="Mobile web diff" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-workspaces.webp" alt="Tiroir des espaces de travail sur téléphone" width="180"></td>
</tr>
</table>

**Bureau**

<p align="center">
  <img src="docs/assets/screenshots/desktop-split-screen.webp" alt="Partage d'écran multi-machines sur bureau" width="100%">
</p>

<p align="center">
  <img src="docs/assets/screenshots/desktop-dashboard.webp" alt="Vue d'ensemble des sessions sur bureau" width="100%">
  <img src="docs/assets/screenshots/desktop-session.webp" alt="Page de session sur bureau" width="100%">
</p>

## Ce qu'il fait

Une fois installé, redémarrez `dsh web` : une page « Application distante du téléphone » apparaît dans les réglages. Le QR code, le mot de passe, les routes de connexion, le port et les notifications se configurent tous sur cette page.

- **Proxy local** : redirige `dsh web` en proxy inverse vers le téléphone, en réécrivant `Host` et `Origin`, pour que le téléphone reçoive la véritable interface de l'ordinateur.
- **Page de réglages Application distante du téléphone** : génère le QR code, affiche l'adresse et le mot de passe actuels, active ou coupe les entrées réseau local et Internet.
- **Trois routes de connexion** : en réseau local direct sur le même WiFi ; en déplacement, via un relais auto-hébergé ou un perçage NAT Tailcat en direct. C'est l'ordinateur qui ouvre la connexion : ni IP publique ni redirection de port.
- **Authentification et limitation de débit** : le réseau local exige un mot de passe par défaut, l'accès public toujours. Le PIN public est un code alphanumérique aléatoire de 16 caractères, **jamais renouvelé automatiquement**. 5 échecs en 60 secondes depuis une même IP bloquent celle-ci pendant 60 secondes, de quoi arrêter les attaques par force brute.
- **Adaptation mobile** : points d'entrée de la coque native pour les sessions, l'historique, la sélection du modèle et le tiroir des espaces de travail, plus l'ajustement des styles de page sur écran étroit.
- **Notifications de tâche** : attente de votre réponse, revue du plan, approbation en attente, terminaison et échec, cinq types d'événements activables séparément, sans double popup lorsque la page est au premier plan.
- **Optimisation du transport** : compression en flux des grosses réponses, plusieurs EventSource fusionnés en un seul WebSocket, pour que les longues sessions ne saccadent pas.

## Installation

Installez d'abord [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) sur le téléphone et sur le bureau (installateurs dans les [Releases](https://github.com/yekz/dsh-pocket-app/releases/latest)) ; installez ensuite ce plugin dans DSH, sur l'ordinateur :

```sh
dsh plugin --profile web add dsh-pocket-plugin -w
npx @deepseek-ai/dsh web   # effectif après redémarrage
```

Mise à niveau :

```sh
dsh plugin --profile web update dsh-pocket-plugin --latest -w
```

Le `-w` en fin de commande contourne la restriction de pnpm 9 sur la racine du workspace. Après l'installation ou la mise à niveau, redémarrez impérativement `dsh web` : un processus en cours ne recharge pas le nouveau code à chaud.

## Dépôts associés

| Dépôt | Rôle |
| --- | --- |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | Coque Tauri de bureau et coque native Android : page de session, carnet d'adresses multi-ordinateurs, partage d'écran et notifications |
| dsh-pocket-plugin (ce dépôt) | Plugin hôte DSH : page de réglages Application distante du téléphone, proxy local, authentification, trois routes de connexion, adaptation mobile |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | Serveur de relais auto-hébergé, déployé sur votre propre serveur |
| [dsh-connect-credits](https://github.com/yekz/dsh-connect-credits) | Plugin de crédits et d'interface : capsule de crédits dans la barre latérale et ajustements de style |

L'instantané des crédits de la colonne de droite est agrégé côté Node dans ce dépôt. Lorsque dsh-connect-credits fournit la route de quota à trois fenêtres, l'instantané porte `goQuota` ; si la lecture échoue ou qu'un champ manque, ce champ est omis, sans état vide ni faux 0.

## En cas de problème

Pour ouvrir une issue, joignez les étapes de reproduction, votre système et la version de Node, ainsi que l'intégralité du message d'erreur. La liste des pièges se trouve dans le [dépôt dsh-pocket-app](https://github.com/yekz/dsh-pocket-app/blob/main/CHANGE_CHECKLIST-PITFALLS.md).

## License

[MITNC-1.0](https://github.com/the-shop/mitnc/blob/main/LICENSE). L'adaptation mobile est portée depuis `dsh-pocket` (licence MIT), la mention de copyright est conservée dans `client/mobile/LICENSE.dsh-web-mobile`.
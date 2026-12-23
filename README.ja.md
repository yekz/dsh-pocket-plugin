<h1 align="center"><img src="https://raw.githubusercontent.com/yekz/dsh-pocket-app/main/app/app-icon.svg" alt="DSH Pocket アイコン" width="48" height="48" align="absmiddle"> DSH Pocket</h1>

<p align="center">
  <a href="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml"><img src="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/v/dsh-pocket-plugin" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/dm/dsh-pocket-plugin" alt="npm downloads"></a>
  <a href="https://github.com/the-shop/mitnc/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MITNC--1.0-red.svg" alt="License: MITNC-1.0"></a>
  <img src="https://img.shields.io/badge/i18n-15%20languages-blue" alt="i18n">
  <a href="https://dshfind.com/zh/plugins/yekz/dsh-pocket-plugin?ref=badge"><img src="https://dshfind.com/api/badge/yekz/dsh-pocket-plugin" alt="dshfind"></a>
  <a href="https://awesome-dsh-plugin.com/p/yekz/dsh-pocket-plugin/"><img src="https://awesome-dsh-plugin.com/badge.svg" alt="Awesome DSH Plugin"></a>
</p>

<p align="center"><a href="README.md">中文</a> | <a href="README.en.md">English</a> | 日本語 | <a href="README.ko.md">한국어</a> | <a href="README.ru.md">Русский</a> | <a href="README.hi.md">हिन्दी</a> | <a href="README.es.md">Español</a> | <a href="README.fr.md">Français</a> | <a href="README.ar.md">العربية</a> | <a href="README.bn.md">বাংলা</a> | <a href="README.pt.md">Português</a> | <a href="README.ur.md">اردو</a> | <a href="README.id.md">Bahasa Indonesia</a> | <a href="README.de.md">Deutsch</a> | <a href="README.tr.md">Türkçe</a></p>

> **対応アプリ：[dsh-pocket-app](https://github.com/yekz/dsh-pocket-app)、インストーラーは [Releases](https://github.com/yekz/dsh-pocket-app/releases/latest) にあります。**
>
> **本プラグインは、お使いのコンピューターの DSH デスクトップ側にインストールします。** dsh-pocket-app と組み合わせれば、外出先でも同じコンピューターの DSH をスマホでそのまま使えます。セッションストリームや進捗確認といった体験は、デスクトップ側より快適なほどです（このリアルタイムで詳細かつ明快なセッションストリームのスタイルがお好みなら、なおさらです）。スマホで QR コードを一度読み取るだけで、コンピューター上のセッションがスマホにリアルタイムで表示され、そのまま操作できます。

<p align="center">
  <img src="docs/assets/hero.png" alt="DSH Pocket：スマートフォンのセッションと Agent 進捗" width="100%">
</p>

## 主な機能

- **Android**：DSH セッションのストリーミング出力をネイティブに描画します。ほとんどのツール呼び出しには専用のネイティブツールカードが付き、Web ページを包んだだけのものではありません。ワークフロータスク、サブエージェント、ゴールの進捗を可視化し、実行状態が一目で分かります。
- **macOS / Windows**：複数のコンピューターをまとめて管理できます。ワンクリックで分割表示して並べることも、ウィンドウを自動で最適に分割して進行中のセッションをすべて同時に表示することもできます。
- **多言語対応**：設定ページとスマホ側の文言は DSH の画面言語に追従し、中国語、English、日本語、한국어、Русский、हिन्दी、Español、Français、العربية、বাংলা、Português、اردو、Bahasa Indonesia、Deutsch、Türkçe を完全に提供します。初回起動時はシステム言語に自動で合わせ、一致するものがない場合はプラグインの文言を中国語にフォールバックします。
- **ネイティブモードとウェブモードをワンクリックで切替。** 同じセッションをネイティブ View とウェブページの間で切替えます。ツールカードと進捗はネイティブで、完全なページと拡張機能はウェブで見ます。
- **ユーザーデータは一切収集しません。** 本 App にはトラッキング、解析、テレメトリがありません。セッション、アドレス帳、アクセスパスワードはスマートフォンとコンピューター内だけに保存されます。リモートアクセスは設定した LAN、自分で用意したリレー、Tailcat ダイレクト接続だけを通ります。
- **多台のコンピューターを一か所で管理。** アドレス帳には任意の数のコンピューターを追加できます。各コンピューターは回線、アクセスパスワード、ワークスペース一覧を個別に保持します。切り替え時に再スキャンは不要です。セッション、進捗、ファイルの入口も一緒に切り替わります。

**スマホ側**

<table>
<tr>
<td><img src="docs/assets/screenshots/mobile-task-tree.webp" alt="スマホ側のタスクツリー" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-code-diff.webp" alt="スマートフォンのコード diff" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-credits-status.webp" alt="スマートフォンのクレジットと割り当て" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-mode.webp" alt="スマートフォンのウェブモード" width="180"></td>
</tr>
<tr>
<td><img src="docs/assets/screenshots/mobile-diff.webp" alt="スマホ側の差分統計" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-design.webp" alt="スマートフォンのウェブモード設計台" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-diff.webp" alt="スマートフォンのウェブモード diff" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-workspaces.webp" alt="スマホ側のワークスペースドロワー" width="180"></td>
</tr>
</table>

**デスクトップ側**

<p align="center">
  <img src="docs/assets/screenshots/desktop-split-screen.webp" alt="デスクトップ側の複数マシン分割表示" width="100%">
</p>

<p align="center">
  <img src="docs/assets/screenshots/desktop-dashboard.webp" alt="デスクトップ側のセッション一覧" width="100%">
  <img src="docs/assets/screenshots/desktop-session.webp" alt="デスクトップ側のセッションページ" width="100%">
</p>

## 何をするか

インストールして `dsh web` を再起動すると、設定ページに「スマホ遠隔アプリ」というページが 1 つ増えます。QR コード、パスワード、接続経路、ポート、通知はすべてこのページで設定します。

- **ローカルプロキシ**：`dsh web` をスマホへリバースプロキシし、`Host` と `Origin` を書き換えて、コンピューター側の本物の画面をスマホに届けます。
- **スマホ遠隔アプリ設定ページ**：QR コードを生成し、現在のアドレスとパスワードを表示し、LAN とインターネットの入口をオン/オフします。
- **3 つの接続経路**：同じ WiFi なら LAN で直結。外出先では自前の中継サーバーか Tailcat のホールパンチングによる直結。コンピューター側から自ら接続を張るため、グローバル IP もポート転送も不要です。
- **認証とレート制限**：LAN は既定でパスワードが必要、インターネット経由は常にパスワードが必要で、ランダムに生成した 16 桁の英数字 PIN を使います。公開 PIN は**自動では更新されません**。同じ IP で 60 秒間に 5 回失敗すると 60 秒間ロックし、総当たり攻撃を防ぎます。
- **モバイル向け最適化**：セッション、履歴、モデル選択、ワークスペースドロワーといったネイティブシェル向けエンドポイント、および狭い画面でのページスタイルの調整。
- **タスク通知**：回答待ち、プランレビュー、承認待ち、完了、失敗の 5 種類のイベントを種類ごとにオン/オフでき、ページが前面にあるときは重複してポップアップしません。
- **転送の最適化**：大きなレスポンスをストリーミング圧縮し、複数の EventSource を 1 本の WebSocket にまとめるので、長いセッションでも引っかかりません。

## インストール

まずスマホとデスクトップに [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) をインストールし（インストーラーは [Releases](https://github.com/yekz/dsh-pocket-app/releases/latest)）、続いてコンピューターの DSH デスクトップ側に本プラグインをインストールします：

```sh
dsh plugin --profile web add dsh-pocket-plugin -w
npx @deepseek-ai/dsh web   # 再起動後に有効になります
```

アップグレード：

```sh
dsh plugin --profile web update dsh-pocket-plugin --latest -w
```

コマンド末尾の `-w` は、pnpm 9 の workspace ルートに対する制限を回避するためのものです。インストール後またはアップグレード後は必ず `dsh web` を再起動してください。実行中のプロセスは新しいコードをホットリロードしません。

## 関連リポジトリ

| リポジトリ | 役割 |
| --- | --- |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | デスクトップ Tauri シェルと Android ネイティブシェル：セッションページ、複数コンピューターのアドレス帳、分割表示、通知 |
| dsh-pocket-plugin（本リポジトリ） | DSH ホストプラグイン：スマホ遠隔アプリ設定ページ、ローカルプロキシ、認証、3 つの接続経路、モバイル向け最適化 |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | 自前の中継サーバー。自分のサーバーにデプロイします |
| [dsh-connect-credits](https://github.com/yekz/dsh-connect-credits) | クレジットと UI のプラグイン：サイドバーのクレジットカプセルとスタイルの調整 |

右カラムのクレジットスナップショットは、本リポジトリが Node 側で集約しています。dsh-connect-credits が 3 ウィンドウのクォータ経路を提供する場合、スナップショットに `goQuota` が付きます。取得できない場合やフィールドが欠けている場合は、空の状態や偽の 0 を表示せず、そのフィールドを省きます。

## 困ったときは

issue を立てるときは、再現手順、OS と Node のバージョン、エラー全文を添えてください。ハマりどころの一覧は [dsh-pocket-app リポジトリ](https://github.com/yekz/dsh-pocket-app/blob/main/CHANGE_CHECKLIST-PITFALLS.md) にあります。

## License

[MITNC-1.0](https://github.com/the-shop/mitnc/blob/main/LICENSE)。モバイル向けのレイアウトは `dsh-pocket`（MIT ライセンス）から移植したもので、著作権表示は `client/mobile/LICENSE.dsh-web-mobile` に残しています。
<h1 align="center"><img src="https://raw.githubusercontent.com/yekz/dsh-pocket-app/main/app/app-icon.svg" alt="Ícone do DSH Pocket" width="48" height="48" align="absmiddle"> DSH Pocket</h1>

<p align="center">
  <a href="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml"><img src="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/v/dsh-pocket-plugin" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/dm/dsh-pocket-plugin" alt="npm downloads"></a>
  <a href="https://github.com/the-shop/mitnc/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MITNC--1.0-red.svg" alt="License: MITNC-1.0"></a>
  <img src="https://img.shields.io/badge/i18n-15%20languages-blue" alt="i18n">
  <a href="https://dshfind.com/zh/plugins/yekz/dsh-pocket-plugin?ref=badge"><img src="https://dshfind.com/api/badge/yekz/dsh-pocket-plugin" alt="dshfind"></a>
  <a href="https://awesome-dsh-plugin.com/p/yekz/dsh-pocket-plugin/"><img src="https://awesome-dsh-plugin.com/badge.svg" alt="Awesome DSH Plugin"></a>
</p>

<p align="center"><a href="README.md">中文</a> | <a href="README.en.md">English</a> | <a href="README.ja.md">日本語</a> | <a href="README.ko.md">한국어</a> | <a href="README.ru.md">Русский</a> | <a href="README.hi.md">हिन्दी</a> | <a href="README.es.md">Español</a> | <a href="README.fr.md">Français</a> | <a href="README.ar.md">العربية</a> | <a href="README.bn.md">বাংলা</a> | Português | <a href="README.ur.md">اردو</a> | <a href="README.id.md">Bahasa Indonesia</a> | <a href="README.de.md">Deutsch</a> | <a href="README.tr.md">Türkçe</a></p>

> **App complementar: [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app), instaladores em [Releases](https://github.com/yekz/dsh-pocket-app/releases/latest).**
>
> **Este plugin é instalado no DSH desktop do seu computador.** Com o dsh-pocket-app, você continua usando o DSH do mesmo computador pelo celular quando está fora de casa; o fluxo de sessão e o acompanhamento de progresso chegam a ser melhores que no desktop (se você também gosta desse estilo de sessão em tempo real, detalhado e claro). Escaneie o QR code uma vez e as sessões do computador ficam visíveis no celular em tempo real, prontas para operar.

<p align="center">
  <img src="docs/assets/hero.png" alt="DSH Pocket: mobile session flow and Agent progress" width="100%">
</p>

## Destaques

- **Android**: renderização nativa de toda a saída de sessão em streaming do DSH; a maioria das chamadas de ferramenta tem um cartão de ferramenta nativo dedicado, em vez de uma página web embutida. Tarefas de workflow, subagentes e o progresso de metas são visualizados, e o estado de execução fica claro num relance.
- **macOS / Windows**: gerencie várias máquinas em um só lugar. Com um clique, divida a tela para ver as máquinas lado a lado, ou divida a janela automaticamente para mostrar todas as sessões em andamento ao mesmo tempo.
- **Idiomas**: os textos da página de configurações e do celular acompanham o idioma da interface do DSH, com chinês, inglês, japonês, coreano, russo, hindi, espanhol, francês, árabe, bengali, português, urdu, indonésio, alemão e turco completos; na primeira inicialização o idioma do sistema é detectado automaticamente e, sem correspondência, os textos do plugin voltam ao chinês.
- **One-click native and web mode switch.** Switch the same session between native views and the web page. Use native mode for tool cards and progress. Use web mode for the full page and extensions.
- **No user data collection.** This app has no tracking, analytics, or telemetry. Sessions, addresses, and access passwords stay on your phone and computer. Remote access only uses the LAN, your own relay, or a direct Tailcat connection that you configure.
- **Manage many machines in one place.** Add as many computers as you need to the address book. Each computer keeps its own lines, access password, and workspace list. Switch computers without scanning again. Sessions, progress, and file entries switch with it.

**Celular**

<table>
<tr>
<td><img src="docs/assets/screenshots/mobile-task-tree.webp" alt="Árvore de tarefas no celular" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-code-diff.webp" alt="Mobile code diff" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-credits-status.webp" alt="Mobile credits and quota" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-mode.webp" alt="Mobile web mode" width="180"></td>
</tr>
<tr>
<td><img src="docs/assets/screenshots/mobile-diff.webp" alt="Estatísticas de diff no celular" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-design.webp" alt="Mobile web design board" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-diff.webp" alt="Mobile web diff" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-workspaces.webp" alt="Gaveta de workspaces no celular" width="180"></td>
</tr>
</table>

**Desktop**

<p align="center">
  <img src="docs/assets/screenshots/desktop-split-screen.webp" alt="Tela dividida entre várias máquinas no desktop" width="100%">
</p>

<p align="center">
  <img src="docs/assets/screenshots/desktop-dashboard.webp" alt="Visão geral das sessões no desktop" width="100%">
  <img src="docs/assets/screenshots/desktop-session.webp" alt="Página de sessão no desktop" width="100%">
</p>

## O que ele faz

Depois de instalar, reinicie o `dsh web`; a página **App remoto do telefone** passa a aparecer nas configurações. QR code, senha, rotas de conexão, porta e notificações são todos configurados nessa página.

- **Proxy local**: faz proxy reverso do `dsh web` para o celular, reescrevendo `Host` e `Origin` para que o celular receba a interface real do computador.
- **Página de configurações App remoto do telefone**: gera o QR code, mostra o endereço e a senha atuais e liga ou desliga as entradas de LAN e de internet.
- **Três rotas de conexão**: no mesmo WiFi, conexão direta pela LAN; fora de casa, relay próprio ou conexão direta por hole punching do Tailcat. É o computador que abre a conexão, sem precisar de IP público nem de encaminhamento de portas.
- **Autenticação e limite de taxa**: a LAN exige senha por padrão e o acesso pela internet sempre exige senha. O PIN público é um código alfanumérico aleatório de 16 caracteres e **não é trocado automaticamente**. O mesmo IP com 5 falhas em 60 segundos fica bloqueado por 60 segundos, o que barra ataques de força bruta.
- **Adaptação para celular**: endpoints do shell nativo para sessões, histórico, seleção de modelo e gaveta de workspaces, além do ajuste de estilo das páginas em telas estreitas.
- **Notificações de tarefas**: cinco tipos de evento — aguardando sua resposta, revisão de plano, aprovação pendente, conclusão e falha —, cada um com seu interruptor, sem pop-up repetido enquanto a página está em primeiro plano.
- **Otimização de transporte**: compressão em streaming de respostas grandes e vários EventSources combinados em um único WebSocket, para que sessões longas não travem.

## Instalação

Instale primeiro o [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) no celular e no desktop (instaladores em [Releases](https://github.com/yekz/dsh-pocket-app/releases/latest)); depois instale este plugin no DSH desktop do computador:

```sh
dsh plugin --profile web add dsh-pocket-plugin -w
npx @deepseek-ai/dsh web   # reinicie para aplicar
```

Atualização:

```sh
dsh plugin --profile web update dsh-pocket-plugin --latest -w
```

O `-w` no fim do comando contorna a restrição do pnpm 9 para a raiz do workspace. Depois de instalar ou atualizar, reinicie obrigatoriamente o `dsh web`: um processo em execução não recarrega o código novo a quente.

## Repositórios relacionados

| Repositório | Responsabilidade |
| --- | --- |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | Shell Tauri de desktop e shell nativo Android: página de sessão, agenda de várias máquinas, tela dividida e notificações |
| dsh-pocket-plugin (este repositório) | Plugin host do DSH: página de configurações App remoto do telefone, proxy local, autenticação, três rotas de conexão, adaptação para celular |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | Servidor de relay próprio, instalado no seu próprio servidor |
| [dsh-connect-credits](https://github.com/yekz/dsh-connect-credits) | Plugin de créditos e de interface: cápsula de créditos na barra lateral e ajustes de estilo |

O snapshot de créditos da coluna direita é agregado no lado Node deste repositório. Quando o dsh-connect-credits fornece a rota de cota das três janelas, o snapshot leva `goQuota`; se não for possível ler ou se faltar algum campo, o campo é omitido, sem mostrar estado vazio nem um 0 falso.

## Problemas?

Ao abrir uma issue, inclua os passos de reprodução, o sistema e a versão do Node e o texto completo do erro. A lista de armadilhas fica no [repositório dsh-pocket-app](https://github.com/yekz/dsh-pocket-app/blob/main/CHANGE_CHECKLIST-PITFALLS.md).

## License

[MITNC-1.0](https://github.com/the-shop/mitnc/blob/main/LICENSE). A adaptação para celular foi portada do `dsh-pocket` (licença MIT); o aviso de copyright fica em `client/mobile/LICENSE.dsh-web-mobile`.
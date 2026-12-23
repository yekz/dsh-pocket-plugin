<h1 align="center"><img src="https://raw.githubusercontent.com/yekz/dsh-pocket-app/main/app/app-icon.svg" alt="Icono de DSH Pocket" width="48" height="48" align="absmiddle"> DSH Pocket</h1>

<p align="center">
  <a href="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml"><img src="https://github.com/yekz/dsh-pocket-plugin/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/v/dsh-pocket-plugin" alt="versión de npm"></a>
  <a href="https://www.npmjs.com/package/dsh-pocket-plugin"><img src="https://img.shields.io/npm/dm/dsh-pocket-plugin" alt="descargas de npm"></a>
  <a href="https://github.com/the-shop/mitnc/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MITNC--1.0-red.svg" alt="License: MITNC-1.0"></a>
  <img src="https://img.shields.io/badge/i18n-15%20languages-blue" alt="i18n">
  <a href="https://dshfind.com/zh/plugins/yekz/dsh-pocket-plugin?ref=badge"><img src="https://dshfind.com/api/badge/yekz/dsh-pocket-plugin" alt="dshfind"></a>
  <a href="https://awesome-dsh-plugin.com/p/yekz/dsh-pocket-plugin/"><img src="https://awesome-dsh-plugin.com/badge.svg" alt="Awesome DSH Plugin"></a>
</p>

<p align="center"><a href="README.md">中文</a> | <a href="README.en.md">English</a> | <a href="README.ja.md">日本語</a> | <a href="README.ko.md">한국어</a> | <a href="README.ru.md">Русский</a> | <a href="README.hi.md">हिन्दी</a> | Español | <a href="README.fr.md">Français</a> | <a href="README.ar.md">العربية</a> | <a href="README.bn.md">বাংলা</a> | <a href="README.pt.md">Português</a> | <a href="README.ur.md">اردو</a> | <a href="README.id.md">Bahasa Indonesia</a> | <a href="README.de.md">Deutsch</a> | <a href="README.tr.md">Türkçe</a></p>

> **App complementaria: [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app), los instaladores están en [Releases](https://github.com/yekz/dsh-pocket-app/releases/latest).**
>
> **Este plugin se instala en el DSH de escritorio de tu ordenador.** Junto con dsh-pocket-app puedes seguir usando el DSH de ese mismo ordenador desde el teléfono cuando estás fuera; de hecho, para el flujo de sesión y la consulta del progreso la experiencia móvil es incluso mejor que la de escritorio (si también te gusta este estilo de flujo de sesión en tiempo real, detallado y claro). Escanea el código QR una vez y las sesiones del ordenador se ven en el teléfono en tiempo real y se pueden operar directamente.

<p align="center">
  <img src="docs/assets/hero.png" alt="DSH Pocket: mobile session flow and Agent progress" width="100%">
</p>

## Funciones destacadas

- **Android**: renderiza de forma nativa toda la salida en streaming de las sesiones de DSH; la mayoría de las llamadas a herramientas tienen su propia tarjeta nativa en lugar de una vista web envuelta. Las tareas de flujo de trabajo, los subagentes y el progreso de los objetivos se visualizan, así que el estado de ejecución se ve de un vistazo.
- **macOS / Windows**: gestiona varios ordenadores en un solo cliente. Permite dividir la vista en paralelo con un clic, o dividir la ventana automáticamente de forma adaptativa para mostrar a la vez todas las sesiones en curso.
- **Multiidioma**: los textos de la página de ajustes y del móvil siguen el idioma de la interfaz de DSH y están disponibles por completo en 中文, English, 日本語, 한국어, Русский, हिन्दी, Español, Français, العربية, বাংলা, Português, اردو, Bahasa Indonesia, Deutsch y Türkçe; en el primer arranque se ajustan automáticamente al idioma del sistema y, si no coincide ninguno, los textos del plugin vuelven al chino.
- **One-click native and web mode switch.** Switch the same session between native views and the web page. Use native mode for tool cards and progress. Use web mode for the full page and extensions.
- **No user data collection.** This app has no tracking, analytics, or telemetry. Sessions, addresses, and access passwords stay on your phone and computer. Remote access only uses the LAN, your own relay, or a direct Tailcat connection that you configure.
- **Manage many machines in one place.** Add as many computers as you need to the address book. Each computer keeps its own lines, access password, and workspace list. Switch computers without scanning again. Sessions, progress, and file entries switch with it.

**Móvil**

<table>
<tr>
<td><img src="docs/assets/screenshots/mobile-task-tree.webp" alt="Árbol de tareas en el móvil" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-code-diff.webp" alt="Mobile code diff" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-credits-status.webp" alt="Mobile credits and quota" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-mode.webp" alt="Mobile web mode" width="180"></td>
</tr>
<tr>
<td><img src="docs/assets/screenshots/mobile-diff.webp" alt="Estadísticas de diferencias en el móvil" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-design.webp" alt="Mobile web design board" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-web-diff.webp" alt="Mobile web diff" width="180"></td>
<td><img src="docs/assets/screenshots/mobile-workspaces.webp" alt="Panel de espacios de trabajo en el móvil" width="180"></td>
</tr>
</table>

**Escritorio**

<p align="center">
  <img src="docs/assets/screenshots/desktop-split-screen.webp" alt="Vista dividida de varios equipos en el escritorio" width="100%">
</p>

<p align="center">
  <img src="docs/assets/screenshots/desktop-dashboard.webp" alt="Vista general de sesiones en el escritorio" width="100%">
  <img src="docs/assets/screenshots/desktop-session.webp" alt="Página de sesión en el escritorio" width="100%">
</p>

## Qué hace

Tras instalarlo y reiniciar `dsh web`, en los ajustes aparece una página «App remota del teléfono». Los códigos QR, la contraseña, las rutas de conexión, los puertos y las notificaciones se configuran en esa página.

- **Proxy local**: hace de proxy inverso de `dsh web` hacia el teléfono y reescribe `Host` y `Origin` para que el teléfono reciba la interfaz real del ordenador.
- **Página de ajustes «App remota del teléfono»**: genera el código QR, muestra la dirección y la contraseña actuales y activa o desactiva la entrada por LAN y por internet.
- **Tres rutas de conexión**: conexión directa por LAN en la misma WiFi; cuando estás fuera, relé autoalojado o conexión directa mediante hole punching de Tailcat. El ordenador abre la conexión saliente, así que no hace falta IP pública ni redirección de puertos.
- **Autenticación y límite de tasa**: la LAN pide contraseña por defecto y el acceso público la pide siempre; el PIN público es un código alfanumérico aleatorio de 16 caracteres y **no se renueva automáticamente**. Cinco fallos en 60 segundos desde una misma IP bloquean esa IP durante 60 segundos, lo que frena los ataques de fuerza bruta.
- **Adaptación al móvil**: endpoints del shell nativo para sesiones, historial, selector de modelo y panel de espacios de trabajo, además del ajuste de estilos de la página en pantallas estrechas.
- **Notificaciones de tareas**: cinco tipos de evento (espera de respuesta, revisión del plan, aprobación pendiente, completado y fallo), cada uno con su interruptor; no se repite el aviso cuando la página está en primer plano.
- **Optimización del transporte**: compresión en streaming de las respuestas grandes y fusión de varios EventSource en un solo WebSocket, para que las sesiones largas no se atranquen.

## Instalación

Instala primero [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) en el teléfono y en el escritorio (los instaladores están en [Releases](https://github.com/yekz/dsh-pocket-app/releases/latest)); después instala este plugin en el DSH de escritorio del ordenador:

```sh
dsh plugin --profile web add dsh-pocket-plugin -w
npx @deepseek-ai/dsh web   # reinicia para que surta efecto
```

Actualización:

```sh
dsh plugin --profile web update dsh-pocket-plugin --latest -w
```

El `-w` del final del comando evita la restricción de pnpm 9 sobre la raíz del workspace. Después de instalar o actualizar hay que reiniciar `dsh web`; un proceso en ejecución no recarga el código nuevo en caliente.

## Repositorios relacionados

| Repositorio | Función |
| --- | --- |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | Shell Tauri de escritorio y shell nativo de Android: página de sesión, libreta de direcciones de varios ordenadores, vista dividida y notificaciones |
| dsh-pocket-plugin (este repositorio) | Plugin de host de DSH: página de ajustes «App remota del teléfono», proxy local, autenticación, tres rutas de conexión y adaptación al móvil |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | Servidor de relé autoalojado, desplegado en tu propio servidor |
| [dsh-connect-credits](https://github.com/yekz/dsh-connect-credits) | Plugin de créditos e interfaz: cápsula de créditos en la barra lateral y ajuste de estilos |

La instantánea de créditos de la columna derecha la agrega este repositorio en el lado de Node. Cuando dsh-connect-credits ofrece la ruta de cuota de tres ventanas, la instantánea incluye `goQuota`; si no se puede leer o faltan campos, el campo se omite y no se muestra un estado vacío ni un 0 falso.

## Problemas

Al abrir un issue, incluye los pasos de reproducción, la versión del sistema y de Node, y el texto completo del error. La lista de escollos está en el [repositorio dsh-pocket-app](https://github.com/yekz/dsh-pocket-app/blob/main/CHANGE_CHECKLIST-PITFALLS.md).

## License

[MITNC-1.0](https://github.com/the-shop/mitnc/blob/main/LICENSE). La adaptación al móvil se portó desde `dsh-pocket` (licencia MIT); el aviso de copyright se conserva en `client/mobile/LICENSE.dsh-web-mobile`.
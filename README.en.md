<div align="center">

[![Pruebas](https://github.com/Matthew-Garay/Portfolio-Matthew-Garay/actions/workflows/pruebas.yml/badge.svg)](https://github.com/Matthew-Garay/Portfolio-Matthew-Garay/actions/workflows/pruebas.yml)

<img src="favicon.svg" alt="Matthew Garay OS logo" width="88" height="88">

# Matthew Garay · Portfolio

**A personal portfolio that works like a Linux desktop: windows, dock, Activities, a GitHub browser, files, games and a terminal.**

Plain HTML, CSS and JavaScript &nbsp;·&nbsp; No frameworks, no build step &nbsp;·&nbsp; Six languages

[English](README.en.md) · [Español](README.es.md) · [Português](README.pt.md) · [Français](README.fr.md) · [中文](README.zh.md) · [हिन्दी](README.hi.md)

<br>

<table>
  <tr>
    <td colspan="2" align="center"><a href="https://matthewgaray.dev"><img src="assets/screenshots/desktop.webp" alt="The desktop with the about window, the software center and the dock" width="780"></a><br><sub><b>Desktop</b> · the live site at matthewgaray.dev</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/browser.webp" alt="The GitHub browser showing the profile and repositories" width="380"><br><sub><b>GitHub browser</b> · live profile, repositories and READMEs</sub></td>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/terminal.webp" alt="The terminal with the help list" width="380"><br><sub><b>Terminal</b> · commands, Tab autocomplete and history</sub></td>
  </tr>
</table>

</div>

## How to open it

1. **Visit the site:** [matthewgaray.dev](https://matthewgaray.dev). The boot screen plays once per browser session, then the desktop opens.
2. **Or run a local copy:** clone the repository, or download it with **Code → Download ZIP**, and open a terminal in the folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`. The site needs an HTTP server because some features load JSON and files; opening `index.html` directly may block them.

> [!IMPORTANT]
> The contact form sends nothing without your setup. By default it opens the visitor's email app with the message ready. You can enable direct delivery to your inbox in two steps (see below).

## Features

| Area | What it does |
|---|---|
| **Six languages** | Spanish, English, Portuguese, French, Simplified Chinese and Hindi. Pick one in the top bar or in *Settings*. The choice is saved in the browser and `<html lang>` is updated. |
| **Desktop** | Windows you can drag, resize, minimize, maximize, close and snap to half of the screen (`Ctrl+Alt+Shift+←/→`). Dock, wallpapers, context menu and notifications. |
| **Activities and launcher** | `Ctrl+Esc` or `Ctrl+K` opens Activities, a search launcher for apps and files. |
| **Contact** | A contact window with email, LinkedIn and GitHub links and a vCard download. Writing a message opens a separate **Send message** app (its own window and dock icon): a three-step form with what you need (job offer, freelance project, IT support, collaboration), your name and how to reply (email, LinkedIn or WhatsApp), then the message with a suggested template. Mailto fallback and a copy-email button. |
| **GitHub browser** | An address bar with back, forward, reload and home, plus tabs. Shows the profile, a repository list with instant search and a language filter, and each repository's README and file list. Only public data. |
| **Monitor** | Real browser performance (FPS, memory, connection, latency, battery) and real GitHub figures (public repos, stars, followers). |
| **Files** | Explorer with paths for About, Projects, Skills and Contact. Text previews for documents; PDFs show a notice. Context menu and keyboard shortcuts. |
| **Terminal** | `help`, `lang es\|en\|pt\|fr\|zh\|hi`, `github`, `repos`, `gh …`, `contact`, `cv`, `whoami`, `neofetch`, `clear` and more. Tab completes commands and file names; arrows recall history. |
| **Settings** | Theme (light, dark, classic Ubuntu), wallpaper, accent color, language. |
| **Games** | Tetris, 2048, Pong, Snake, Minesweeper, with saved best scores. |

## Enable direct contact delivery (optional)

1. Create a free **public access key** at [web3forms.com](https://web3forms.com) with your email address.
2. Paste it between the quotes of `const WEB3FORMS_KEY = '';` at the top of `js/contacto.js`. The key is public by design; it is not a password.

Without a key, the form uses `mailto:` and nothing is sent by the site.

## Run the tests

The tests use Node's built-in runner and have no dependencies:

```bash
node --test
```

They cover the terminal's autocomplete, the Tetris rules, the 2048 moves and the game-over check.

## Customize it

| What | Where |
|---|---|
| All interface text (six languages) | `js/i18n.js`: one row per key, in the order es, en, pt, fr, zh, hi |
| Projects | `PROYECTOS` in `js/archivos.js` |
| Contact form messages and templates | `form.*` keys in `js/i18n.js`; the form logic is in `js/contacto.js` |
| Contact details | The links in the `#contacto` template in `index.html`; the message form lives in the `#formulario` template |
| Apps | Each `<template>` in `index.html` is an app: `data-title`, `data-icon`, `data-app` |
| Colors and themes | `css/tema.css` |
| CV | Put the PDF at `assets/cv.pdf`. Without the file, the viewer shows a "CV in preparation" message. |

## Project structure

```
index.html            desktop, top bar, dock, Activities and app templates
css/tema.css          theme tokens: light, dark and classic Ubuntu; fonts for CJK and Devanagari
css/escritorio.css    desktop, top bar, dock, windows, Activities, notices, boot screen and mobile
css/apps.css          app content: browser tabs, monitor, explorer, forms and settings
js/util.js            pure logic (terminal autocomplete, Tetris, 2048), tested in test/
js/i18n.js            dictionary for six languages, language selector and language switch
js/escritorio.js      windows, dock, snapping, Activities, shortcuts and wallpapers
js/archivos.js        projects, virtual file system, CV viewer
js/gestion.js         user files: saving, trash, restore and the text editor
js/explorador.js      Files app: toolbar, previews, right-click menu and shortcuts
js/barra.js           status menu, calendar, desktop context menu and shutdown
js/navegador.js       GitHub browser with tabs, reload and README/file views
js/github.js          GitHub data with a 5-minute cache
js/apps.js            software center, terminal, minesweeper, canvas and settings
js/programas.js       calculator, notes, snake and monitor
js/juegos.js          Tetris, 2048 and Pong
js/contacto.js        contact window (links, vCard) and the three-step message form; mailto: or Web3Forms
js/boot.js            boot screen (once per browser session)
test/                 Node tests
assets/               screenshots, cover image and the (optional) CV
favicon.svg           tab icon
```

## Notes and limitations

- **GitHub API:** the browser, monitor and terminal use the unauthenticated GitHub API, which allows about 60 requests per hour per visitor. Responses are cached for 5 minutes in the browser; *Reload* and *Update* fetch fresh data. When the limit is reached the last saved data is shown, with a link to the GitHub profile.
- **Public data only:** the browser shows public profile data and public repositories. Private repositories are never shown.
- **Language coverage:** the interface, apps, terminal output, project texts and the CV summary are translated. Repository descriptions come from GitHub in their original language. Folder names used by terminal paths keep their internal names and are displayed translated.
- **Chinese and Hindi fonts:** Ubuntu does not include CJK or Devanagari glyphs; the page uses the system fallback fonts for them.
- **Saved data:** files, notes, scores, the language and the settings are kept in this browser's local storage. Clearing the site data removes them.
- **Availability values:** the values of the `hire` command are examples and should be checked before publishing.
- **Code comments** are in Spanish.

## Contact

<div align="center">

<a href="https://matthewgaray.dev" title="Live site"><img src="assets/contact/web.svg" alt="Live site" width="52" height="52"></a>&nbsp;&nbsp;&nbsp;&nbsp;<a href="https://github.com/Matthew-Garay" title="GitHub"><img src="assets/contact/github.svg" alt="GitHub" width="52" height="52"></a>&nbsp;&nbsp;&nbsp;&nbsp;<a href="https://www.linkedin.com/in/matthewgarayperez/" title="LinkedIn"><img src="assets/contact/linkedin.svg" alt="LinkedIn" width="52" height="52"></a>&nbsp;&nbsp;&nbsp;&nbsp;<a href="mailto:1911.garay.perez@gmail.com" title="Gmail"><img src="assets/contact/gmail.svg" alt="Gmail" width="52" height="52"></a>

</div>

<br>

---

<div align="center">

<sub><b>Matthew Garay · Portfolio</b> &nbsp;·&nbsp; <a href="LICENSE">MIT License</a></sub>

</div>

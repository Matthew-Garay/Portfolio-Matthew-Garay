<div align="center">

<img src="favicon.svg" alt="Matthew OS logo" width="88" height="88">

# Matthew Garay · Portfolio

**A personal portfolio that works like a desktop, with windows, a dock, Activities, games and files.**

Plain HTML, CSS and JavaScript &nbsp;·&nbsp; No frameworks, no build step &nbsp;·&nbsp; Four languages

**English** &nbsp;·&nbsp; [Español](README.es.md) &nbsp;·&nbsp; [Português](README.pt.md) &nbsp;·&nbsp; [Français](README.fr.md)

<br>

<table>
  <tr>
    <td colspan="2" align="center"><a href="https://matthewgaray.dev"><img src="assets/screenshots/desktop.webp" alt="The desktop with the about window, the software center and the dock" width="780"></a><br><sub><b>Desktop</b> · the live site at matthewgaray.dev</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/games.webp" alt="Tetris, 2048 and Pong windows open on the desktop" width="380"><br><sub><b>Games</b> · Tetris, 2048 and Pong, with saved best scores</sub></td>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/files.webp" alt="The file explorer showing the Documents folder with its toolbar" width="380"><br><sub><b>Files</b> · create, rename, trash and restore</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/terminal.webp" alt="The terminal running neofetch" width="380"><br><sub><b>Terminal</b> · neofetch, gh, cat, mkdir and more</sub></td>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/contact.webp" alt="The contact window with the message form" width="380"><br><sub><b>Contact</b> · a form with no server of my own</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/browser.webp" alt="The browser app showing GitHub repositories" width="380"><br><sub><b>Browser</b> · GitHub profile and repositories</sub></td>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/resized-windows.webp" alt="Four windows tiled in a 2 by 2 grid" width="380"><br><sub><b>Window layout</b> · windows rearrange when the screen shrinks</sub></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><img src="assets/screenshots/mobile.webp" alt="One window on a phone-sized screen" width="200"><br><sub><b>Mobile</b> · one window at a time below 760 px</sub></td>
  </tr>
</table>

</div>

<br>

## How to open it

<table>
  <tr>
    <td width="33%" valign="top"><a href="#option-1--open-the-site-recommended"><b>1 · Open the site</b></a><br><sub>For most people. Nothing to install.</sub></td>
    <td width="33%" valign="top"><a href="#option-2--run-a-local-copy"><b>2 · Local copy</b></a><br><sub>Read the code, change it and run it on your computer.</sub></td>
    <td width="33%" valign="top"><a href="#option-3--publish-your-own-copy"><b>3 · Your own copy</b></a><br><sub>Publish a copy with your own details on Cloudflare Pages or GitHub Pages.</sub></td>
  </tr>
</table>

> [!IMPORTANT]
> The contact form only works after FormSubmit has been activated for the destination email. See [Notes and limitations](#notes-and-limitations).

### Option 1 · Open the site (recommended)

Go to **[matthewgaray.dev](https://matthewgaray.dev)**. The boot screen plays once per browser session, then the desktop opens. Press `Ctrl+Esc` (or the Super key alone) to open Activities.

### Option 2 · Run a local copy

**1.** Clone the repository, or download it with **Code → Download ZIP** and extract it:

```bash
git clone https://github.com/Matthew-Garay/Portfolio-Matthew-Garay.git
cd Portfolio-Matthew-Garay
```

**2.** Serve the folder with any static server. Python is enough:

```bash
python -m http.server 8000
```

**3.** Open <http://localhost:8000>.

A server is needed because the page loads its scripts and the CV with relative links. Opening `index.html` directly from the file system works for most apps, but not for the CV viewer.

### Option 3 · Publish your own copy

The site is static, so any static host works.

**Cloudflare Pages**

1. Fork the repository, then create a Pages project from it.
2. Leave the build command empty and set the output directory to `/`.
3. Replace the contact details and the form address (see [Customize it](#customize-it)).

**GitHub Pages**

1. Fork the repository.
2. In **Settings → Pages**, deploy from the `main` branch, folder `/ (root)`.

## What is inside

| Area | What you can do |
|---|---|
| **Desktop** | Drag, minimize, maximize and close windows. The dock keeps pinned and open apps. Below 760 px one window is shown at a time. |
| **Window layout** | When the browser window shrinks, open windows are tiled in a grid so none is left outside the screen. |
| **Activities** | Search apps and projects with `Ctrl+Esc`. Arrow keys move and Enter opens. |
| **Software center** | Each project has its problem, its solution, its result, its tech stack and its links. Live demos appear only when they are confirmed. |
| **Contact form** | Sends the message to my inbox through [FormSubmit](https://formsubmit.co). It shows sending, success and error states, and offers a retry and a `mailto:` fallback. |
| **Browser** | GitHub profile, repositories and READMEs, read from the public GitHub API, with filters by language and name. |
| **Terminal** | Real commands on the same virtual file system as the Files app (see the table below). Tab completes and the arrow keys recall history. |
| **Games** | Tetris, 2048 and Pong against the CPU. Best scores are saved in the browser. Snake and Minesweeper are in `Programs/Games`. |
| **Files** | Create, rename, move to the trash, restore and permanently delete files and folders in `Documents`. A right-click menu, a toolbar and the `Delete` and `F2` keys. |
| **Text editor** | Text files open in a built-in editor that saves while you type (`Ctrl+S` also saves). |
| **Small apps** | Calculator, notes, snake, minesweeper, a paint canvas, a performance monitor, settings (theme, accent color and wallpaper). |
| **Status menu** | Wi-Fi, sound, theme and power off. Click the clock for settings and the career path. |
| **Shortcuts** | The full list is in `atajos.txt` on the desktop, with a "Reset desktop" button. |

### Terminal commands

| Command | What it does |
|---|---|
| `help` | Lists every command |
| `ls`, `cd`, `pwd`, `cat` | Browse the file system, and read documents and the CV summary (`cat cv.txt`) |
| `mkdir`, `touch`, `rm` | Create a folder or text file in `Documents`, or move an item to the trash |
| `open` (or `abrir`) | Open a program, a document or a project |
| `projects` (or `proyectos`) | List the projects |
| `gh repos`, `gh projects`, `gh info <repo>`, `gh open <repo>` | Public GitHub repositories and the software center |
| `commits`, `logros` | Today's public commits and achievements calculated from public activity |
| `neofetch`, `whoami`, `sysinfo`, `uptime`, `date` | Profile, device data and session time |
| `contact` (or `contacto`), `hire`, `cv` | Contact details, availability and the CV download |
| `ping [domain]`, `web <url>` | Check that a site responds, or open an address in the browser |
| `lang <es\|en\|pt\|fr>` | Change the language of the whole interface |
| `clear` (or `cls`) | Clear the screen |

## Languages

The interface is available in four languages. Use the selector at the top right, or type `lang en` in the terminal.

| Code | Language |
|---|---|
| `ES` | Español (default) |
| `EN` | English |
| `PT` | Português |
| `FR` | Français |

On the first visit the language comes from the browser (`navigator.languages`). After that, the choice is stored in `localStorage` under the key `portfolio_lang`, and the page's `<html lang>`, title and meta description are updated to match. Proper names (Matthew Garay, TESCo, WeftScan, SIDE-B, MG-Toolkit, GitHub, Cloudflare) are never translated.

## Run the tests

The tests use Node's built-in test runner, with no dependencies:

```bash
node --test test/
```

They cover the terminal's autocomplete, the Tetris rules (rotation and line clearing), the 2048 moves and the game-over check.

## Customize it

| What | Where |
|---|---|
| All interface text | `js/i18n.js`: one row per string, in the order es, en, pt, fr |
| Projects (cards, terminal, calendar) | `PROYECTOS` in `js/archivos.js` |
| Project texts (problem, solution, result) | Keys `caso.<id>.problema`, `caso.<id>.solucion` and `caso.<id>.resultado` in `js/i18n.js` |
| Career path in the calendar | `TRAYECTORIA` in `js/barra.js` (projects are added automatically) |
| Availability (`hire` command) | Keys `hire.*` in `js/i18n.js` |
| Contact details | The links in the `#contacto` template in `index.html` |
| Form recipient | The `action` of the form in `index.html` (`formsubmit.co/ajax/<email>`) |
| Apps | Each `<template>` in `index.html` is an app: `data-title`, `data-icon`, `data-app` |
| Icons | `js/iconos.js` |
| Colors, themes and wallpapers | `css/tema.css` |
| CV | Put the PDF at `assets/cv.pdf`. The viewer shows it and downloads it as `Matthew-Garay-CV.pdf`. Without the file it shows a "CV in preparation" message. |

## Project structure

```
index.html            desktop, top bar, dock, Activities view and app templates
css/tema.css          theme tokens: light and dark colors, accents, typography
css/escritorio.css    desktop, top bar, dock, windows, Activities, notices, boot screen and mobile
css/apps.css          app content: project cards, browser, games, explorer, editor and contact form
js/util.js            pure logic (terminal autocomplete, Tetris, 2048), tested in test/
js/i18n.js            translation dictionary, language selector and language switch
js/escritorio.js      windows, dock, Activities, wallpapers, shortcuts and window layout
js/archivos.js        projects, virtual file system, CV viewer
js/gestion.js         user files: saving, trash, restore and the text editor
js/explorador.js      Files app: toolbar, right-click menu and shortcuts
js/barra.js           status menu, calendar, desktop context menu and shutdown
js/navegador.js       GitHub browser
js/github.js          GitHub data with a 30-minute cache
js/apps.js            software center, terminal, minesweeper, canvas and settings
js/programas.js       calculator, notes, snake and monitor
js/juegos.js          Tetris, 2048 and Pong
js/contacto.js        contact form (FormSubmit) with states and fallback
js/boot.js            boot screen (once per browser session)
test/                 Node tests
assets/               project screenshots, the README screenshots, cover image and the (optional) CV
favicon.svg           tab icon
```

## Notes and limitations

- **Contact form activation**: FormSubmit sends one confirmation email to the destination address the first time the form is used. Messages are delivered only after that link has been confirmed once. Later messages do not need a new confirmation.
- **GitHub API**: the browser, the activity panel and the terminal use the unauthenticated GitHub API, which allows about 60 requests per hour per visitor. Cached data is used when the limit is reached.
- **Language coverage**: all the interface, the apps, the terminal output, the project texts and the CV summary are translated. Still in Spanish or by design: the repository descriptions that come from GitHub, the fallback text for browsers without JavaScript, the names of the internal folders used by terminal paths (`Documentos`, `Proyectos`, `Programas`, `Papelera`, which the interface shows translated), and the code comments.
- **Code comments**: comments in the JavaScript files are in Spanish.
- **CV file**: `assets/cv.pdf` is not in the repository yet, so the CV viewer and `cv` command show the "in preparation" message.
- **Fonts**: Ubuntu and Ubuntu Mono load from Google Fonts; without a connection the system fonts are used.
- **Saved files**: files and folders you create, scores and notes are kept in this browser's local storage (`mos-archivos`, `mos-tetris`, `mos-2048`, `mos-pong`, `mos-notas`). Clearing the site data removes them. The system files (`sobre-mi.md`, `cv.pdf`, `contacto.vcf`, `habilidades.tree`) cannot be changed.
- **Availability values**: the values of the `hire` command are examples and should be checked before publishing.

## License

Released under the [MIT License](LICENSE).

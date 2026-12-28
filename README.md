<p align="center">
  <img src="favicon.svg" width="96" alt="Matthew OS logo">
</p>

<h1 align="center">Matthew Garay · Portfolio</h1>

<p align="center">
  A personal portfolio that works like a desktop: windows, a dock, an Activities view and apps.<br>
  Plain HTML, CSS and JavaScript. No frameworks, no build step.
</p>

<p align="center">
  <b>English</b> · <a href="README.es.md">Español</a>
</p>

---

## Screenshots

| Desktop | Browser (GitHub explorer) |
|---|---|
| ![Desktop with the about window and the software center](assets/screenshots/desktop.png) | ![Browser app with bookmarks and public repositories](assets/screenshots/browser.png) |
| **Terminal** | **Contact form** |
| ![Terminal running neofetch](assets/screenshots/terminal.png) | ![Contact window with the message form](assets/screenshots/contact.png) |
| **Windows rearranged on a small screen** | **Mobile (390 px)** |
| ![Four windows tiled in a 2 by 2 grid](assets/screenshots/resized-windows.png) | ![Single window on a phone-sized screen](assets/screenshots/mobile.png) |

## What is inside

- **Desktop**: draggable windows with minimize, maximize and close. The dock shows pinned and open apps. On screens narrower than 760 px, one window is shown at a time.
- **Window layout**: when the browser window shrinks, open windows are tiled in a grid so none is left outside the screen or stacked on top of another.
- **Activities**: search apps and projects (`Ctrl+Esc`, or press the Super key alone).
- **Software center**: each project is a card with the problem it solves, its tech stack, a link to its code and, when confirmed, a live demo.
- **Contact form**: sends the message to my inbox through [FormSubmit](https://formsubmit.co), with no server of my own. It shows sending, success and error states, and offers a retry and a `mailto:` fallback.
- **Languages**: Spanish, English, Portuguese and French. Switch from the top bar; the choice is saved in the browser.
- **Browser**: my GitHub profile, repositories and READMEs, read from the public GitHub API, with filters by language and name.
- **Terminal**: `help`, `ls`, `cd`, `cat`, `gh repos`, `gh projects`, `gh info`, `gh open`, `ping`, `neofetch`, `hire`, `contact --form`, `lang <es|en|pt|fr>`, and more. Tab autocompletes and the arrow keys recall history.
- **Calendar and career path**: click the clock in the top bar.
- **Small apps**: calculator, notes, snake, minesweeper, a paint canvas, a system monitor and settings (theme, accent color and wallpaper).
- **Keyboard shortcuts**: the full list is in `atajos.txt` on the desktop, which also has a "Reset desktop" button.

## Languages

The interface is available in four languages. Use the selector at the top right, or type `lang en` in the terminal.

| Code | Language |
|---|---|
| `ES` | Español (default) |
| `EN` | English |
| `PT` | Português |
| `FR` | Français |

On the first visit the language comes from the browser (`navigator.languages`). After that, the choice is stored in `localStorage` under the key `portfolio_lang`, and the page's `<html lang>`, title and meta description are updated to match. Proper names (Matthew Garay, TESCo, WeftScan, SIDE-B, MG-Toolkit, GitHub, Cloudflare) are never translated.

## Run it locally

The site is static. Serve the folder with any static server; the simplest option is Python:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Run the tests

The tests use Node's built-in test runner, with no dependencies:

```bash
node --test test/
```

## Customize it

| What | Where |
|---|---|
| Translations (all UI text) | `js/i18n.js`: one row per string, in the order es, en, pt, fr |
| Projects (cards, terminal, calendar) | `PROYECTOS` in `js/archivos.js` |
| Career path in the calendar | `TRAYECTORIA` in `js/barra.js` (projects are added automatically) |
| Availability (`hire` command) | `DISPONIBILIDAD` in `js/apps.js` |
| Contact details | The links in the `#contacto` template in `index.html` |
| Form recipient | The `action` of the form in `index.html` (`formsubmit.co/ajax/<email>`) |
| Apps | Each `<template>` in `index.html` is an app: `data-title`, `data-icon`, `data-app` |
| Icons | `js/iconos.js` |
| Colors, themes and wallpapers | `css/tema.css` |
| CV | Put the PDF at `assets/cv.pdf`. The viewer shows it and downloads it as `Matthew-Garay-CV.pdf`. Without the file it shows a "CV in preparation" message. |

## Project structure

```
index.html          desktop, top bar, dock, Activities view and app templates
css/tema.css        theme tokens: light and dark colors, accents, typography
css/escritorio.css  desktop, top bar, dock, windows, Activities, notices, boot screen and mobile
css/apps.css        app content (project cards, browser, contact form)
js/util.js          pure helpers (terminal autocomplete), tested in test/
js/i18n.js          translation dictionary, language selector and language switch
js/escritorio.js    windows, dock, Activities, wallpapers, shortcuts and window layout
js/archivos.js      projects, virtual file system, file explorer and CV viewer
js/barra.js         status menu, calendar, desktop context menu and shutdown
js/navegador.js     GitHub browser
js/github.js        GitHub data with a 30-minute cache
js/apps.js          software center, terminal, minesweeper, canvas and settings
js/programas.js     calculator, notes, snake and monitor
js/contacto.js      contact form (FormSubmit) with states and fallback
js/boot.js          boot screen (once per browser session)
test/               node tests
assets/             project screenshots, cover image and the (optional) CV
favicon.svg         tab icon
```

## Notes and limitations

- **Contact form activation**: FormSubmit sends a confirmation email the first time the form is used. Messages are not delivered until that link is confirmed once.
- **GitHub API**: the browser and the status bar use the unauthenticated GitHub API, which allows about 60 requests per hour per visitor. Cached data is used when the limit is reached.
- **Language coverage**: the interface, software center, browser, calendar, menus and app labels are translated. Some content is still in Spanish: the detailed project texts (problem, solution, result), the output of most terminal commands, the CV text and the monitor app.
- **Code comments**: comments in the JavaScript files are in Spanish.
- **Example data**: the availability values in `DISPONIBILIDAD` are placeholders and should be checked before publishing.
- **Fonts**: Ubuntu and Ubuntu Mono load from Google Fonts; without a connection the system fonts are used.

## License

Released under the [MIT License](LICENSE).

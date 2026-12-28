<div align="center">

<img src="favicon.svg" alt="Logo de Matthew OS" width="88" height="88">

# Matthew Garay · Portafolio

**Un portafolio personal que funciona como un escritorio: ventanas, dock, Actividades, juegos y archivos.**

HTML, CSS y JavaScript puros &nbsp;·&nbsp; Sin frameworks ni paso de compilación &nbsp;·&nbsp; Cuatro idiomas

[English](README.md) &nbsp;·&nbsp; **Español** &nbsp;·&nbsp; [Português](README.pt.md) &nbsp;·&nbsp; [Français](README.fr.md)

<br>

<table>
  <tr>
    <td colspan="2" align="center"><a href="https://matthewgaray.dev"><img src="assets/screenshots/desktop.webp" alt="El escritorio con la ventana sobre-mi.md, el centro de software y el dock" width="780"></a><br><sub><b>Escritorio</b> · el sitio en vivo en matthewgaray.dev</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/games.webp" alt="Ventanas de Tetris, 2048 y Pong sobre el escritorio" width="380"><br><sub><b>Juegos</b> · Tetris, 2048 y Pong, con mejores puntuaciones guardadas</sub></td>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/files.webp" alt="El explorador de archivos mostrando la carpeta Documentos con su barra de acciones" width="380"><br><sub><b>Archivos</b> · crear, renombrar, papelera y restaurar</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/terminal.webp" alt="La terminal ejecutando neofetch" width="380"><br><sub><b>Terminal</b> · neofetch, gh, cat, mkdir y más</sub></td>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/contact.webp" alt="La ventana de contacto con el formulario" width="380"><br><sub><b>Contacto</b> · un formulario sin servidor propio</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/browser.webp" alt="La app navegador con repositorios de GitHub" width="380"><br><sub><b>Navegador</b> · perfil y repositorios de GitHub</sub></td>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/resized-windows.webp" alt="Cuatro ventanas en cuadrícula de 2 por 2" width="380"><br><sub><b>Disposición de ventanas</b> · se reacomodan al reducir la pantalla</sub></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><img src="assets/screenshots/mobile.webp" alt="Una sola ventana en una pantalla de teléfono" width="200"><br><sub><b>Móvil</b> · una ventana a la vez por debajo de 760 px</sub></td>
  </tr>
</table>

</div>

<br>

## Cómo abrirlo

<table>
  <tr>
    <td width="33%" valign="top"><a href="#opción-1--abrir-el-sitio-recomendado"><b>1 · Abrir el sitio</b></a><br><sub>Para la mayoría. No hay nada que instalar.</sub></td>
    <td width="33%" valign="top"><a href="#opción-2--copia-local"><b>2 · Copia local</b></a><br><sub>Lee el código, cámbialo y ejecútalo en tu equipo.</sub></td>
    <td width="33%" valign="top"><a href="#opción-3--publica-tu-propia-copia"><b>3 · Tu propia copia</b></a><br><sub>Publica una copia con tus datos en Cloudflare Pages o GitHub Pages.</sub></td>
  </tr>
</table>

> [!IMPORTANT]
> El formulario de contacto solo funciona después de activar FormSubmit para el correo de destino. Consulta [Notas y limitaciones](#notas-y-limitaciones).

### Opción 1 · Abrir el sitio (recomendado)

Entra a **[matthewgaray.dev](https://matthewgaray.dev)**. La pantalla de arranque se muestra una vez por sesión del navegador y luego se abre el escritorio. Pulsa `Ctrl+Esc` (o solo la tecla Super) para abrir Actividades.

### Opción 2 · Copia local

**1.** Clona el repositorio, o descárgalo con **Code → Download ZIP** y extráelo:

```bash
git clone https://github.com/Matthew-Garay/Portfolio-Matthew-Garay.git
cd Portfolio-Matthew-Garay
```

**2.** Sirve la carpeta con cualquier servidor estático. Con Python basta:

```bash
python -m http.server 8000
```

**3.** Abre <http://localhost:8000>.

Hace falta un servidor porque la página carga sus scripts y el CV con rutas relativas. Abrir `index.html` directamente desde el explorador de archivos funciona para casi todas las apps, pero no para el visor del CV.

### Opción 3 · Publica tu propia copia

El sitio es estático, así que sirve cualquier hosting estático.

**Cloudflare Pages**

1. Haz un fork del repositorio y crea un proyecto de Pages a partir de él.
2. Deja vacío el comando de compilación y pon `/` como directorio de salida.
3. Cambia tus datos de contacto y la dirección del formulario (ver [Personalízalo](#personalízalo)).

**GitHub Pages**

1. Haz un fork del repositorio.
2. En **Settings → Pages**, publica desde la rama `main`, carpeta `/ (root)`.

## Qué incluye

| Área | Qué puedes hacer |
|---|---|
| **Escritorio** | Arrastrar, minimizar, maximizar y cerrar ventanas. El dock guarda las apps fijadas y las abiertas. Por debajo de 760 px se muestra una ventana a la vez. |
| **Disposición de ventanas** | Al reducir la ventana del navegador, las ventanas abiertas se acomodan en cuadrícula para que ninguna quede fuera de la pantalla. |
| **Actividades** | Busca apps y proyectos con `Ctrl+Esc`. Las flechas se mueven y Enter abre. |
| **Centro de software** | Cada proyecto tiene su problema, su solución, su resultado, su stack y sus enlaces. Las demos en vivo solo aparecen cuando están confirmadas. |
| **Formulario de contacto** | Envía el mensaje a mi correo a través de [FormSubmit](https://formsubmit.co). Muestra los estados de envío, éxito y error, y ofrece reintentar y un respaldo con `mailto:`. |
| **Navegador** | Perfil de GitHub, repositorios y READMEs, leídos de la API pública de GitHub, con filtros por lenguaje y nombre. |
| **Terminal** | Comandos reales sobre el mismo sistema de archivos que la app Archivos (ver la tabla de abajo). Tab completa y las flechas recuperan el historial. |
| **Juegos** | Tetris, 2048 y Pong contra la CPU. Las mejores puntuaciones se guardan en el navegador. La serpiente y el buscaminas están en `Programas/Juegos`. |
| **Archivos** | Crea, renombra, manda a la papelera, restaura y elimina para siempre archivos y carpetas dentro de `Documentos`. Menú de clic derecho, barra de acciones y las teclas `Supr` y `F2`. |
| **Editor de texto** | Los archivos de texto se abren en un editor integrado que guarda mientras escribes (`Ctrl+S` también guarda). |
| **Apps pequeñas** | Calculadora, notas, serpiente, buscaminas, un lienzo para dibujar, un monitor de rendimiento y ajustes (tema, color de acento y fondo). |
| **Menú de estado** | Wi-Fi, sonido, tema y apagar. Haz clic en la hora para ver los ajustes y la trayectoria. |
| **Atajos** | La lista completa está en `atajos.txt` en el escritorio, con el botón "Restablecer escritorio". |

### Comandos de la terminal

| Comando | Qué hace |
|---|---|
| `ayuda` (o `help`) | Lista todos los comandos |
| `ls`, `cd`, `pwd`, `cat` | Recorre el sistema de archivos y lee documentos y el resumen del CV (`cat cv.txt`) |
| `mkdir`, `touch`, `rm` | Crea una carpeta o un archivo de texto en `Documentos`, o manda un elemento a la papelera |
| `abrir` (u `open`) | Abre un programa, un documento o un proyecto |
| `proyectos` (o `projects`) | Lista los proyectos |
| `gh repos`, `gh projects`, `gh info <repo>`, `gh open <repo>` | Repositorios públicos de GitHub y el centro de software |
| `commits`, `logros` | Commits públicos de hoy y logros calculados con tu actividad pública |
| `neofetch`, `whoami`, `sysinfo`, `uptime`, `fecha` | Perfil, datos del equipo y tiempo de sesión |
| `contacto` (o `contact`), `hire`, `cv` | Datos de contacto, disponibilidad y descarga del CV |
| `ping [dominio]`, `web <url>` | Comprueba que un sitio responde, o abre una dirección en el navegador |
| `lang <es\|en\|pt\|fr>` | Cambia el idioma de toda la interfaz |
| `clear` (o `cls`) | Limpia la pantalla |

## Idiomas

La interfaz está disponible en cuatro idiomas. Usa el selector de la esquina superior derecha, o escribe `lang es` en la terminal.

| Código | Idioma |
|---|---|
| `ES` | Español (predeterminado) |
| `EN` | English |
| `PT` | Português |
| `FR` | Français |

En la primera visita el idioma sale del navegador (`navigator.languages`). Después, la elección se guarda en `localStorage` con la clave `portfolio_lang`, y el `<html lang>`, el título y la descripción de la página se actualizan. Los nombres propios (Matthew Garay, TESCo, WeftScan, SIDE-B, MG-Toolkit, GitHub, Cloudflare) no se traducen.

## Ejecutar las pruebas

Las pruebas usan el ejecutor de pruebas integrado de Node, sin dependencias:

```bash
node --test test/
```

Cubren el autocompletado de la terminal, las reglas de Tetris (rotación y eliminación de líneas), los movimientos de 2048 y la detección de fin de partida.

## Personalízalo

| Qué | Dónde |
|---|---|
| Todo el texto de la interfaz | `js/i18n.js`: una fila por texto, en el orden es, en, pt, fr |
| Proyectos (tarjetas, terminal, calendario) | `PROYECTOS` en `js/archivos.js` |
| Textos de proyecto (problema, solución, resultado) | Claves `caso.<id>.problema`, `caso.<id>.solucion` y `caso.<id>.resultado` en `js/i18n.js` |
| Trayectoria del calendario | `TRAYECTORIA` en `js/barra.js` (los proyectos se agregan solos) |
| Disponibilidad (comando `hire`) | Claves `hire.*` en `js/i18n.js` |
| Datos de contacto | Los enlaces de la plantilla `#contacto` en `index.html` |
| Destinatario del formulario | El `action` del formulario en `index.html` (`formsubmit.co/ajax/<correo>`) |
| Apps | Cada `<template>` de `index.html` es una app: `data-title`, `data-icon`, `data-app` |
| Iconos | `js/iconos.js` |
| Colores, temas y fondos | `css/tema.css` |
| CV | Pon el PDF en `assets/cv.pdf`. El visor lo muestra y lo descarga como `Matthew-Garay-CV.pdf`. Sin el archivo muestra el mensaje "CV en preparación". |

## Estructura del proyecto

```
index.html            escritorio, barra superior, dock, vista de Actividades y plantillas de apps
css/tema.css          variables de tema: colores claros y oscuros, acentos, tipografía
css/escritorio.css    escritorio, barra superior, dock, ventanas, Actividades, avisos, arranque y móvil
css/apps.css          contenido de las apps: tarjetas de proyectos, navegador, juegos, explorador, editor y formulario
js/util.js            lógica pura (autocompletado, Tetris, 2048), probada en test/
js/i18n.js            diccionario de traducciones, selector de idioma y cambio de idioma
js/escritorio.js      ventanas, dock, Actividades, fondos, atajos y disposición de ventanas
js/archivos.js        proyectos, sistema de archivos virtual y visor del CV
js/gestion.js         archivos del usuario: guardado, papelera, restaurar y el editor de texto
js/explorador.js      app Archivos: barra de acciones, menú de clic derecho y atajos
js/barra.js           menú de estado, calendario, menú contextual del escritorio y apagado
js/navegador.js       navegador de GitHub
js/github.js          datos de GitHub con caché de 30 minutos
js/apps.js            centro de software, terminal, buscaminas, lienzo y ajustes
js/programas.js       calculadora, notas, serpiente y monitor
js/juegos.js          Tetris, 2048 y Pong
js/contacto.js        formulario de contacto (FormSubmit) con estados y respaldo
js/boot.js            pantalla de arranque (una vez por sesión del navegador)
test/                 pruebas de Node
assets/               capturas de proyectos, capturas del README, imagen de portada y el CV (opcional)
favicon.svg           icono de la pestaña
```

## Notas y limitaciones

- **Activación del formulario**: FormSubmit envía un correo de confirmación a la dirección de destino la primera vez que se usa el formulario. Los mensajes llegan solo después de confirmar ese enlace una vez. Los mensajes posteriores no necesitan otra confirmación.
- **API de GitHub**: el navegador, el panel de actividad y la terminal usan la API pública sin autenticación, que permite unas 60 consultas por hora por visitante. Cuando se alcanza el límite se usan los datos guardados en caché.
- **Cobertura de idiomas**: toda la interfaz, las apps, la salida de la terminal, los textos de proyectos y el resumen del CV están traducidos. Siguen en español, por diseño: las descripciones de repositorios que vienen de GitHub, el texto de respaldo para navegadores sin JavaScript, los nombres de las carpetas internas que usan las rutas de la terminal (`Documentos`, `Proyectos`, `Programas`, `Papelera`, que la interfaz muestra traducidas) y los comentarios del código.
- **Comentarios del código**: los comentarios de los archivos JavaScript están en español.
- **Archivo del CV**: `assets/cv.pdf` todavía no está en el repositorio, así que el visor del CV y el comando `cv` muestran el mensaje "en preparación".
- **Tipografías**: Ubuntu y Ubuntu Mono se cargan desde Google Fonts; sin conexión se usan las fuentes del sistema.
- **Archivos guardados**: los archivos y carpetas que creas, las puntuaciones y las notas se guardan en el almacenamiento local de este navegador (`mos-archivos`, `mos-tetris`, `mos-2048`, `mos-pong`, `mos-notas`). Si borras los datos del sitio, se pierden. Los archivos del sistema (`sobre-mi.md`, `cv.pdf`, `contacto.vcf`, `habilidades.tree`) no se pueden cambiar.
- **Datos de disponibilidad**: los valores del comando `hire` son de ejemplo y conviene revisarlos antes de publicar.

## Licencia

Publicado bajo la [licencia MIT](LICENSE).

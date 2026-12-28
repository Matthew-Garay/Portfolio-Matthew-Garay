<p align="center">
  <img src="favicon.svg" width="96" alt="Logo de Matthew OS">
</p>

<h1 align="center">Matthew Garay · Portafolio</h1>

<p align="center">
  Un portafolio personal que funciona como un escritorio: ventanas, dock, vista de Actividades y apps.<br>
  HTML, CSS y JavaScript puros. Sin frameworks y sin compilación.
</p>

<p align="center">
  <a href="README.md">English</a> · <b>Español</b>
</p>

---

## Capturas

| Escritorio | Navegador (explorador de GitHub) |
|---|---|
| ![Escritorio con la ventana de sobre-mi y el centro de software](assets/screenshots/desktop.png) | ![App navegador con marcadores y repositorios públicos](assets/screenshots/browser.png) |
| **Terminal** | **Formulario de contacto** |
| ![Terminal ejecutando neofetch](assets/screenshots/terminal.png) | ![Ventana de contacto con el formulario](assets/screenshots/contact.png) |
| **Ventanas reacomodadas en pantalla pequeña** | **Móvil (390 px)** |
| ![Cuatro ventanas en cuadrícula de 2 por 2](assets/screenshots/resized-windows.png) | ![Una sola ventana en pantalla de teléfono](assets/screenshots/mobile.png) |

## Qué incluye

- **Escritorio**: ventanas arrastrables con minimizar, maximizar y cerrar. El dock muestra las apps fijadas y las abiertas. En pantallas de menos de 760 px se ve una ventana a la vez.
- **Acomodo de ventanas**: al reducir el navegador, las ventanas abiertas se acomodan en cuadrícula para que ninguna quede fuera de la pantalla o encimada sobre otra.
- **Actividades**: busca apps y proyectos (`Ctrl+Esc` o la tecla Super pulsada sola).
- **Centro de software**: cada proyecto es una ficha con el problema que resuelve, su pila tecnológica, el enlace al código y, cuando está confirmada, una demo en vivo.
- **Formulario de contacto**: envía el mensaje a mi correo con [FormSubmit](https://formsubmit.co), sin servidor propio. Muestra los estados de envío, éxito y error, y ofrece reintentar o abrir el correo con `mailto:`.
- **Idiomas**: español, inglés, portugués y francés. Se cambia desde la barra superior y la elección se guarda en el navegador.
- **Navegador**: mi perfil, repositorios y READMEs de GitHub, leídos de la API pública, con filtros por lenguaje y por nombre.
- **Terminal**: `help`, `ls`, `cd`, `cat`, `gh repos`, `gh projects`, `gh info`, `gh open`, `ping`, `neofetch`, `hire`, `contact --form`, `lang <es|en|pt|fr>` y más. Tab autocompleta y las flechas recorren el historial.
- **Calendario y trayectoria**: haz clic en la hora de la barra superior.
- **Apps pequeñas**: calculadora, notas, serpiente, buscaminas, lienzo, monitor del sistema y ajustes (tema, color de acento y fondo).
- **Atajos de teclado**: la lista completa está en `atajos.txt` en el escritorio, que también tiene el botón "Restablecer escritorio".

## Idiomas

La interfaz está disponible en cuatro idiomas. Usa el selector de la esquina superior derecha, o escribe `lang en` en la terminal.

| Código | Idioma |
|---|---|
| `ES` | Español (predeterminado) |
| `EN` | English |
| `PT` | Português |
| `FR` | Français |

En la primera visita el idioma sale del navegador (`navigator.languages`). Después, la elección se guarda en `localStorage` con la clave `portfolio_lang`, y se actualizan `<html lang>`, el título y la descripción de la página. Los nombres propios (Matthew Garay, TESCo, WeftScan, SIDE-B, MG-Toolkit, GitHub, Cloudflare) no se traducen.

## Ejecutar en local

El sitio es estático. Sirve la carpeta con cualquier servidor estático; la opción más simple es Python:

```bash
python -m http.server 8000
```

Luego abre <http://localhost:8000>.

## Pruebas

Las pruebas usan el ejecutor de pruebas integrado de Node, sin dependencias:

```bash
node --test test/
```

## Personalizar

| Qué | Dónde |
|---|---|
| Traducciones (todo el texto de la interfaz) | `js/i18n.js`: una fila por cadena, en el orden es, en, pt, fr |
| Proyectos (fichas, terminal, calendario) | `PROYECTOS` en `js/archivos.js` |
| Trayectoria del calendario | `TRAYECTORIA` en `js/barra.js` (los proyectos se añaden solos) |
| Disponibilidad (comando `hire`) | `DISPONIBILIDAD` en `js/apps.js` |
| Datos de contacto | Los enlaces de la plantilla `#contacto` en `index.html` |
| Destinatario del formulario | El `action` del formulario en `index.html` (`formsubmit.co/ajax/<correo>`) |
| Apps | Cada `<template>` de `index.html` es una app: `data-title`, `data-icon`, `data-app` |
| Iconos | `js/iconos.js` |
| Colores, temas y fondos | `css/tema.css` |
| CV | Coloca el PDF en `assets/cv.pdf`. El visor lo muestra y lo descarga como `Matthew-Garay-CV.pdf`. Sin el archivo muestra "CV en preparación". |

## Estructura

```
index.html          escritorio, barra superior, dock, vista de Actividades y plantillas de cada app
css/tema.css        tokens: colores de tema claro y oscuro, acentos y tipografía
css/escritorio.css  escritorio, barra, dock, ventanas, Actividades, avisos, arranque y móvil
css/apps.css        contenido de las apps (fichas de proyectos, navegador, formulario de contacto)
js/util.js          funciones puras (autocompletado de la terminal), probadas en test/
js/i18n.js          diccionario de traducciones, selector de idioma y cambio de idioma
js/escritorio.js    ventanas, dock, Actividades, fondos, atajos y acomodo de ventanas
js/archivos.js      proyectos, sistema de archivos virtual, explorador y visor de CV
js/barra.js         menú de estado, calendario, menú de clic derecho y apagado
js/navegador.js     navegador de GitHub
js/github.js        datos de GitHub (con caché de 30 minutos)
js/apps.js          centro de software, terminal, buscaminas, lienzo y ajustes
js/programas.js     calculadora, notas, serpiente y monitor
js/contacto.js      formulario de contacto (FormSubmit) con estados y respaldo
js/boot.js          pantalla de arranque (una vez por sesión)
test/               pruebas de node
assets/             capturas de proyectos, imagen de portada y el CV (opcional)
favicon.svg         icono de la pestaña
```

## Notas y limitaciones

- **Activación del formulario**: FormSubmit envía un correo de confirmación la primera vez que se usa el formulario. Los mensajes no llegan hasta confirmar ese enlace una vez.
- **API de GitHub**: el navegador y la barra usan la API pública sin autenticación, que permite unas 60 consultas por hora por visitante. Si se alcanza el límite, se usan datos guardados en caché.
- **Cobertura de idiomas**: se traducen la interfaz, el centro de software, el navegador, el calendario, los menús y el texto de las apps. Algunos contenidos siguen en español: los textos detallados de los proyectos (problema, solución, resultado), la salida de la mayoría de los comandos de la terminal, el texto del CV y la app de monitor.
- **Comentarios del código**: los comentarios de los archivos JavaScript están en español.
- **Datos de ejemplo**: los valores de disponibilidad en `DISPONIBILIDAD` son ejemplos y conviene revisarlos antes de publicar.
- **Fuentes**: Ubuntu y Ubuntu Mono se cargan desde Google Fonts; sin conexión se usan las fuentes del sistema.

## Licencia

Publicado bajo la [licencia MIT](LICENSE).

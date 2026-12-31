<div align="center">

[![Pruebas](https://github.com/Matthew-Garay/Portfolio-Matthew-Garay/actions/workflows/pruebas.yml/badge.svg)](https://github.com/Matthew-Garay/Portfolio-Matthew-Garay/actions/workflows/pruebas.yml)

<img src="favicon.svg" alt="Logo de Matthew Garay OS" width="88" height="88">

# Matthew Garay · Portafolio

**Un portafolio personal que funciona como un escritorio Linux: ventanas, dock, Actividades, navegador de GitHub, archivos, juegos y terminal.**

HTML, CSS y JavaScript puros &nbsp;·&nbsp; Sin frameworks ni proceso de compilación &nbsp;·&nbsp; Seis idiomas

[English](README.en.md) · [Español](README.es.md) · [Português](README.pt.md) · [Français](README.fr.md) · [中文](README.zh.md) · [हिन्दी](README.hi.md)

<br>

<table>
  <tr>
    <td colspan="2" align="center"><a href="https://matthewgaray.dev"><img src="assets/screenshots/desktop.webp" alt="El escritorio con la ventana Sobre mí, el centro de software y el dock" width="780"></a><br><sub><b>Escritorio</b> · el sitio en vivo en matthewgaray.dev</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/browser.webp" alt="El navegador de GitHub con el perfil y los repositorios" width="380"><br><sub><b>Navegador de GitHub</b> · perfil, repositorios y README en vivo</sub></td>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/terminal.webp" alt="La terminal con la lista de ayuda" width="380"><br><sub><b>Terminal</b> · comandos, autocompletado con Tab e historial</sub></td>
  </tr>
</table>

</div>

## Cómo abrirlo

1. **Visita el sitio:** [matthewgaray.dev](https://matthewgaray.dev). La pantalla de arranque se muestra una vez por sesión del navegador y luego se abre el escritorio.
2. **O ejecuta una copia local:** clona el repositorio, o descárgalo con **Code → Download ZIP**, y abre una terminal en la carpeta:

```bash
python -m http.server 8000
```

Luego abre `http://localhost:8000`. El sitio necesita un servidor HTTP porque algunas funciones cargan archivos y JSON; si abres `index.html` directamente, pueden bloquearse.

> [!IMPORTANT]
> El formulario de contacto no envía nada sin tu configuración. Por defecto abre la app de correo de quien escribe con el mensaje listo. Puedes activar el envío directo a tu bandeja en dos pasos (ver abajo).

## Funciones

| Área | Qué hace |
|---|---|
| **Seis idiomas** | Español, inglés, portugués, francés, chino simplificado e hindi. Elígelo en la barra superior o en *Ajustes*. La elección se guarda en el navegador y se actualiza `<html lang>`. |
| **Escritorio** | Ventanas que puedes arrastrar, redimensionar, minimizar, maximizar, cerrar y ajustar a media pantalla (`Ctrl+Alt+Shift+←/→`). Dock, fondos de pantalla, menú contextual y avisos. |
| **Actividades y lanzador** | `Ctrl+Esc` o `Ctrl+K` abren Actividades, un buscador de apps y archivos. |
| **Contacto** | Ventana de contacto con enlaces de correo, LinkedIn y GitHub, y descarga de la tarjeta vCard. Al escribir un mensaje se abre una app aparte, **Enviar mensaje** (con su ventana e icono en el dock): formulario de tres pasos con qué necesitas (oferta laboral, proyecto freelance, soporte TI, colaboración), tu nombre y cómo responderte (correo, LinkedIn o WhatsApp), y el mensaje con una plantilla sugerida. Respaldo con `mailto:` y botón para copiar el correo. |
| **Navegador de GitHub** | Barra de direcciones con atrás, adelante, recargar e inicio, y pestañas. Muestra el perfil, la lista de repositorios con búsqueda instantánea y filtro por lenguaje, y el README y los archivos de cada repositorio. Solo datos públicos. |
| **Monitor** | Rendimiento real del navegador (FPS, memoria, conexión, latencia, batería) y cifras reales de GitHub (repos públicos, estrellas, seguidores). |
| **Archivos** | Explorador con rutas para Sobre mí, Proyectos, Skills y Contacto. Vista previa de los documentos de texto; los PDF muestran un aviso. Menú contextual y atajos de teclado. |
| **Terminal** | `help`, `lang es\|en\|pt\|fr\|zh\|hi`, `github`, `repos`, `gh …`, `contact`, `cv`, `whoami`, `neofetch`, `clear` y más. Tab completa comandos y nombres de archivo; las flechas recuperan el historial. |
| **Ajustes** | Tema (claro, oscuro, Ubuntu clásico), fondo de pantalla, color de acento e idioma. |
| **Juegos** | Tetris, 2048, Pong, Snake y Buscaminas, con mejores puntajes guardados. |

## Activar el envío directo (opcional)

1. Crea una **clave de acceso pública** gratuita en [web3forms.com](https://web3forms.com) con tu correo.
2. Pégala entre las comillas de `const WEB3FORMS_KEY = '';` al inicio de `js/contacto.js`. La clave es pública por diseño; no es una contraseña.

Sin clave, el formulario usa `mailto:` y el sitio no envía nada.

## Ejecutar las pruebas

Las pruebas usan el ejecutor integrado de Node y no tienen dependencias:

```bash
node --test
```

Cubren el autocompletado de la terminal, las reglas de Tetris, los movimientos de 2048 y la comprobación de fin de partida.

## Personalizarlo

| Qué | Dónde |
|---|---|
| Todo el texto de la interfaz (seis idiomas) | `js/i18n.js`: una fila por clave, en el orden es, en, pt, fr, zh, hi |
| Proyectos | `PROYECTOS` en `js/archivos.js` |
| Mensajes y plantillas del formulario | Claves `form.*` en `js/i18n.js`; la lógica está en `js/contacto.js` |
| Datos de contacto | Los enlaces de la plantilla `#contacto` en `index.html`; el formulario de mensajes está en la plantilla `#formulario` |
| Apps | Cada `<template>` de `index.html` es una app: `data-title`, `data-icon`, `data-app` |
| Colores y temas | `css/tema.css` |
| CV | Pon el PDF en `assets/cv.pdf`. Sin el archivo, el visor muestra un aviso de "CV en preparación". |

## Estructura del proyecto

```
index.html            escritorio, barra superior, dock, Actividades y plantillas de apps
css/tema.css          tokens de tema: claro, oscuro y Ubuntu clásico; tipografías para CJK y devanagari
css/escritorio.css    escritorio, barra, dock, ventanas, Actividades, avisos, arranque y móvil
css/apps.css          contenido de las apps: pestañas del navegador, monitor, explorador, formularios y ajustes
js/util.js            lógica pura (autocompletado, Tetris, 2048), probada en test/
js/i18n.js            diccionario de seis idiomas, selector e intercambio de idioma
js/escritorio.js      ventanas, dock, ajuste de ventanas, Actividades, atajos y fondos
js/archivos.js        proyectos, sistema de archivos virtual, visor del CV
js/gestion.js         archivos del usuario: guardado, papelera, restaurar y editor de texto
js/explorador.js      app Archivos: barra, vista previa, menú contextual y atajos
js/barra.js           menú de estado, calendario, menú del escritorio y apagado
js/navegador.js       navegador de GitHub con pestañas, recargar y vistas de README y archivos
js/github.js          datos de GitHub con caché de 5 minutos
js/apps.js            centro de software, terminal, buscaminas, lienzo y ajustes
js/programas.js       calculadora, notas, snake y monitor
js/juegos.js          Tetris, 2048 y Pong
js/contacto.js        ventana de contacto y formulario de mensaje de tres pasos; mailto: o Web3Forms
js/boot.js            pantalla de arranque (una vez por sesión)
test/                 pruebas de Node
assets/               capturas, imagen de portada y el CV (opcional)
favicon.svg           icono de la pestaña
```

## Notas y limitaciones

- **API de GitHub:** el navegador, el monitor y la terminal usan la API pública sin autenticación, que permite unas 60 consultas por hora por visitante. Las respuestas se guardan 5 minutos en el navegador; *Recargar* y *Actualizar* piden datos nuevos. Si se alcanza el límite, se muestran los últimos datos guardados y un enlace al perfil en GitHub.
- **Solo datos públicos:** el navegador muestra el perfil público y los repositorios públicos. Nunca se muestran repositorios privados.
- **Cobertura de idiomas:** la interfaz, las apps, la salida de la terminal, los textos de proyectos y el resumen del CV están traducidos. Las descripciones de los repositorios vienen de GitHub en su idioma original. Los nombres de carpetas de las rutas de la terminal conservan su nombre interno y se muestran traducidos.
- **Tipografías para chino e hindi:** Ubuntu no incluye glifos CJK ni devanagari; la página usa las fuentes de respaldo del sistema.
- **Datos guardados:** archivos, notas, puntajes, idioma y ajustes se guardan en el almacenamiento local del navegador. Borrar los datos del sitio los elimina.
- **Valores de disponibilidad:** los valores del comando `hire` son de ejemplo y deben revisarse antes de publicar.
- **Comentarios del código** en español.

## Contacto

<div align="center">

<a href="https://matthewgaray.dev" title="Sitio web"><img src="assets/contact/web.svg" alt="Sitio web" width="52" height="52"></a>&nbsp;&nbsp;&nbsp;&nbsp;<a href="https://github.com/Matthew-Garay" title="GitHub"><img src="assets/contact/github.svg" alt="GitHub" width="52" height="52"></a>&nbsp;&nbsp;&nbsp;&nbsp;<a href="https://www.linkedin.com/in/matthewgarayperez/" title="LinkedIn"><img src="assets/contact/linkedin.svg" alt="LinkedIn" width="52" height="52"></a>&nbsp;&nbsp;&nbsp;&nbsp;<a href="mailto:1911.garay.perez@gmail.com" title="Gmail"><img src="assets/contact/gmail.svg" alt="Gmail" width="52" height="52"></a>

</div>

<br>

---

<div align="center">

<sub><b>Matthew Garay · Portfolio</b> &nbsp;·&nbsp; <a href="LICENSE">Licencia MIT</a></sub>

</div>

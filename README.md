# Portfolio de Matthew Garay (v3)

Portfolio con estética de escritorio tipo GNOME/Ubuntu: barra superior, dock, vista de Actividades y ventanas. Hecho con HTML, CSS y JavaScript puros, sin frameworks ni compilación. Se publica con GitHub Pages.

## Qué incluye

- **Escritorio**: ventanas arrastrables, minimizar, maximizar, cerrar y cambiar entre ventanas. El dock muestra las apps fijadas y las abiertas.
- **Actividades** (botón de la barra, Ctrl+Esc o la tecla Super pulsada sola): buscador y rejilla de todas las apps. Escribe para filtrar, flechas para moverte, Enter para abrir.
- **Navegador**: perfil, repositorios y README de GitHub desde la API pública. Los sitios que bloquean iframes se abren en una pestaña nueva.
- **Archivos**: explorador de la carpeta virtual (Documentos, Proyectos, Programas).
- **Terminal**: `ls`, `cd`, `cat`, `abrir`, `proyectos`, `commits`, `logros`, `hire`, `cv`, `sysinfo`, `atajos`.
- **github.log**: actividad de hoy y logros calculados con tu actividad pública.
- **Apps**: calculadora, notas, serpiente, buscaminas, lienzo, monitor del sistema y ajustes (tema claro/oscuro, color de acento).
- **Atajos de teclado** en todo el escritorio; la lista completa está en `atajos.txt`.

## Ejecutar en local

Abre `index.html` o sirve la carpeta con un servidor estático, por ejemplo:

```bash
python -m http.server 8000
```

## Personalizar

- **Disponibilidad y contacto** (comando `hire`): edita `DISPONIBILIDAD` en `js/apps.js`. El correo se toma del enlace `mailto:` de la plantilla `#contacto` en `index.html`.
- **Apps y contenido**: cada `<template>` de `index.html` es una app. `data-title` es su nombre, `data-icon` su icono (lista en `js/iconos.js`) y `data-app` su código.
- **Proyectos**: las tarjetas `.destacado` (capturas en `assets/img/`) y la tabla de la plantilla `#proyectos` y `REPOS_PROYECTO` en `js/archivos.js`.
- **CV**: coloca el PDF en `assets/cv.pdf`. El botón y el archivo `cv.pdf` lo descargan como `Matthew-Garay-CV.pdf`. Si no existe, la página muestra un aviso.
- **Colores**: variables de tema en `css/tema.css`.

## Estructura

```
index.html          escritorio, barra superior, dock, vista de Actividades y plantillas de cada app
css/tema.css        tokens: colores de tema claro/oscuro, acentos y tipografía
css/escritorio.css  fondo, barra, dock, ventanas, vista de Actividades, avisos, arranque y móvil
css/apps.css        contenido de las apps
js/iconos.js        iconos de las apps (tiles de color con glifo)
js/escritorio.js    ventanas, dock, vista de Actividades y atajos
js/archivos.js      sistema de archivos virtual y explorador
js/navegador.js     navegador de GitHub
js/github.js        datos de GitHub (con caché de 10 min) y logros
js/apps.js          terminal, buscaminas, lienzo y ajustes
js/programas.js     calculadora, notas, serpiente y monitor
js/boot.js          pantalla de arranque (una vez por sesión)
favicon.svg         icono de la pestaña
```

## Notas

- La API pública de GitHub permite 60 consultas por hora sin autenticación. Las respuestas se guardan en `sessionStorage`.
- Los commits en repositorios privados no aparecen en la actividad de hoy.
- Las fuentes (Ubuntu y Ubuntu Mono) se cargan desde Google Fonts; sin conexión se usan fuentes del sistema.

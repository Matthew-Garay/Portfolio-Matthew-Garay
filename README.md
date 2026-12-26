# Portfolio de Matthew Garay (v4)

Portfolio con estética de escritorio tipo GNOME/Ubuntu: barra superior, dock, vista de Actividades y ventanas. Hecho con HTML, CSS y JavaScript puros, sin frameworks ni compilación. Se publica con GitHub Pages.

## Qué incluye

- **Escritorio**: ventanas arrastrables, minimizar, maximizar, cerrar y cambiar entre ventanas. El dock muestra las apps fijadas y las abiertas.
- **Actividades** (botón de la barra, Ctrl+Esc o la tecla Super pulsada sola): buscador de apps y proyectos. Escribe para filtrar, flechas para moverte, Enter para abrir.
- **Centro de software**: cada proyecto como una app, con captura, descripción, problema/solución/resultado y botones "Abrir demo" y "Ver código".
- **Barra superior**: al tocar la fecha se abre un calendario con la trayectoria (estudios, trabajo y proyectos). El menú de estado (derecha) tiene Wi-Fi, sonido, modo claro/oscuro, Ajustes y Apagar.
- **Aviso al entrar**: "Matthew está disponible para prácticas", con botón Contactar. Una vez por sesión.
- **Escritorio**: accesos directos (cv.pdf, centro de software, contacto) y menú de clic derecho (también Shift+F10).
- **Visor de documentos**: cv.pdf se abre en una ventana con botón de descarga.
- **Navegador**: perfil, repositorios y README de GitHub desde la API pública. Los sitios que bloquean iframes se abren en una pestaña nueva.
- **Archivos**: explorador de la carpeta virtual (Documentos, Proyectos, Programas y cv.txt).
- **Terminal**: `ls`, `cd`, `cat` (prueba `cat cv.txt`), `abrir`, `proyectos`, `neofetch`, `commits`, `logros`, `hire`, `cv`, `sysinfo`, `atajos`. Tab autocompleta y las flechas recorren el historial.
- **github.log**: actividad de hoy y logros calculados con tu actividad pública.
- **Apps**: calculadora, notas, serpiente, buscaminas, lienzo, monitor del sistema (rendimiento real y habilidades como procesos, sin porcentajes) y ajustes (tema, color de acento y fondo).
- **Atajos de teclado** en todo el escritorio; la lista completa está en `atajos.txt`.

## Ejecutar en local

Abre `index.html` o sirve la carpeta con un servidor estático, por ejemplo:

```bash
python -m http.server 8000
```

## Personalizar

- **Disponibilidad y contacto** (comando `hire`): edita `DISPONIBILIDAD` en `js/apps.js`. El correo se toma del enlace `mailto:` de la plantilla `#contacto` en `index.html`.
- **Apps y contenido**: cada `<template>` de `index.html` es una app. `data-title` es su nombre, `data-icon` su icono (lista en `js/iconos.js`) y `data-app` su código.
- **Proyectos**: `PROYECTOS` en `js/archivos.js` (capturas en `assets/img/`). Los usan el centro de software, la terminal, el arranque, el buscador y el calendario.
- **Trayectoria** (calendario): `TRAYECTORIA` en `js/barra.js`; los proyectos se añaden solos.
- **Habilidades** (monitor y `neofetch`): la lista "Tecnologías" de la plantilla `#sobre`.
- **CV**: coloca el PDF en `assets/cv.pdf`. El visor lo muestra y lo descarga como `Matthew-Garay-CV.pdf`. Si no existe, muestra "CV en preparación" con enlace a LinkedIn.
- **Colores y fondos**: variables de tema y fondos en `css/tema.css`.

## Estructura

```
index.html          escritorio, barra superior, dock, vista de Actividades y plantillas de cada app
css/tema.css        tokens: colores de tema claro/oscuro, acentos y tipografía
css/escritorio.css  fondo, barra, dock, ventanas, vista de Actividades, avisos, arranque y móvil
css/apps.css        contenido de las apps
js/iconos.js        iconos de las apps (tiles de color con glifo)
js/util.js          funciones puras (autocompletado de la terminal), probadas en test/
js/escritorio.js    ventanas, dock, vista de Actividades, avisos, fondos y atajos
js/archivos.js      proyectos, sistema de archivos virtual, explorador y visor de CV
js/barra.js         menú de estado, calendario, clic derecho, accesos directos y apagado
js/navegador.js     navegador de GitHub
js/github.js        datos de GitHub (con caché de 10 min) y logros
js/apps.js          centro de software, terminal, buscaminas, lienzo y ajustes
js/programas.js     calculadora, notas, serpiente y monitor
js/boot.js          pantalla de arranque (una vez por sesión)
favicon.svg         icono de la pestaña
test/               pruebas de node: node --test test/completar.test.js
```

## Notas

- La API pública de GitHub permite 60 consultas por hora sin autenticación. Las respuestas se guardan en `sessionStorage`.
- Los commits en repositorios privados no aparecen en la actividad de hoy.
- Las fuentes (Ubuntu y Ubuntu Mono) se cargan desde Google Fonts; sin conexión se usan fuentes del sistema.

# Portfolio — Matthew Garay

Portfolio personal con forma de sistema operativo retro, **Matthew OS 1.0**: arranque tipo BIOS, pantalla de bienvenida, escritorio con iconos que se reordenan, ventanas que se arrastran, barra de tareas, menú de inicio y apps (Terminal, Buscaminas, Paint, Navegador, Mi PC).

Hecho con HTML, CSS y JavaScript, sin frameworks ni dependencias. No hace falta compilar nada.

## Verlo en local

Abre `index.html` en el navegador.

## Editar el contenido

Todo el texto está en `index.html`, dentro de los bloques `<template>`. Cada uno es un icono del escritorio con su ventana, y el orden de los bloques es el orden inicial de los iconos.

| Bloque | Icono |
|---|---|
| `#sobre` | Sobre mí.txt |
| `#proyectos` | Proyectos |
| `#cv` | CV.pdf (pon tu `cv.pdf` en `assets/` y cambia el botón, hay un comentario en el bloque) |
| `#contacto` | Contacto.exe |
| `#mipc` | Mi PC (explorador con todo lo del escritorio) |
| `#navegador` | Navegador (los favoritos están dentro del bloque) |
| `#papelera` | Papelera de reciclaje |
| `#terminal` | Terminal (escribe `ayuda`) |
| `#buscaminas` | Buscaminas |
| `#paint` | Paint |
| `#habilidades` | Habilidades.dll |
| `#sistema` | Propiedades del sistema y fondo de escritorio (se abre desde Mi PC o el menú de inicio) |

Para añadir un icono, copia un `<template>` y cámbiale el `id` y el `data-title`. `data-icon` acepta `doc`, `folder`, `pdf`, `mail`, `pc`, `browser`, `trash`, `terminal`, `mine`, `paint` o `dll`. Con `data-hidden` el bloque no sale en el escritorio, solo en el menú de inicio.

Un enlace con `data-browser` se abre en el Navegador del escritorio. Solo las páginas de GitHub Pages (`*.github.io`) se ven dentro; el resto (GitHub, LinkedIn…) no permite mostrarse en otra página, así que el Navegador ofrece abrirlas en una pestaña nueva.

## Qué se guarda en el navegador del visitante

En `localStorage`: si ya vio la intro, el fondo elegido, la posición de los iconos y si silenció el sonido. **Inicio → Reiniciar…** vuelve a mostrar la intro.

## Estructura

```
index.html         contenido, ventanas y pantallas de arranque
css/styles.css     estilos
js/main.js         escritorio, ventanas, menú, reloj, Mi PC, Navegador y Propiedades
js/boot.js         secuencia de arranque (BIOS → carga → bienvenida)
js/fondo.js        fondos de escritorio
js/sonido.js       sonido de inicio y botón de silencio
js/terminal.js     Terminal
js/buscaminas.js   Buscaminas
js/paint.js        Paint
favicon.svg        icono de la pestaña
```

Los scripts son clásicos (no módulos ES) para que la página funcione también abriendo el archivo sin servidor.

## Publicar

En GitHub: **Settings → Pages → Deploy from a branch → `main` / root**.

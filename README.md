# Portfolio — Matthew Garay

Portfolio personal con estilo de escritorio retro: iconos, ventanas que se arrastran, barra de tareas, menú de inicio y reloj.

Hecho con HTML, CSS y JavaScript, sin frameworks ni dependencias. No hace falta compilar nada.

## Verlo en local

Abre `index.html` en el navegador.

## Editar el contenido

Todo el texto está en `index.html`, dentro de los bloques `<template>`. Cada uno es un icono del escritorio con su ventana:

| Bloque | Icono |
|---|---|
| `#sobre` | Sobre mí.txt |
| `#proyectos` | Proyectos |
| `#cv` | CV.pdf (pon tu `cv.pdf` en la raíz del proyecto) |
| `#contacto` | Contacto.exe |

Para añadir un icono, copia un `<template>` y cámbiale el `id` y el `data-title`. `data-icon` acepta `folder`, `doc` o `exe`.

## Estructura

```
index.html      contenido y estructura
css/styles.css  estilos
js/main.js      ventanas, arrastre, menú y reloj
favicon.svg     icono de la pestaña
```

## Publicar

En GitHub: **Settings → Pages → Deploy from a branch → `main` / root**.

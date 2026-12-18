# Portfolio de Matthew Garay (v2)

Portfolio con estética de sistema operativo retro, hecho con HTML, CSS y JavaScript puros, sin frameworks ni dependencias de compilación. Se publica con GitHub Pages.

## Qué incluye

- **Escritorio con ventanas**: arrastrar, minimizar, maximizar, cerrar y cambiar entre ventanas.
- **Navegador**: muestra tu perfil, tus repositorios y el README de cada repo desde la API pública de GitHub. Los sitios que bloquean iframes (como github.com directamente) se abren en una pestaña nueva.
- **Archivos**: explorador de la carpeta virtual `~` (Documentos, Proyectos, Programas).
- **Terminal**: comandos como `ls`, `cd`, `cat`, `abrir`, `proyectos`, `commits`, `logros`, `hire`, `cv`, `sysinfo` y `atajos`.
- **github.log**: actividad de hoy (commits públicos) y logros calculados con tu actividad pública.
- **Programas**: calculadora, notas, serpiente, buscaminas, lienzo, monitor del sistema y configuración (`sistema.cfg`).
- **Atajos de teclado** en todo el escritorio (`Ctrl+Alt+letra`); la lista completa está en la app `atajos.txt`.

## Ejecutar en local

Abre `index.html` en el navegador o sirve la carpeta con cualquier servidor estático, por ejemplo:

```bash
python -m http.server 8000
```

## Personalizar

- **Disponibilidad y contacto** (comando `hire`): edita el objeto `DISPONIBILIDAD` en `js/apps.js`. El correo se toma del enlace `mailto:` de la plantilla `#contacto` en `index.html`.
- **Proyectos**: la tabla de la plantilla `#proyectos` y la lista `REPOS_PROYECTO` en `js/archivos.js`.
- **CV**: coloca el PDF en `assets/cv.pdf`. El botón de descarga y el archivo `cv.pdf` lo descargan como `Matthew-Garay-CV.pdf`. Si el archivo no existe, la página muestra un aviso.
- **Tema**: `noche` (predeterminado) o `papel`, desde `sistema.cfg`.

## Estructura

```
index.html          escritorio, barra, menú y plantillas de cada ventana
css/styles.css      estilos (variables de color en :root)
js/main.js          gestor de ventanas, menú, barra y atajos
js/fondo.js         fondo de atardecer con dithering, dibujado en canvas
js/archivos.js      sistema de archivos virtual y explorador
js/navegador.js     navegador de GitHub
js/github.js        datos de GitHub (con caché de 10 min) y logros
js/apps.js          terminal, buscaminas, lienzo y sistema.cfg
js/programas.js     calculadora, notas, serpiente y monitor
js/boot.js          secuencia de arranque (una vez por sesión)
favicon.svg         icono de la pestaña
```

## Notas

- La API pública de GitHub permite 60 consultas por hora sin autenticación. Los datos se guardan en `sessionStorage` para no agotar ese límite.
- Los commits en repositorios privados no aparecen en la actividad de hoy.

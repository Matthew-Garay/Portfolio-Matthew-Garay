// Escritorio: barra superior, dock, vista de Actividades, ventanas y atajos de teclado.
// Cada app se registra en su archivo como APPS.nombre = cuerpo => api (opcional).
const APPS = {};

const $ = s => document.querySelector(s);
const T = id => document.getElementById(id);
const escritorio = $('#escritorio'), dock = $('#dock'), vista = $('#vista'), rejilla = $('#rejilla'), buscar = $('#buscar');
const templates = [...document.querySelectorAll('template')];
const open = new Map(); // id -> { win, api, t }
let z = 10, cascada = 0, minimizadasAlMostrar = [], selVista = 0;
const movil = () => innerWidth <= 760;

// Utilidades globales (las usan las apps).
const hora = () => new Date().toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' });
const dur = s => [s / 3600 | 0, (s % 3600) / 60 | 0, s % 60].map(n => String(n).padStart(2, '0')).join(':');
const normal = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

// Notificaciones: aparecen bajo la barra superior y desaparecen solas.
function notificar(texto) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = texto;
  $('#avisos').append(t);
  setTimeout(() => t.remove(), 3800);
}

// ---------- Tema y color de acento (Ajustes) ----------
const TEMAS = ['oscuro', 'claro'];
const ACENTOS = ['naranja', 'azul', 'verde', 'morado'];
function setTema(nombre) {
  if (!TEMAS.includes(nombre)) nombre = 'oscuro';
  document.body.dataset.theme = nombre;
  localStorage.setItem('mos-tema', nombre);
}
function setAcento(nombre) {
  if (!ACENTOS.includes(nombre)) nombre = 'naranja';
  document.body.dataset.accent = nombre;
  localStorage.setItem('mos-acento', nombre);
}
setTema(localStorage.getItem('mos-tema'));
setAcento(localStorage.getItem('mos-acento'));
document.addEventListener('change', e => {
  if (e.target.name === 'tema') setTema(e.target.value);
  if (e.target.name === 'acento') setAcento(e.target.value);
});

// ---------- Ventanas ----------
const activa = () => [...open].find(([, o]) => o.win.classList.contains('activa') && !o.win.hidden)?.[0] ?? null;

function focusWin(id) {
  for (const [k, o] of open) o.win.classList.toggle('activa', k === id);
  const o = open.get(id);
  if (o) { o.win.hidden = false; o.win.style.zIndex = ++z; }
  $('#app-activa').textContent = o ? o.t.dataset.title : 'Escritorio';
  pintarDock();
}

function openWin(t) {
  if (open.has(t.id)) { focusWin(t.id); return open.get(t.id); }

  const win = document.createElement('section');
  win.className = 'win';
  win.tabIndex = -1;
  win.setAttribute('aria-labelledby', 'h-' + t.id);
  win.innerHTML = `<header class="win-cab"><span class="win-ico"></span><h2 id="h-${t.id}"></h2><div class="win-ctl"><button class="c-min" aria-label="Minimizar" title="Minimizar">${SVG.min}</button><button class="c-max" aria-label="Maximizar" title="Maximizar">${SVG.max}</button><button class="c-x" aria-label="Cerrar" title="Cerrar">${SVG.x}</button></div></header><div class="win-cuerpo"></div>`;
  win.querySelector('.win-ico').innerHTML = ICONO(t.dataset.icon);
  win.querySelector('h2').textContent = t.dataset.title;
  win.querySelector('.win-cuerpo').append(t.content.cloneNode(true));
  if (t.dataset.app) win.classList.add('app-' + t.dataset.app);
  if (t.dataset.w && !movil()) win.style.width = `min(${t.dataset.w}px, calc(100vw - 120px))`;
  document.body.append(win);
  // La app se crea con la ventana ya en el documento: sus temporizadores comprueban isConnected.
  const api = APPS[t.dataset.app]?.(win.querySelector('.win-cuerpo'));

  // Posición en cascada, a la derecha del dock. En móvil la ventana ocupa la pantalla.
  if (!movil()) {
    const n = cascada++ % 6;
    win.style.left = Math.max(88, Math.min(96 + n * 30, innerWidth - win.offsetWidth - 16)) + 'px';
    win.style.top = (52 + n * 30) + 'px';
  }

  const o = { win, api, t };
  open.set(t.id, o);
  win.querySelector('.c-x').onclick = () => closeWin(t.id);
  win.querySelector('.c-min').onclick = () => minimizar(t.id);
  win.querySelector('.c-max').onclick = () => maximizar(t.id);
  win.querySelector('.win-cab').addEventListener('dblclick', e => { if (!e.target.closest('button')) maximizar(t.id); });
  win.addEventListener('pointerdown', () => focusWin(t.id));
  drag(win, win.querySelector('.win-cab'));
  focusWin(t.id);
  return o;
}

function minimizar(id) {
  const o = open.get(id);
  if (!o) return;
  o.win.hidden = true;
  o.win.classList.remove('activa');
  if (!activa()) $('#app-activa').textContent = 'Escritorio';
  pintarDock();
}

function maximizar(id) {
  const o = open.get(id);
  if (!o || movil()) return;
  const w = o.win;
  if (w.classList.contains('max')) {
    w.classList.remove('max');
    Object.assign(w.style, o.geo);
    return;
  }
  o.geo = { left: w.style.left, top: w.style.top, width: w.style.width };
  w.classList.add('max');
  focusWin(id);
}

function closeWin(id) {
  const o = open.get(id);
  if (!o) return;
  const eraActiva = o.win.classList.contains('activa');
  o.win.remove(); open.delete(id);
  if (eraActiva) {
    const otra = [...open.keys()].reverse().find(k => !open.get(k).win.hidden);
    if (otra) focusWin(otra);
    else $('#app-activa').textContent = 'Escritorio';
  }
  pintarDock();
}

// Ctrl+Alt+← / →: cambia de ventana en orden de apertura.
function ciclar(dir) {
  const ids = [...open.keys()];
  if (!ids.length) return;
  const i = ids.indexOf(activa());
  focusWin(ids[(i + dir + ids.length) % ids.length]);
}

// Ctrl+Alt+D: muestra u oculta las ventanas (minimiza todo y lo restaura).
function mostrarEscritorio() {
  const visibles = [...open.keys()].filter(id => !open.get(id).win.hidden);
  if (visibles.length) { minimizadasAlMostrar = visibles; visibles.forEach(minimizar); }
  else { minimizadasAlMostrar.forEach(id => open.has(id) && focusWin(id)); minimizadasAlMostrar = []; }
}

// Arrastrar por la cabecera. No se arrastra maximizada ni en móvil.
function drag(win, handle) {
  handle.addEventListener('pointerdown', e => {
    if (e.target.closest('button') || movil() || win.classList.contains('max')) return;
    const dx = e.clientX - win.offsetLeft, dy = e.clientY - win.offsetTop;
    handle.setPointerCapture(e.pointerId);
    const move = ev => {
      win.style.left = Math.min(Math.max(ev.clientX - dx, -win.offsetWidth + 120), innerWidth - 120) + 'px';
      win.style.top = Math.min(Math.max(ev.clientY - dy, 40), innerHeight - 60) + 'px';
    };
    handle.addEventListener('pointermove', move);
    handle.addEventListener('pointerup', () => handle.removeEventListener('pointermove', move), { once: true });
  });
}

// ---------- Dock ----------
// Fijadas a la izquierda; las apps abiertas que no están fijadas se suman al final con un punto.
const FIJADAS = ['sobre', 'terminal', 'navegador', 'explorador', 'actividad', 'notas'];
function clickDock(id) {
  if (!open.has(id)) return openWin(T(id));
  const o = open.get(id);
  if (!o.win.hidden && o.win.classList.contains('activa')) minimizar(id);
  else focusWin(id);
}
function pintarDock() {
  const ids = [...new Set([...FIJADAS, ...open.keys()])];
  dock.replaceChildren(...ids.map(id => {
    const t = T(id);
    const o = open.get(id);
    const b = document.createElement('button');
    b.className = 'dock-item' + (o ? ' abierta' : '') + (o && !o.win.hidden && o.win.classList.contains('activa') ? ' activa' : '');
    b.innerHTML = ICONO(t.dataset.icon);
    b.setAttribute('aria-label', t.dataset.title + (o ? ' (abierta)' : ''));
    b.title = t.dataset.title;
    b.onclick = () => clickDock(id);
    return b;
  }));
}

// ---------- Vista de Actividades ----------
function vistaActiva() { return !vista.hidden; }
function abrirVista() {
  vista.hidden = false;
  $('#actividades').setAttribute('aria-expanded', 'true');
  buscar.value = '';
  filtrar();
  setTimeout(() => buscar.focus(), 0);
}
function cerrarVista() {
  vista.hidden = true;
  $('#actividades').setAttribute('aria-expanded', 'false');
}
const toggleVista = () => (vistaActiva() ? cerrarVista() : abrirVista());

// Botones dentro de las ventanas (p. ej. "Ver proyectos") que abren otra ventana.
document.addEventListener('click', e => { const b = e.target.closest('[data-abrir]'); if (b && T(b.dataset.abrir)) openWin(T(b.dataset.abrir)); });

let visibles = [];
function filtrar() {
  const q = normal(buscar.value.trim());
  visibles = templates.filter(t => !q || normal(t.dataset.title).includes(q));
  selVista = 0;
  rejilla.replaceChildren(...visibles.map((t, i) => {
    const b = document.createElement('button');
    b.className = 'tile';
    b.setAttribute('role', 'option');
    b.dataset.i = i;
    b.innerHTML = ICONO(t.dataset.icon) + '<span></span>';
    b.querySelector('span').textContent = t.dataset.title;
    b.onclick = () => { cerrarVista(); openWin(t); };
    return b;
  }));
  if (!visibles.length) rejilla.append(Object.assign(document.createElement('p'), { className: 'muted', textContent: 'Ninguna app coincide con la búsqueda.' }));
  marcarSel();
}
function marcarSel() {
  rejilla.querySelectorAll('.tile').forEach((b, i) => b.classList.toggle('sel', i === selVista));
  rejilla.querySelector('.tile.sel')?.scrollIntoView({ block: 'nearest' });
}
buscar.addEventListener('input', filtrar);
buscar.addEventListener('keydown', e => {
  if (!visibles.length) return;
  const cols = getComputedStyle(rejilla).gridTemplateColumns.split(' ').length || 1;
  const mueve = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols }[e.key];
  if (mueve) { e.preventDefault(); selVista = Math.min(visibles.length - 1, Math.max(0, selVista + mueve)); marcarSel(); return; }
  if (e.key === 'Enter') { e.preventDefault(); const t = visibles[selVista]; cerrarVista(); openWin(t); }
});
vista.addEventListener('click', e => { if (e.target === vista) cerrarVista(); });

// ---------- Atajos de teclado ----------
// Una sola lista: alimenta el teclado, la vista de Actividades y la ventana atajos.txt.
// Ctrl+Alt + letra abre apps. Se usa Ctrl+Alt porque AltGr en teclados latinos produce caracteres
// que no son letras ASCII, así que no choca con las letras que usamos aquí.
const ATAJOS = [
  { keys: 'Ctrl+Alt+T', letra: 't', desc: 'Abrir terminal', tpl: 'terminal' },
  { keys: 'Ctrl+Alt+H', letra: 'h', desc: 'Abrir terminal y ejecutar hire (disponibilidad)', run: () => openWin(T('terminal')).api?.run('hire') },
  { keys: 'Ctrl+Alt+E', letra: 'e', desc: 'Abrir archivos', tpl: 'explorador' },
  { keys: 'Ctrl+Alt+B', letra: 'b', desc: 'Abrir navegador', tpl: 'navegador' },
  { keys: 'Ctrl+Alt+N', letra: 'n', desc: 'Abrir notas', tpl: 'notas' },
  { keys: 'Ctrl+Alt+C', letra: 'c', desc: 'Abrir calculadora', tpl: 'calculadora' },
  { keys: 'Ctrl+Alt+G', letra: 'g', desc: 'Abrir github.log (actividad y logros)', tpl: 'actividad' },
  { keys: 'Ctrl+Alt+M', letra: 'm', desc: 'Abrir monitor', tpl: 'monitor' },
  { keys: 'Ctrl+Alt+S', letra: 's', desc: 'Abrir ajustes', tpl: 'sistema' },
  { keys: 'Ctrl+Alt+J', letra: 'j', desc: 'Abrir serpiente', tpl: 'serpiente' },
  { keys: 'Ctrl+Alt+K', letra: 'k', desc: 'Ver esta lista de atajos', tpl: 'atajos' },
  { keys: 'Ctrl+Alt+Q', letra: 'q', desc: 'Cerrar la ventana activa', run: () => { const id = activa(); if (id) closeWin(id); } },
  { keys: 'Ctrl+Alt+D', letra: 'd', desc: 'Mostrar u ocultar las ventanas', run: mostrarEscritorio },
  { keys: 'Ctrl+Alt+Izq / Der', desc: 'Cambiar de ventana' },
  { keys: 'Ctrl+Alt+Arriba', desc: 'Maximizar o restaurar la ventana activa' },
  { keys: 'Ctrl+Alt+Abajo', desc: 'Minimizar la ventana activa' },
  { keys: 'Ctrl+Esc o Super', desc: 'Abrir o cerrar la vista de Actividades' },
  { keys: 'Esc', desc: 'Cerrar la vista; si no, la ventana activa' },
  { keys: 'Flechas y Enter', desc: 'Moverse y abrir en la vista de Actividades' },
];
const LETRA = Object.fromEntries(ATAJOS.filter(a => a.letra).map(a => [a.letra, a]));
const abrirDeAtajo = a => (a.run ? a.run() : openWin(T(a.tpl)));

let superSola = false;
document.addEventListener('keydown', e => {
  if (document.getElementById('boot')) return;
  const k = e.key;
  if (k === 'Meta') { superSola = !e.ctrlKey && !e.altKey; return; }
  superSola = false;
  if (e.ctrlKey && e.altKey && !e.metaKey) {
    if (/^[a-z]$/i.test(k) && LETRA[k.toLowerCase()]) { e.preventDefault(); abrirDeAtajo(LETRA[k.toLowerCase()]); return; }
    if (k === 'ArrowLeft' || k === 'ArrowRight') { e.preventDefault(); ciclar(k === 'ArrowRight' ? 1 : -1); return; }
    if (k === 'ArrowUp') { e.preventDefault(); const id = activa(); if (id) maximizar(id); return; }
    if (k === 'ArrowDown') { e.preventDefault(); const id = activa(); if (id) minimizar(id); return; }
    return;
  }
  if (e.ctrlKey && k === 'Escape') { e.preventDefault(); toggleVista(); return; }
  if (k === 'Escape') {
    if (vistaActiva()) { cerrarVista(); return; }
    if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) return;
    const id = activa();
    if (id) closeWin(id);
  }
});
// La tecla Super (Windows o Cmd) pulsada sola abre la vista, como en GNOME.
document.addEventListener('keyup', e => {
  if (e.key === 'Meta' && superSola) { superSola = false; if (!document.getElementById('boot')) toggleVista(); }
});

APPS.atajos = body => {
  const tabla = document.createElement('table');
  tabla.className = 'atajos';
  tabla.innerHTML = '<thead><tr><th>tecla</th><th>acción</th></tr></thead>';
  const cuerpo = document.createElement('tbody');
  for (const a of ATAJOS) {
    const tr = document.createElement('tr');
    const td1 = document.createElement('td'), td2 = document.createElement('td');
    td1.textContent = a.keys; td2.textContent = a.desc;
    tr.append(td1, td2);
    cuerpo.append(tr);
  }
  tabla.append(cuerpo);
  body.append(
    Object.assign(document.createElement('p'), { className: 'muted', textContent: 'Funcionan en todo el escritorio. Ctrl+Alt evita conflictos con los atajos del navegador.' }),
    tabla);
};

$('#actividades').onclick = e => { e.stopPropagation(); toggleVista(); };
$('#atajos-btn').onclick = () => openWin(T('atajos'));
$('#reloj-btn').onclick = () => openWin(T('sistema'));
$('#pill-commits').onclick = () => openWin(T('actividad'));

// ---------- Barra superior: reloj, sesión y conexión ----------
const reloj = $('#reloj'), sesion = $('#sesion'), red = $('#red');
function tick() {
  const f = new Date().toLocaleDateString('es', { weekday: 'short', day: 'numeric', month: 'short' });
  reloj.textContent = f.replace('.', '') + '  ' + hora();
  sesion.textContent = dur(performance.now() / 1000 | 0);
}
function pintarConexion() {
  const en = navigator.onLine;
  red.querySelector('span').textContent = en ? 'en línea' : 'sin conexión';
  red.classList.toggle('off', !en);
}
addEventListener('online', pintarConexion);
addEventListener('offline', pintarConexion);
pintarConexion();
tick();
setInterval(tick, 1000);
pintarDock();

// Marca de Matthew OS en los puntos marcados con data-marca (barra, arranque).
document.querySelectorAll('[data-marca]').forEach(el => { el.innerHTML = MARCA; });

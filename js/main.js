// Matthew OS 2.0: gestor de ventanas, panel superior, barra de tareas, menú de inicio y atajos de teclado.
// Cada app se registra en su archivo (apps.js, programas.js, navegador.js…) como APPS.nombre = cuerpo => api.
const APPS = {};

// Iconos pixel-art de 16×16 con currentColor (toma el color de la tinta del tema).
const px = body => `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">${body}</svg>`;
const ICON = {
  doc: px('<rect x="3" y="1" width="10" height="14" fill="currentColor"/><rect x="4" y="2" width="8" height="12" fill="#F8FAFB"/><rect x="5" y="5" width="6" height="1" fill="#22726C"/><rect x="5" y="7" width="6" height="1" fill="#22726C"/><rect x="5" y="9" width="4" height="1" fill="#22726C"/>'),
  folder: px('<rect x="1" y="3" width="6" height="2" fill="currentColor"/><rect x="1" y="4" width="14" height="10" fill="currentColor"/><rect x="2" y="6" width="12" height="7" fill="#F0A357"/>'),
  pulse: px('<rect x="1" y="2" width="14" height="12" fill="currentColor"/><rect x="2" y="3" width="12" height="10" fill="#F8FAFB"/><rect x="3" y="9" width="2" height="2" fill="#22726C"/><rect x="5" y="7" width="2" height="4" fill="#22726C"/><rect x="7" y="5" width="2" height="6" fill="#F0A357"/><rect x="9" y="8" width="2" height="3" fill="#22726C"/><rect x="11" y="6" width="2" height="5" fill="#22726C"/>'),
  chip: px('<g fill="currentColor"><rect x="4" y="4" width="8" height="8"/><rect x="6" y="1" width="1" height="3"/><rect x="9" y="1" width="1" height="3"/><rect x="6" y="12" width="1" height="3"/><rect x="9" y="12" width="1" height="3"/><rect x="1" y="6" width="3" height="1"/><rect x="1" y="9" width="3" height="1"/><rect x="12" y="6" width="3" height="1"/><rect x="12" y="9" width="3" height="1"/></g><rect x="6" y="6" width="4" height="4" fill="#F0A357"/>'),
  pdf: px('<rect x="3" y="1" width="10" height="14" fill="currentColor"/><rect x="4" y="2" width="8" height="12" fill="#F8FAFB"/><rect x="2" y="8" width="12" height="5" fill="#F0A357"/><rect x="4" y="4" width="6" height="1" fill="#22726C"/><rect x="4" y="6" width="5" height="1" fill="#22726C"/>'),
  mail: px('<rect x="1" y="3" width="14" height="10" fill="currentColor"/><rect x="2" y="4" width="12" height="8" fill="#F8FAFB"/><rect x="4" y="6" width="3" height="3" fill="#22726C"/><rect x="9" y="6" width="4" height="1" fill="currentColor"/><rect x="9" y="8" width="3" height="1" fill="currentColor"/>'),
  terminal: px('<rect x="1" y="2" width="14" height="12" fill="currentColor"/><rect x="2" y="4" width="12" height="9" fill="#070C0E"/><rect x="3" y="6" width="1" height="1" fill="#F0A357"/><rect x="4" y="7" width="1" height="1" fill="#F0A357"/><rect x="3" y="8" width="1" height="1" fill="#F0A357"/><rect x="6" y="9" width="4" height="1" fill="#86D39B"/>'),
  mine: px('<g fill="currentColor"><rect x="5" y="5" width="6" height="6"/><rect x="7" y="2" width="2" height="3"/><rect x="7" y="11" width="2" height="3"/><rect x="2" y="7" width="3" height="2"/><rect x="11" y="7" width="3" height="2"/></g><rect x="6" y="6" width="1" height="1" fill="#F8FAFB"/>'),
  paint: px('<rect x="1" y="2" width="14" height="12" fill="currentColor"/><rect x="2" y="3" width="12" height="10" fill="#F8FAFB"/><rect x="3" y="4" width="4" height="4" fill="#22726C"/><rect x="8" y="4" width="4" height="4" fill="#F0A357"/><rect x="3" y="9" width="4" height="3" fill="#2E7D4F"/><rect x="8" y="9" width="4" height="3" fill="#FFB020"/>'),
  monitor: px('<rect x="1" y="2" width="14" height="10" fill="currentColor"/><rect x="2" y="3" width="12" height="8" fill="#22726C"/><rect x="6" y="12" width="4" height="2" fill="currentColor"/><rect x="4" y="14" width="8" height="1" fill="currentColor"/>'),
  globe: px('<rect x="1" y="3" width="14" height="10" fill="currentColor"/><rect x="2" y="4" width="12" height="8" fill="#22726C"/><rect x="4" y="5" width="4" height="3" fill="#86D39B"/><rect x="9" y="8" width="3" height="3" fill="#86D39B"/><rect x="5" y="13" width="6" height="1" fill="currentColor"/>'),
  calc: px('<rect x="2" y="1" width="12" height="14" fill="currentColor"/><rect x="3" y="2" width="10" height="4" fill="#2E7D4F"/><g fill="#F8FAFB"><rect x="3" y="8" width="2" height="2"/><rect x="7" y="8" width="2" height="2"/><rect x="3" y="11" width="2" height="2"/><rect x="7" y="11" width="2" height="2"/></g><rect x="11" y="8" width="2" height="5" fill="#F0A357"/>'),
  snake: px('<rect x="1" y="1" width="14" height="14" fill="currentColor"/><rect x="2" y="2" width="12" height="12" fill="#F8FAFB"/><rect x="2" y="7" width="4" height="2" fill="#22726C"/><rect x="6" y="7" width="2" height="2" fill="#22726C"/><rect x="8" y="5" width="2" height="2" fill="#22726C"/><rect x="11" y="10" width="2" height="2" fill="#F0A357"/>'),
};

// Marca del sistema: un sol con horizonte (es el mismo motivo del fondo).
const MARCA = '<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><rect width="16" height="16" fill="#1A1208"/><path d="M3 11a5 5 0 0 1 10 0z" fill="#F0A357"/><rect y="11" width="16" height="1" fill="#F0A357"/><rect y="13" width="16" height="1" fill="#F0A357"/></svg>';
const SVG = {
  min: '<svg viewBox="0 0 10 10"><rect x="1" y="7.5" width="8" height="1.2" fill="currentColor"/></svg>',
  max: '<svg viewBox="0 0 10 10"><rect x="1.5" y="1.5" width="7" height="7" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>',
  x: '<svg viewBox="0 0 10 10"><path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="currentColor" stroke-width="1.3"/></svg>',
};

const $ = s => document.querySelector(s);
const T = id => document.getElementById(id);
const desktop = $('#desktop'), tasks = $('#tasks'), menu = $('#menu'), startBtn = $('#start'), panelApp = $('#panel-app');
const templates = [...document.querySelectorAll('template')];
const touch = matchMedia('(pointer: coarse)').matches;
const open = new Map(); // id -> { win, task, api, t, geo? }
let z = 10, cascada = 0, minimizadasAlMostrar = [];

// Utilidades globales (las usan las apps).
const hora = () => new Date().toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' });
const dur = s => [s / 3600 | 0, (s % 3600) / 60 | 0, s % 60].map(n => String(n).padStart(2, '0')).join(':');

// Avisos breves en la esquina superior derecha.
function notificar(texto) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = texto;
  $('#avisos').append(t);
  setTimeout(() => t.remove(), 3600);
}

// ---------- Tema y efectos ----------
const TEMAS = ['noche', 'papel'];
function setTema(nombre) {
  if (!TEMAS.includes(nombre)) nombre = 'noche';
  document.body.dataset.theme = nombre;
  localStorage.setItem('mos-tema', nombre);
}
setTema(localStorage.getItem('mos-tema'));
function setCrt(on) {
  document.body.classList.toggle('crt', on);
  localStorage.setItem('mos-crt', on ? 'on' : 'off');
}
setCrt(localStorage.getItem('mos-crt') === 'on');
document.addEventListener('change', e => {
  if (e.target.name === 'tema') setTema(e.target.value);
  if (e.target.name === 'crt') setCrt(e.target.checked);
});

// ---------- Escritorio ----------
function makeIcon(t) {
  const b = document.createElement('button');
  b.className = 'icon';
  b.innerHTML = ICON[t.dataset.icon] + '<span></span>';
  b.querySelector('span').textContent = t.dataset.title;
  b.addEventListener('click', e => {
    document.querySelectorAll('.icon.sel').forEach(i => i.classList.remove('sel'));
    b.classList.add('sel');
    if (e.detail === 0 || touch) openWin(t);
  });
  b.addEventListener('dblclick', () => openWin(t));
  return b;
}
for (const t of templates) desktop.append(makeIcon(t));

// Flechas: mueven el foco entre iconos según su posición en pantalla.
const DIRS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
desktop.addEventListener('keydown', e => {
  const dir = DIRS[e.key];
  if (!dir) return;
  e.preventDefault();
  const iconos = [...desktop.querySelectorAll('.icon')];
  const act = document.activeElement;
  if (!iconos.includes(act)) return iconos[0]?.focus();
  const c = r => [r.left + r.width / 2, r.top + r.height / 2];
  const [cx, cy] = c(act.getBoundingClientRect());
  let mejor = null, dist = Infinity;
  for (const it of iconos) {
    if (it === act) continue;
    const [x, y] = c(it.getBoundingClientRect());
    const dx = x - cx, dy = y - cy;
    if (dir[0] && Math.sign(dx) !== dir[0]) continue;
    if (dir[1] && Math.sign(dy) !== dir[1]) continue;
    const d = Math.abs(dx) * (dir[0] ? 1 : 3) + Math.abs(dy) * (dir[1] ? 1 : 3); // en su eje cuenta menos
    if (d < dist) { dist = d; mejor = it; }
  }
  mejor?.focus();
});

// ---------- Ventanas ----------
function panelTitulo(texto) {
  panelApp.innerHTML = texto ? '<b></b>' : 'escritorio';
  if (texto) panelApp.querySelector('b').textContent = texto;
}

const activa = () => [...open].find(([, o]) => o.win.classList.contains('active') && !o.win.hidden)?.[0] ?? null;

function focusWin(id) {
  for (const [k, o] of open) {
    const on = k === id;
    o.win.classList.toggle('active', on);
    o.task.classList.toggle('on', on);
  }
  const o = open.get(id);
  if (o) { o.win.hidden = false; o.win.style.zIndex = ++z; panelTitulo(o.t.dataset.title); }
}

function openWin(t) {
  if (open.has(t.id)) { focusWin(t.id); return open.get(t.id); }

  const win = document.createElement('section');
  win.className = 'win';
  win.tabIndex = -1;
  win.setAttribute('aria-labelledby', 'h-' + t.id);
  win.innerHTML = `<header class="bar"><span class="bar-ico"></span><h2 id="h-${t.id}"></h2><div class="ctl"><button class="c-min" aria-label="Minimizar" title="Minimizar">${SVG.min}</button><button class="c-max" aria-label="Maximizar" title="Maximizar">${SVG.max}</button><button class="c-x" aria-label="Cerrar" title="Cerrar">${SVG.x}</button></div></header><div class="body"></div>`;
  win.querySelector('.bar-ico').innerHTML = ICON[t.dataset.icon] || '';
  win.querySelector('h2').textContent = t.dataset.title;
  win.querySelector('.body').append(t.content.cloneNode(true));
  if (t.dataset.app) win.classList.add('app-' + t.dataset.app);
  if (t.dataset.w) win.style.width = `min(${t.dataset.w}px, calc(100vw - 24px))`;
  document.body.append(win);
  // La app se crea con la ventana ya en el documento: sus temporizadores comprueban isConnected.
  const api = APPS[t.dataset.app]?.(win.querySelector('.body'));

  // Posición en cascada, a la derecha de las columnas de iconos (x 20–380).
  const n = cascada++ % 6;
  win.style.left = Math.max(8, Math.min(400 + n * 28, innerWidth - win.offsetWidth - 8)) + 'px';
  win.style.top = (48 + n * 28) + 'px';

  const task = document.createElement('button');
  task.className = 'task';
  task.innerHTML = ICON[t.dataset.icon] + '<span></span>';
  task.querySelector('span').textContent = t.dataset.title;
  task.onclick = () => {
    if (win.classList.contains('active') && !win.hidden) minimizar(t.id);
    else focusWin(t.id);
  };
  tasks.append(task);

  const o = { win, task, api, t };
  open.set(t.id, o);
  win.querySelector('.c-x').onclick = () => closeWin(t.id);
  win.querySelector('.c-min').onclick = () => minimizar(t.id);
  win.querySelector('.c-max').onclick = () => maximizar(t.id);
  win.querySelector('.bar').addEventListener('dblclick', e => { if (!e.target.closest('button')) maximizar(t.id); });
  win.addEventListener('pointerdown', () => focusWin(t.id));
  drag(win, win.querySelector('.bar'));
  focusWin(t.id);
  return o;
}

function minimizar(id) {
  const o = open.get(id);
  if (!o) return;
  o.win.hidden = true;
  o.win.classList.remove('active');
  o.task.classList.remove('on');
  if (!activa()) panelTitulo(null);
}

function maximizar(id) {
  const o = open.get(id);
  if (!o) return;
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
  const eraActiva = o.win.classList.contains('active');
  o.win.remove(); o.task.remove(); open.delete(id);
  if (eraActiva) {
    const otra = [...open.keys()].reverse().find(k => !open.get(k).win.hidden);
    if (otra) focusWin(otra); else panelTitulo(null);
  }
}

// Ctrl+Alt+← / → : cambia de ventana en orden de apertura.
function ciclar(dir) {
  const ids = [...open.keys()];
  if (!ids.length) return;
  const i = ids.indexOf(activa());
  focusWin(ids[(i + dir + ids.length) % ids.length]);
}

// Ctrl+Alt+D: muestra u oculta el escritorio (minimiza todo y lo restaura).
function mostrarEscritorio() {
  const visibles = [...open.keys()].filter(id => !open.get(id).win.hidden);
  if (visibles.length) { minimizadasAlMostrar = visibles; visibles.forEach(minimizar); }
  else { minimizadasAlMostrar.forEach(id => open.has(id) && focusWin(id)); minimizadasAlMostrar = []; }
}

// Arrastrar por la barra de título. No se arrastra si la ventana está maximizada o en pantalla pequeña.
function drag(win, handle) {
  handle.addEventListener('pointerdown', e => {
    if (e.target.closest('button') || innerWidth <= 600 || win.classList.contains('max')) return;
    const dx = e.clientX - win.offsetLeft, dy = e.clientY - win.offsetTop;
    handle.setPointerCapture(e.pointerId);
    const move = ev => {
      win.style.left = Math.min(Math.max(ev.clientX - dx, -win.offsetWidth + 80), innerWidth - 80) + 'px';
      win.style.top = Math.min(Math.max(ev.clientY - dy, 36), innerHeight - 80) + 'px';
    };
    handle.addEventListener('pointermove', move);
    handle.addEventListener('pointerup', () => handle.removeEventListener('pointermove', move), { once: true });
  });
}

// ---------- Atajos de teclado ----------
// Una sola lista: alimenta el teclado, el menú de inicio y la ventana atajos.txt.
// Ctrl+Alt + letra abre apps. Se evitan Ctrl+Alt+letra con AltGr porque en teclados latinos
// AltGr produce caracteres como @ o €, que no son letras ASCII.
const ATAJOS = [
  { keys: 'Ctrl+Alt+T', letra: 't', desc: 'Abrir terminal', tpl: 'terminal' },
  { keys: 'Ctrl+Alt+H', letra: 'h', desc: 'Abrir terminal y ejecutar hire (disponibilidad)', run: () => openWin(T('terminal')).api?.run('hire') },
  { keys: 'Ctrl+Alt+E', letra: 'e', desc: 'Abrir archivos', tpl: 'explorador' },
  { keys: 'Ctrl+Alt+B', letra: 'b', desc: 'Abrir navegador', tpl: 'navegador' },
  { keys: 'Ctrl+Alt+N', letra: 'n', desc: 'Abrir notas', tpl: 'notas' },
  { keys: 'Ctrl+Alt+C', letra: 'c', desc: 'Abrir calculadora', tpl: 'calculadora' },
  { keys: 'Ctrl+Alt+G', letra: 'g', desc: 'Abrir github.log (actividad y logros)', tpl: 'actividad' },
  { keys: 'Ctrl+Alt+M', letra: 'm', desc: 'Abrir monitor', tpl: 'monitor' },
  { keys: 'Ctrl+Alt+S', letra: 's', desc: 'Abrir sistema.cfg', tpl: 'sistema' },
  { keys: 'Ctrl+Alt+J', letra: 'j', desc: 'Abrir serpiente', tpl: 'serpiente' },
  { keys: 'Ctrl+Alt+K', letra: 'k', desc: 'Ver esta lista de atajos', tpl: 'atajos' },
  { keys: 'Ctrl+Alt+Q', letra: 'q', desc: 'Cerrar la ventana activa', run: () => { const id = activa(); if (id) closeWin(id); } },
  { keys: 'Ctrl+Alt+D', letra: 'd', desc: 'Mostrar u ocultar el escritorio', run: mostrarEscritorio },
  { keys: 'Ctrl+Alt+Izq / Der', desc: 'Cambiar de ventana' },
  { keys: 'Ctrl+Alt+Arriba', desc: 'Maximizar o restaurar la ventana activa' },
  { keys: 'Ctrl+Alt+Abajo', desc: 'Minimizar la ventana activa' },
  { keys: 'Ctrl+Esc', desc: 'Abrir o cerrar el menú de inicio' },
  { keys: 'Esc', desc: 'Cerrar el menú; si no, la ventana activa' },
  { keys: 'Flechas', desc: 'Moverse entre iconos del escritorio y en el menú' },
  { keys: 'Enter', desc: 'Abrir el icono seleccionado' },
];
const LETRA = Object.fromEntries(ATAJOS.filter(a => a.letra).map(a => [a.letra, a]));
const abrirDeAtajo = a => (a.run ? a.run() : openWin(T(a.tpl)));

document.addEventListener('keydown', e => {
  if (document.getElementById('boot')) return;
  const k = e.key;
  if (e.ctrlKey && e.altKey && !e.metaKey) {
    if (/^[a-z]$/i.test(k) && LETRA[k.toLowerCase()]) { e.preventDefault(); abrirDeAtajo(LETRA[k.toLowerCase()]); return; }
    if (k === 'ArrowLeft' || k === 'ArrowRight') { e.preventDefault(); ciclar(k === 'ArrowRight' ? 1 : -1); return; }
    if (k === 'ArrowUp') { e.preventDefault(); const id = activa(); if (id) maximizar(id); return; }
    if (k === 'ArrowDown') { e.preventDefault(); const id = activa(); if (id) minimizar(id); return; }
    return;
  }
  if (e.ctrlKey && k === 'Escape') { e.preventDefault(); toggleMenu(); return; }
  if (k === 'Escape') {
    if (!menu.hidden) { toggleMenu(false); startBtn.focus(); return; }
    if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) return;
    const id = activa();
    if (id) closeWin(id);
  }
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

// ---------- Menú de inicio y barra ----------
const GRUPOS = [
  ['Programas', ['navegador', 'explorador', 'terminal', 'notas', 'calculadora', 'serpiente', 'monitor', 'buscaminas', 'lienzo', 'actividad', 'sistema']],
  ['Documentos', ['sobre', 'habilidades', 'bitacora', 'proyectos', 'contacto', 'cv']],
  ['Ayuda', ['atajos']],
];
const HINT = Object.fromEntries(ATAJOS.filter(a => a.tpl).map(a => [a.tpl, a.keys]));
const grupos = $('#menu-grupos');
for (const [nombre, ids] of GRUPOS) {
  const titulo = document.createElement('div');
  titulo.className = 'menu-grupo';
  titulo.textContent = nombre;
  grupos.append(titulo);
  for (const id of ids) {
    const t = T(id);
    const b = document.createElement('button');
    b.className = 'item';
    b.setAttribute('role', 'menuitem');
    b.innerHTML = ICON[t.dataset.icon] + '<span class="t"></span>' + (HINT[id] ? '<kbd></kbd>' : '');
    b.querySelector('.t').textContent = t.dataset.title;
    if (HINT[id]) b.querySelector('kbd').textContent = HINT[id];
    b.onclick = () => { toggleMenu(false); openWin(t); };
    grupos.append(b);
  }
}
$('#reiniciar').onclick = () => { sessionStorage.removeItem('mos-arranque'); location.reload(); };

// Navegación del menú con flechas.
menu.addEventListener('keydown', e => {
  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
  e.preventDefault();
  const items = [...menu.querySelectorAll('button.item')];
  const i = items.indexOf(document.activeElement);
  const n = e.key === 'ArrowDown' ? i + 1 : i - 1;
  items[(n + items.length) % items.length]?.focus();
});

function toggleMenu(show = menu.hidden) {
  menu.hidden = !show;
  for (const b of [startBtn, $('#actividades')]) {
    b.classList.toggle('on', show);
    b.setAttribute('aria-expanded', String(show));
  }
  if (show) menu.querySelector('button.item')?.focus();
}
startBtn.onclick = e => { e.stopPropagation(); toggleMenu(); };
$('#actividades').onclick = e => { e.stopPropagation(); toggleMenu(); };
$('#atajos-btn').onclick = () => openWin(T('atajos'));
$('#pill-commits').onclick = () => openWin(T('actividad'));
document.addEventListener('pointerdown', e => {
  if (!menu.hidden && !menu.contains(e.target) && !e.target.closest('#start, #actividades')) toggleMenu(false);
});

// Lanzadores fijados en la barra (estilo Windows).
const PINS = [['terminal', 'Terminal'], ['navegador', 'Navegador'], ['explorador', 'Archivos'], ['notas', 'Notas']];
const pins = document.querySelector('.pins');
for (const [id, etiqueta] of PINS) {
  const b = document.createElement('button');
  b.className = 'pin';
  b.title = `${etiqueta} (${HINT[id] || ''})`;
  b.setAttribute('aria-label', etiqueta);
  b.innerHTML = ICON[T(id).dataset.icon];
  b.onclick = () => openWin(T(id));
  pins.append(b);
}
startBtn.querySelector('.start-mark').innerHTML = MARCA;
$('.menu-head .start-mark').innerHTML = MARCA;

// ---------- Reloj, sesión y conexión ----------
const reloj = $('#reloj'), fechaEl = $('#fecha'), uptime = $('#uptime'), conexion = $('#conexion');
function tick() {
  reloj.textContent = hora();
  fechaEl.textContent = new Date().toLocaleDateString('es', { weekday: 'short', day: 'numeric', month: 'short' });
  uptime.textContent = 'sesión ' + dur(performance.now() / 1000 | 0);
}
function pintarConexion() {
  conexion.textContent = navigator.onLine ? 'en línea' : 'sin conexión';
  conexion.classList.toggle('off', !navigator.onLine);
}
addEventListener('online', pintarConexion);
addEventListener('offline', pintarConexion);
pintarConexion();
tick();
setInterval(tick, 1000);

// Al entrar, abre "sobre-mi.md" para que el visitante no vea un escritorio vacío.
openWin(T('sobre'));

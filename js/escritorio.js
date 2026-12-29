// Escritorio: barra superior, dock, vista de Actividades, ventanas y atajos de teclado.
// Cada app se registra en su archivo como APPS.nombre = cuerpo => api (opcional).
const APPS = {};

const $ = s => document.querySelector(s);
const T = id => document.getElementById(id);
const escritorio = $('#escritorio'), dock = $('#dock'), vista = $('#vista'), rejilla = $('#rejilla'), buscar = $('#buscar');
// Las plantillas con data-oculta no aparecen en el dock ni en Actividades (el editor, por ejemplo, se abre desde archivos).
const templates = [...document.querySelectorAll('template')].filter(t => !t.hasAttribute('data-oculta'));
const open = new Map(); // id -> { win, api, t }
let z = 10, cascada = 0, minimizadasAlMostrar = [], selVista = 0;
const movil = () => innerWidth <= 760;
// Nombre de una ventana en el idioma actual (los nombres de archivo no cambian).
const tituloApp = t => (STR['app.' + t.id] ? tr('app.' + t.id) : t.dataset.title);

// Utilidades globales (las usan las apps).
const hora = () => new Date().toLocaleTimeString(LANG, { hour: '2-digit', minute: '2-digit' });
const dur = s => [s / 3600 | 0, (s % 3600) / 60 | 0, s % 60].map(n => String(n).padStart(2, '0')).join(':');
const normal = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

// Sonido de aviso: un tono corto con Web Audio. "Sonido" en el menú de estado lo apaga (mos-silencio).
let audio;
function sonar() {
  if (localStorage.getItem('mos-silencio')) return;
  try {
    audio ??= new AudioContext();
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
    o.frequency.setValueAtTime(880, t);
    o.frequency.exponentialRampToValueAtTime(1320, t + .08);
    g.gain.setValueAtTime(.0001, t);
    g.gain.exponentialRampToValueAtTime(.06, t + .02);
    g.gain.exponentialRampToValueAtTime(.0001, t + .25);
    o.connect(g).connect(audio.destination);
    o.start(t); o.stop(t + .26);
  } catch { /* sin Web Audio o sin permiso del navegador: el aviso se ve igual */ }
}

// Notificaciones: aparecen bajo la barra superior y desaparecen solas.
// accion (opcional): { texto, abrir } añade un botón que abre esa ventana; esas duran más.
function notificar(texto, accion) {
  const t = document.createElement('div');
  t.className = 'toast' + (accion ? ' con-accion' : '');
  t.append(Object.assign(document.createElement('span'), { textContent: texto }));
  if (accion) {
    const b = Object.assign(document.createElement('button'), { className: 'btn primario', textContent: accion.texto });
    b.onclick = () => { t.remove(); openWin(T(accion.abrir)); };
    const x = Object.assign(document.createElement('button'), { className: 'toast-x', textContent: '×', title: tr('toast.cerrar') });
    x.setAttribute('aria-label', tr('toast.cerrar'));
    x.onclick = () => t.remove();
    t.append(b, x);
  }
  $('#avisos').append(t);
  sonar();
  setTimeout(() => t.remove(), accion ? 12000 : 3800);
}

// Aviso de disponibilidad: una vez por sesión, al terminar el arranque.
function avisoPracticas() {
  if (sessionStorage.getItem('mos-aviso')) return;
  sessionStorage.setItem('mos-aviso', '1');
  notificar(tr('aviso.disponible'), { texto: tr('aviso.contactar'), abrir: 'formulario' });
  pistaInicio();
}
// Pista de la terminal: una sola vez por navegador, unos segundos después del aviso.
function pistaInicio() {
  if (localStorage.getItem('mos-pista')) return;
  localStorage.setItem('mos-pista', '1');
  setTimeout(() => notificar(tr('aviso.pista'), { texto: tr('aviso.pista.abrir'), abrir: 'terminal' }), 6000);
}

// ---------- Tema y color de acento (Ajustes) ----------
const TEMAS = ['oscuro', 'claro', 'clasico'];
const ACENTOS = ['naranja', 'azul', 'verde', 'morado'];
// Fondos: "acento" sigue al color de acento; los demás son fijos (css/tema.css, body[data-fondo]).
const FONDOS = [['acento', 'Del color de acento'], ['noche', 'Noche'], ['bosque', 'Bosque'], ['arena', 'Arena']];
// Marca la opción elegida en las ventanas de Ajustes abiertas (el tema también cambia desde el menú de estado).
const marcar = (name, valor) => document.querySelectorAll(`[name=${name}][value="${valor}"]`).forEach(r => { r.checked = true; });
function setTema(nombre) {
  if (!TEMAS.includes(nombre)) nombre = 'oscuro';
  document.body.dataset.theme = nombre;
  localStorage.setItem('mos-tema', nombre);
  marcar('tema', nombre);
}
function setFondo(nombre) {
  if (!FONDOS.some(([v]) => v === nombre)) nombre = 'acento';
  document.body.dataset.fondo = nombre;
  localStorage.setItem('mos-fondo', nombre);
  marcar('fondo', nombre);
}
const siguienteFondo = () => {
  const i = FONDOS.findIndex(([v]) => v === document.body.dataset.fondo);
  setFondo(FONDOS[(i + 1) % FONDOS.length][0]);
};
function setAcento(nombre) {
  if (!ACENTOS.includes(nombre)) nombre = 'naranja';
  document.body.dataset.accent = nombre;
  localStorage.setItem('mos-acento', nombre);
}
setTema(localStorage.getItem('mos-tema'));
setAcento(localStorage.getItem('mos-acento'));
setFondo(localStorage.getItem('mos-fondo'));
document.addEventListener('change', e => {
  if (e.target.name === 'fondo') setFondo(e.target.value);
  if (e.target.name === 'tema') setTema(e.target.value);
  if (e.target.name === 'acento') setAcento(e.target.value);
});

// ---------- Ventanas ----------
const activa = () => [...open].find(([, o]) => o.win.classList.contains('activa') && !o.win.hidden)?.[0] ?? null;

function focusWin(id) {
  // En móvil se ve una ventana a la vez: las demás se ocultan (siguen abiertas en el dock) para no encimarse.
  for (const [k, o] of open) {
    o.win.classList.toggle('activa', k === id);
    if (movil() && k !== id) o.win.hidden = true;
  }
  const o = open.get(id);
  if (o) { o.win.hidden = false; o.win.style.zIndex = ++z; }
  $('#app-activa').textContent = o ? tituloApp(o.t) : tr('top.escritorio');
  pintarDock();
}

// Primera posición en cuadrícula donde la ventana nueva no tapa a ninguna abierta (deja 8 px de separación).
// Si no hay hueco libre, elige la posición con menos solape: el borde derecho o la cuadrícula, lo que tape menos.
function hueco(win) {
  const w = win.offsetWidth, h = win.offsetHeight;
  const ocupadas = [...open.values()].filter(o => !o.win.hidden).map(o => o.win.getBoundingClientRect());
  const x0 = 96, y0 = 52, paso = 40, margen = 8;
  const xMax = Math.max(x0, innerWidth - w - 16), yMax = Math.max(y0, innerHeight - h - 90);
  const candidatos = [];
  for (let y = y0; y <= yMax; y += paso) for (let x = x0; x <= xMax; x += paso) candidatos.push({ x, y });
  candidatos.push({ x: xMax, y: y0 });
  const solape = (x, y) => ocupadas.reduce((area, r) => {
    const ax = Math.min(x + w, r.right + margen) - Math.max(x, r.left - margen);
    const ay = Math.min(y + h, r.bottom + margen) - Math.max(y, r.top - margen);
    return ax > 0 && ay > 0 ? area + ax * ay : area;
  }, 0);
  let mejor = null, menor = Infinity;
  for (const c of candidatos) {
    const s = solape(c.x, c.y);
    if (s === 0) return c;
    if (s < menor) { menor = s; mejor = c; }
  }
  return mejor || { x: x0, y: y0 };
}

function openWin(t) {
  if (open.has(t.id)) { focusWin(t.id); return open.get(t.id); }

  const win = document.createElement('section');
  win.className = 'win';
  win.tabIndex = -1;
  win.setAttribute('aria-labelledby', 'h-' + t.id);
  win.innerHTML = `<header class="win-cab"><span class="win-ico"></span><h2 id="h-${t.id}"></h2><div class="win-ctl"><button class="c-min" aria-label="Minimizar" title="Minimizar">${SVG.min}</button><button class="c-max" aria-label="Maximizar" title="Maximizar">${SVG.max}</button><button class="c-x" aria-label="Cerrar" title="Cerrar">${SVG.x}</button></div></header><div class="win-cuerpo"></div>`;
  win.querySelector('.win-ico').innerHTML = ICONO(t.dataset.icon);
  win.querySelector('h2').textContent = tituloApp(t);
  win.querySelector('.win-cuerpo').append(t.content.cloneNode(true));
  if (t.dataset.app) win.classList.add('app-' + t.dataset.app);
  if (t.dataset.w && !movil()) win.style.width = `min(${t.dataset.w}px, calc(100vw - 120px))`;
  document.body.append(win);
  // La app se crea con la ventana ya en el documento: sus temporizadores comprueban isConnected.
  const api = APPS[t.dataset.app]?.(win.querySelector('.win-cuerpo'));
  traducir(win);

  // Un hueco libre para la ventana nueva (no tapa a las abiertas si hay espacio). En móvil ocupa la pantalla.
  if (!movil()) {
    const p = hueco(win);
    win.style.left = p.x + 'px';
    win.style.top = p.y + 'px';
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
  if (!activa()) $('#app-activa').textContent = tr('top.escritorio');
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

// Ajusta la ventana activa a media pantalla (izquierda o derecha). Otra vez en el mismo lado la restaura.
function ajustar(id, lado) {
  const o = open.get(id);
  if (!o || movil()) return;
  const w = o.win;
  const margen = 96, hueco = 8;
  const mitad = (innerWidth - margen - 16 - hueco) / 2;
  if (w.dataset.lado === lado) {
    w.classList.remove('ajustada'); delete w.dataset.lado;
    Object.assign(w.style, o.geo || {});
    return;
  }
  if (!w.dataset.lado) o.geo = { left: w.style.left, top: w.style.top, width: w.style.width };
  w.classList.remove('max');
  w.classList.add('ajustada');
  w.dataset.lado = lado;
  w.style.left = (lado === 'izq' ? margen : margen + mitad + hueco) + 'px';
  w.style.width = mitad + 'px';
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
    else $('#app-activa').textContent = tr('top.escritorio');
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

// Escritorio al cargar: sobre-mi.md y el centro de software. Los archivos se abren a mano o desde la terminal.
function abrirInicio() {
  openWin(T('sobre'));
  if (!movil()) openWin(T('proyectos')); // en móvil solo sobre-mí: el centro se abre desde el dock
}

// Restablecer escritorio (ventana atajos.txt): cierra todo, vuelve al tema y acento por defecto y reabre el inicio.
function restablecerEscritorio() {
  [...open.keys()].forEach(closeWin);
  ['mos-tema', 'mos-acento', 'mos-fondo'].forEach(k => localStorage.removeItem(k));
  setTema('oscuro');
  setAcento('naranja');
  setFondo('acento');
  minimizadasAlMostrar = [];
  abrirInicio();
}

// ---------- Dock ----------
// Fijadas a la izquierda; las apps abiertas que no están fijadas se suman al final con un punto.
const FIJADAS = ['sobre', 'proyectos', 'terminal', 'navegador', 'explorador', 'actividad', 'notas'];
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
    b.setAttribute('aria-label', tituloApp(t) + (o ? ' ' + tr('dock.abierta') : ''));
    b.title = tituloApp(t);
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
// Botón «Buscar» de la barra superior: el mismo efecto que Ctrl+K.
$('#buscar-top').addEventListener('click', toggleVista);

// Botones dentro de las ventanas (p. ej. "Ver proyectos") que abren otra ventana.
document.addEventListener('click', e => { const b = e.target.closest('[data-abrir]'); if (b && T(b.dataset.abrir)) openWin(T(b.dataset.abrir)); });

// Resultados de la vista: apps siempre; proyectos solo al buscar (por nombre, stack o descripción).
let visibles = [];
function filtrar() {
  const q = normal(buscar.value.trim());
  const apps = templates.filter(t => !q || normal(`${tituloApp(t)} ${t.dataset.title}`).includes(q))
    .map(t => ({ titulo: tituloApp(t), icon: t.dataset.icon, abrir: () => openWin(t) }));
  const proyectos = !q ? [] : PROYECTOS.filter(p => normal(`${p.nombre} ${p.stack} ${p.desc}`).includes(q))
    .map(p => ({ titulo: nombreDe(p), icon: p.icon, nota: tr('vista.proyecto'), abrir: () => abrirProyecto(p.id) }));
  visibles = [...apps, ...proyectos];
  selVista = 0;
  rejilla.replaceChildren(...visibles.map((r, i) => {
    const b = document.createElement('button');
    b.className = 'tile';
    b.setAttribute('role', 'option');
    b.dataset.i = i;
    b.innerHTML = ICONO(r.icon) + '<span></span>' + (r.nota ? '<small></small>' : '');
    b.querySelector('span').textContent = r.titulo;
    if (r.nota) b.querySelector('small').textContent = r.nota;
    b.onclick = () => { cerrarVista(); r.abrir(); };
    return b;
  }));
  if (!visibles.length) rejilla.append(Object.assign(document.createElement('p'), { className: 'muted', textContent: tr('vista.nada') }));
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
  if (e.key === 'Enter') { e.preventDefault(); const r = visibles[selVista]; cerrarVista(); r.abrir(); }
});
vista.addEventListener('click', e => { if (e.target === vista) cerrarVista(); });

// ---------- Atajos de teclado ----------
// Una sola lista: alimenta el teclado, la vista de Actividades y la ventana atajos.txt.
// Ctrl+Alt + letra abre apps. Se usa Ctrl+Alt porque AltGr en teclados latinos produce caracteres
// que no son letras ASCII, así que no choca con las letras que usamos aquí.
// desc es una clave de js/i18n.js (atajo.*): se traduce al mostrarla.
const ATAJOS = [
  { keys: 'Ctrl+Alt+T', letra: 't', desc: 'atajo.terminal', tpl: 'terminal' },
  { keys: 'Ctrl+Alt+H', letra: 'h', desc: 'atajo.hire', run: () => openWin(T('terminal')).api?.run('hire') },
  { keys: 'Ctrl+Alt+E', letra: 'e', desc: 'atajo.archivos', tpl: 'explorador' },
  { keys: 'Ctrl+Alt+B', letra: 'b', desc: 'atajo.navegador', tpl: 'navegador' },
  { keys: 'Ctrl+Alt+N', letra: 'n', desc: 'atajo.notas', tpl: 'notas' },
  { keys: 'Ctrl+Alt+C', letra: 'c', desc: 'atajo.calculadora', tpl: 'calculadora' },
  { keys: 'Ctrl+Alt+G', letra: 'g', desc: 'atajo.github', tpl: 'actividad' },
  { keys: 'Ctrl+Alt+M', letra: 'm', desc: 'atajo.monitor', tpl: 'monitor' },
  { keys: 'Ctrl+Alt+S', letra: 's', desc: 'atajo.ajustes', tpl: 'sistema' },
  { keys: 'Ctrl+Alt+J', letra: 'j', desc: 'atajo.serpiente', tpl: 'serpiente' },
  { keys: 'Ctrl+Alt+K', letra: 'k', desc: 'atajo.atajos', tpl: 'atajos' },
  { keys: 'Ctrl+Alt+Q', letra: 'q', desc: 'atajo.cerrar', run: () => { const id = activa(); if (id) closeWin(id); } },
  { keys: 'Ctrl+Alt+D', letra: 'd', desc: 'atajo.mostrar', run: mostrarEscritorio },
  { keys: 'Ctrl+Alt+←/→', desc: 'atajo.cambiar' },
  { keys: 'Ctrl+Alt+↑', desc: 'atajo.maximizar' },
  { keys: 'Ctrl+Alt+↓', desc: 'atajo.minimizar' },
  { keys: 'Ctrl+Esc / Super / Ctrl+K', desc: 'atajo.vista' },
  { keys: 'Ctrl+Alt+Shift+←/→', desc: 'atajo.ajustar' },
  { keys: 'Esc', desc: 'atajo.esc' },
  { keys: '@atajo.k.flechas', desc: 'atajo.flechas' },
];
const LETRA = Object.fromEntries(ATAJOS.filter(a => a.letra).map(a => [a.letra, a]));
const abrirDeAtajo = a => (a.run ? a.run() : openWin(T(a.tpl)));

let superSola = false;
document.addEventListener('keydown', e => {
  if (document.getElementById('boot')) return;
  const k = e.key;
  if (k === 'Meta') { superSola = !e.ctrlKey && !e.altKey; return; }
  superSola = false;
  if (e.ctrlKey && !e.altKey && !e.metaKey && k.toLowerCase() === 'k') { e.preventDefault(); toggleVista(); return; }
  if (e.ctrlKey && e.altKey && e.shiftKey && !e.metaKey && (k === 'ArrowLeft' || k === 'ArrowRight')) {
    e.preventDefault(); const id = activa(); if (id) ajustar(id, k === 'ArrowLeft' ? 'izq' : 'der'); return;
  }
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
  tabla.innerHTML = '<thead><tr><th data-i18n="atajos.tecla">tecla</th><th data-i18n="atajos.accion">acción</th></tr></thead>';
  const cuerpo = document.createElement('tbody');
  for (const a of ATAJOS) {
    const fila = document.createElement('tr');
    const td1 = document.createElement('td'), td2 = document.createElement('td');
    td1.textContent = a.keys.startsWith('@') ? tr(a.keys.slice(1)) : a.keys; td2.dataset.i18n = a.desc;
    fila.append(td1, td2);
    cuerpo.append(fila);
  }
  tabla.append(cuerpo);
  const reiniciar = Object.assign(document.createElement('button'), { className: 'btn' });
  reiniciar.dataset.i18n = 'atajos.reiniciar';
  reiniciar.dataset.i18nAttr = 'title:atajos.reiniciar.title';
  reiniciar.onclick = restablecerEscritorio;
  const nota = Object.assign(document.createElement('p'), { className: 'muted' });
  nota.dataset.i18n = 'atajos.nota';
  const acciones = Object.assign(document.createElement('p'), { className: 'acciones' });
  acciones.append(reiniciar);
  body.append(nota, tabla, acciones);
};

$('#actividades').onclick = e => { e.stopPropagation(); toggleVista(); };
$('#atajos-btn').onclick = () => openWin(T('atajos'));
$('#pill-commits').onclick = () => openWin(T('actividad'));

// ---------- Barra superior: reloj (el calendario y el menú de estado están en js/barra.js) ----------
const reloj = $('#reloj');
function tick() {
  const f = new Date().toLocaleDateString(LANG, { weekday: 'short', day: 'numeric', month: 'short' });
  reloj.textContent = f.replace('.', '') + '  ' + hora();
}
tick();
setInterval(tick, 1000);
pintarDock();

// Marca de Matthew Garay OS en los puntos marcados con data-marca (barra, arranque).
document.querySelectorAll('[data-marca]').forEach(el => { el.innerHTML = MARCA; });

// ---------- Ventanas al achicar la pantalla ----------
// Si la ventana del navegador se achica y las ventanas quedan fuera del área visible o encimadas,
// se acomodan en cuadrícula dentro de la pantalla. Al agrandarla no se tocan.
function reacomodar() {
  if (movil()) return;
  const abiertas = [...open.values()].filter(o => !o.win.hidden && !o.win.classList.contains('max'));
  if (!abiertas.length) return;
  const x0 = 88, y0 = 52, x1 = innerWidth - 12, y1 = innerHeight - 12;
  const fuera = abiertas.some(o => {
    const r = o.win.getBoundingClientRect();
    return r.right > x1 || r.bottom > y1 || r.left < x0 - 4 || r.top < y0 - 4;
  });
  const encimadas = abiertas.some((a, i) => abiertas.slice(i + 1).some(b => {
    const p = a.win.getBoundingClientRect(), q = b.win.getBoundingClientRect();
    return Math.min(p.right, q.right) - Math.max(p.left, q.left) > 40 && Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top) > 40;
  }));
  if (!fuera && !encimadas) return;
  const n = abiertas.length;
  const cols = Math.max(1, Math.min(n, Math.floor((x1 - x0) / 340)));
  const filas = Math.ceil(n / cols);
  const cw = (x1 - x0) / cols, ch = (y1 - y0) / filas;
  abiertas.forEach((o, i) => {
    const w = o.win;
    w.style.left = (x0 + (i % cols) * cw + 6) + 'px';
    w.style.top = (y0 + Math.floor(i / cols) * ch + 6) + 'px';
    w.style.width = (cw - 12) + 'px';
    w.style.height = (ch - 12) + 'px';
  });
}
let vistaAncho = innerWidth, vistaAlto = innerHeight, temporizadorRedim = 0;
addEventListener('resize', () => {
  const encogio = innerWidth < vistaAncho || innerHeight < vistaAlto;
  vistaAncho = innerWidth; vistaAlto = innerHeight;
  clearTimeout(temporizadorRedim);
  if (encogio) temporizadorRedim = setTimeout(reacomodar, 150);
});

// ---------- Cambio de idioma: títulos, barra, dock, vista y las apps que dibujan texto con JavaScript ----------
alCambiarIdioma(() => {
  for (const o of open.values()) {
    o.win.querySelector('h2').textContent = tituloApp(o.t);
    o.api?.idioma?.();
  }
  pintarDock();
  const id = activa();
  $('#app-activa').textContent = id ? tituloApp(open.get(id).t) : tr('top.escritorio');
  if (vistaActiva()) filtrar();
});

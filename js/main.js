// Iconos pixel-art 16×16 dibujados con rectángulos; se ven a 48×48 sin suavizado.
const px = body => `<svg viewBox="0 0 16 16" width="48" height="48" shape-rendering="crispEdges" aria-hidden="true">${body}</svg>`;
const ICONS = {
  doc: px('<rect x="3" y="1" width="10" height="14" fill="#000"/><rect x="4" y="2" width="8" height="12" fill="#fff"/><rect x="10" y="1" width="3" height="3" fill="#c0c0c0"/><rect x="5" y="5" width="6" height="1" fill="#808080"/><rect x="5" y="7" width="6" height="1" fill="#808080"/><rect x="5" y="9" width="6" height="1" fill="#808080"/><rect x="5" y="11" width="4" height="1" fill="#808080"/>'),
  folder: px('<rect x="1" y="3" width="6" height="2" fill="#b8962e"/><rect x="1" y="4" width="14" height="10" fill="#b8962e"/><rect x="2" y="6" width="13" height="8" fill="#f5d76e"/><rect x="2" y="6" width="13" height="1" fill="#fff3b0"/>'),
  pdf: px('<rect x="3" y="1" width="10" height="14" fill="#000"/><rect x="4" y="2" width="8" height="12" fill="#fff"/><rect x="10" y="1" width="3" height="3" fill="#c0c0c0"/><rect x="2" y="8" width="12" height="5" fill="#c00"/><rect x="3" y="9" width="2" height="3" fill="#fff"/><rect x="6" y="9" width="2" height="3" fill="#fff"/><rect x="9" y="9" width="3" height="1" fill="#fff"/><rect x="9" y="10" width="1" height="2" fill="#fff"/>'),
  mail: px('<rect x="1" y="3" width="14" height="10" fill="#000"/><rect x="2" y="4" width="12" height="8" fill="#fff"/><rect x="2" y="4" width="2" height="1" fill="#000"/><rect x="4" y="5" width="2" height="1" fill="#000"/><rect x="6" y="6" width="4" height="1" fill="#000"/><rect x="10" y="5" width="2" height="1" fill="#000"/><rect x="12" y="4" width="2" height="1" fill="#000"/><rect x="11" y="9" width="3" height="3" fill="#c00"/>'),
  pc: px('<rect x="2" y="1" width="12" height="10" fill="#000"/><rect x="3" y="2" width="10" height="8" fill="#c0c0c0"/><rect x="4" y="3" width="8" height="6" fill="#008080"/><rect x="6" y="11" width="4" height="2" fill="#808080"/><rect x="2" y="13" width="12" height="2" fill="#c0c0c0"/><rect x="2" y="14" width="12" height="1" fill="#808080"/>'),
  browser: px('<rect x="5" y="1" width="6" height="14" fill="#2a5db0"/><rect x="3" y="2" width="10" height="12" fill="#2a5db0"/><rect x="1" y="5" width="14" height="6" fill="#2a5db0"/><rect x="2" y="3" width="12" height="10" fill="#2a5db0"/><rect x="4" y="4" width="3" height="3" fill="#3b3"/><rect x="9" y="8" width="4" height="3" fill="#3b3"/><rect x="5" y="10" width="2" height="2" fill="#3b3"/><rect x="1" y="7" width="14" height="1" fill="#9cf"/><rect x="7" y="1" width="1" height="14" fill="#9cf"/>'),
  trash: px('<rect x="3" y="2" width="10" height="2" fill="#808080"/><rect x="6" y="1" width="4" height="1" fill="#808080"/><rect x="4" y="4" width="8" height="11" fill="#000"/><rect x="5" y="4" width="6" height="10" fill="#c0c0c0"/><rect x="6" y="6" width="1" height="7" fill="#808080"/><rect x="9" y="6" width="1" height="7" fill="#808080"/>'),
  terminal: px('<rect x="1" y="2" width="14" height="12" fill="#c0c0c0"/><rect x="1" y="2" width="14" height="2" fill="#000080"/><rect x="2" y="5" width="12" height="8" fill="#000"/><rect x="3" y="7" width="1" height="1" fill="#3f3"/><rect x="4" y="8" width="1" height="1" fill="#3f3"/><rect x="3" y="9" width="1" height="1" fill="#3f3"/><rect x="6" y="10" width="3" height="1" fill="#3f3"/>'),
  mine: px('<rect x="7" y="1" width="2" height="14" fill="#000"/><rect x="1" y="7" width="14" height="2" fill="#000"/><rect x="5" y="3" width="6" height="10" fill="#000"/><rect x="3" y="5" width="10" height="6" fill="#000"/><rect x="3" y="3" width="2" height="2" fill="#000"/><rect x="11" y="3" width="2" height="2" fill="#000"/><rect x="3" y="11" width="2" height="2" fill="#000"/><rect x="11" y="11" width="2" height="2" fill="#000"/><rect x="5" y="5" width="2" height="2" fill="#fff"/>'),
  paint: px('<rect x="1" y="3" width="11" height="11" fill="#000"/><rect x="2" y="4" width="9" height="9" fill="#fff"/><rect x="3" y="5" width="3" height="3" fill="#e33"/><rect x="7" y="5" width="3" height="3" fill="#36e"/><rect x="3" y="9" width="3" height="3" fill="#3b3"/><rect x="7" y="9" width="3" height="3" fill="#ec3"/><rect x="13" y="1" width="2" height="8" fill="#8b5a2b"/><rect x="13" y="9" width="2" height="2" fill="#c0c0c0"/><rect x="13" y="11" width="2" height="3" fill="#000"/>'),
  dll: px('<rect x="3" y="1" width="10" height="14" fill="#000"/><rect x="4" y="2" width="8" height="12" fill="#fff"/><rect x="10" y="1" width="3" height="3" fill="#c0c0c0"/><rect x="6" y="6" width="4" height="4" fill="#808080"/><rect x="7" y="5" width="2" height="6" fill="#808080"/><rect x="5" y="7" width="6" height="2" fill="#808080"/><rect x="7" y="7" width="2" height="2" fill="#fff"/>'),
};
const templates = document.querySelectorAll('template');
const desktop = document.getElementById('desktop');
const tasks = document.getElementById('tasks');
const menu = document.getElementById('menu');
const startBtn = document.getElementById('start');
const touch = matchMedia('(pointer: coarse)').matches;
const open = new Map(); // id -> {win, task}
let z = 10, offset = 0;

function makeIcon(t) {
  const b = document.createElement('button');
  b.className = 'icon';
  b.innerHTML = ICONS[t.dataset.icon] + '<span></span>';
  b.querySelector('span').textContent = t.dataset.title;
  // Ratón: un clic selecciona, doble clic abre. Teclado (detail 0) o táctil: abre directo.
  b.addEventListener('click', e => {
    if (b.justDragged) return void (b.justDragged = false);
    document.querySelectorAll('.icon.sel').forEach(i => i.classList.remove('sel'));
    b.classList.add('sel');
    if (e.detail === 0 || touch) openWin(t);
  });
  b.addEventListener('dblclick', () => openWin(t));
  return b;
}

// Escritorio: cada icono ocupa una celda de la cuadrícula. Se arrastra a otra celda
// (si está ocupada, intercambian sitio) y las posiciones se guardan en localStorage.
const CELL = 104; // 96px de celda + 8px de hueco, igual que #desktop en el CSS
const POS_KEY = 'mos-iconos';
let pos = {};
try { pos = JSON.parse(localStorage.getItem(POS_KEY)) || {}; } catch {}
const desktopRows = () => Math.max(1, Math.floor((desktop.clientHeight - 24) / CELL));
const cellOf = b => [+b.style.gridColumnStart - 1, +b.style.gridRowStart - 1];
const place = (b, [c, r]) => { b.style.gridColumn = c + 1; b.style.gridRow = r + 1; };

function layoutIcons() {
  const rows = desktopRows(), used = new Set(), pending = [];
  for (const b of desktop.children) {
    const p = pos[b.dataset.id];
    // Una posición guardada solo vale si cabe en la pantalla actual y está libre.
    if (Array.isArray(p) && p[0] >= 0 && p[1] >= 0 && p[1] < rows && !used.has(p.join())) { place(b, p); used.add(p.join()); }
    else pending.push(b);
  }
  for (let i = 0; pending.length; i++) {
    const cell = [Math.floor(i / rows), i % rows];
    if (!used.has(cell.join())) place(pending.shift(), cell);
  }
}

function dragIcon(b) {
  b.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    const x0 = e.clientX, y0 = e.clientY;
    let moved = false;
    b.setPointerCapture(e.pointerId);
    const move = ev => {
      if (!moved && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 6) return;
      moved = true;
      b.classList.add('dragging');
      b.style.transform = `translate(${ev.clientX - x0}px, ${ev.clientY - y0}px)`;
    };
    b.addEventListener('pointermove', move);
    b.addEventListener('pointerup', ev => {
      b.removeEventListener('pointermove', move);
      b.classList.remove('dragging');
      b.style.transform = '';
      if (!moved) return;
      b.justDragged = true; // evita que el clic que sigue al soltar abra la ventana
      const r = desktop.getBoundingClientRect();
      const cell = [
        Math.max(0, Math.floor((ev.clientX - r.left - 16) / CELL)),
        Math.min(desktopRows() - 1, Math.max(0, Math.floor((ev.clientY - r.top - 24) / CELL))),
      ];
      const other = [...desktop.children].find(o => o !== b && cellOf(o).join() === cell.join());
      if (other) place(other, cellOf(b));
      place(b, cell);
      for (const o of desktop.children) pos[o.dataset.id] = cellOf(o);
      localStorage.setItem(POS_KEY, JSON.stringify(pos));
    }, { once: true });
  });
}

for (const t of templates) {
  if (!('hidden' in t.dataset)) {
    const b = makeIcon(t);
    b.dataset.id = t.id;
    dragIcon(b);
    desktop.append(b);
  }

  const li = document.createElement('li');
  li.innerHTML = '<button class="btn" role="menuitem"></button>';
  li.firstChild.textContent = t.dataset.title;
  li.firstChild.onclick = () => { toggleMenu(false); openWin(t); };
  document.getElementById('menu-items').append(li);
}
layoutIcons();
addEventListener('resize', layoutIcons);

// "Reiniciar" vuelve a mostrar la secuencia de arranque.
{
  const li = document.createElement('li');
  li.className = 'sep';
  li.innerHTML = '<button class="btn" role="menuitem">Reiniciar…</button>';
  li.firstChild.onclick = () => { localStorage.removeItem('mos-intro-vista'); location.reload(); };
  document.getElementById('menu-items').append(li);
}

function focusWin(id) {
  for (const [k, o] of open) {
    o.win.classList.toggle('active', k === id);
    o.task.classList.toggle('on', k === id);
  }
  const o = open.get(id);
  if (o) { o.win.hidden = false; o.win.style.zIndex = ++z; }
}

function openWin(t) {
  if (open.has(t.id)) { focusWin(t.id); return open.get(t.id); }
  const win = document.createElement('section');
  win.className = 'win raised';
  win.setAttribute('aria-labelledby', 'h-' + t.id);
  win.innerHTML = `<div class="bar"><h2 id="h-${t.id}"></h2><button class="btn raised x" aria-label="Cerrar">×</button></div><div class="body"></div>`;
  win.querySelector('h2').textContent = t.dataset.title;
  win.querySelector('.body').append(t.content.cloneNode(true));
  if (t.dataset.app) win.classList.add('app-' + t.dataset.app);
  const api = APPS[t.dataset.app]?.(win.querySelector('.body'));
  win.querySelector('.x').onclick = () => closeWin(t.id);
  win.addEventListener('pointerdown', () => focusWin(t.id));
  drag(win, win.querySelector('.bar'));

  const task = document.createElement('button');
  task.className = 'btn raised';
  task.textContent = t.dataset.title;
  task.onclick = () => {
    const active = win.classList.contains('active') && !win.hidden;
    if (active) { win.hidden = true; win.classList.remove('active'); task.classList.remove('on'); }
    else focusWin(t.id);
  };
  tasks.append(task);
  document.body.append(win);
  // Se coloca tras añadirla para conocer su ancho y no salirse por la derecha.
  win.style.left = Math.max(8, Math.min(140 + offset, innerWidth - win.offsetWidth - 8)) + 'px';
  win.style.top = 40 + offset + 'px';
  offset = (offset + 28) % 140;
  open.set(t.id, { win, task, api });
  focusWin(t.id);
  win.querySelector('.x').focus();
  return open.get(t.id);
}

const APPS = {
  // Explorador de archivos: muestra los elementos del escritorio.
  explorer(body) {
    body.innerHTML = '<div class="ex-bar sunken">C:\\Usuarios\\Matthew\\Escritorio</div><div class="ex-grid"></div><div class="ex-status"></div><button class="btn raised ex-props">Propiedades del sistema</button>';
    body.querySelector('.ex-props').onclick = () => openWin(document.getElementById('sistema'));
    const items = [...templates].filter(t => !('hidden' in t.dataset) && t.id !== 'mipc');
    body.querySelector('.ex-grid').append(...items.map(makeIcon));
    body.querySelector('.ex-status').textContent = items.length + ' elementos';
  },

  // Propiedades del sistema: datos reales del equipo de quien visita.
  system(body) {
    const ua = navigator.userAgent;
    const browser = [['Edge', /Edg\//], ['Opera', /OPR\//], ['Chrome', /Chrome\//], ['Firefox', /Firefox\//], ['Safari', /Safari\//]]
      .find(([, re]) => re.test(ua))?.[0] || 'Desconocido';
    const os = [['Android', /Android/], ['iOS', /iPhone|iPad/], ['Windows', /Windows/], ['macOS', /Mac OS/], ['Linux', /Linux/]]
      .find(([, re]) => re.test(ua))?.[0] || 'Desconocido';
    const rows = [
      ['Sistema operativo', os],
      ['Navegador', browser],
      ['Pantalla', `${screen.width} × ${screen.height}`],
      ['Idioma', navigator.language],
      ['Núcleos', navigator.hardwareConcurrency || 'No disponible'],
      // deviceMemory solo existe en navegadores Chromium y está redondeado.
      ['Memoria', navigator.deviceMemory ? `${navigator.deviceMemory} GB aprox.` : 'No disponible'],
      ['Sesión iniciada', new Date().toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })],
    ];
    const radio = body.querySelector(`[name=fondo][value="${document.body.dataset.fondo}"]`);
    if (radio) radio.checked = true;
    const dl = body.querySelector('.sys-info');
    for (const [k, v] of rows) {
      const dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = k; dd.textContent = v;
      dl.append(dt, dd);
    }
  },

  browser(body) {
    const form = body.querySelector('form'), input = form.url, page = body.querySelector('.page');
    const HOME = 'inicio', home = page.innerHTML, back = [], fwd = [];
    let cur = HOME;
    const msg = (title, text) => {
      page.innerHTML = '<div class="blocked"><h3></h3><p></p></div>';
      page.querySelector('h3').textContent = title;
      page.querySelector('p').textContent = text;
    };
    function show(url) {
      cur = url;
      input.value = url === HOME ? '' : url;
      if (url === HOME) return void (page.innerHTML = home);
      const u = new URL(url);
      // Casi todos los sitios prohíben mostrarse dentro de un iframe; GitHub Pages sí lo permite.
      if (u.hostname.endsWith('github.io')) {
        page.innerHTML = '<iframe title="Página web"></iframe>';
        page.firstChild.src = u.href;
        return;
      }
      msg('Este sitio no se puede mostrar aquí', u.hostname + ' no permite abrirse dentro de otra página.');
      const a = document.createElement('a');
      a.className = 'btn raised'; a.href = u.href; a.target = '_blank'; a.rel = 'noopener';
      a.textContent = 'Abrir en una pestaña nueva';
      page.firstChild.append(a);
    }
    function go(raw) {
      let u = null;
      try { u = new URL(/^https?:\/\//i.test(raw) ? raw : 'https://' + raw); } catch {}
      if (!u || !u.hostname.includes('.')) return msg('Dirección no válida', 'Prueba con algo como github.com');
      back.push(cur); fwd.length = 0; show(u.href);
    }
    form.onsubmit = e => { e.preventDefault(); if (input.value.trim()) go(input.value.trim()); };
    form.onclick = e => {
      const act = e.target.dataset.act;
      if (act === 'back' && back.length) { fwd.push(cur); show(back.pop()); }
      if (act === 'fwd' && fwd.length) { back.push(cur); show(fwd.pop()); }
      if (act === 'home' && cur !== HOME) { back.push(cur); fwd.length = 0; show(HOME); }
    };
    page.addEventListener('click', e => {
      const a = e.target.closest('a[href^="http"]:not([target])');
      if (a) { e.preventDefault(); go(a.href); }
    });
    return { go };
  },
};

// Enlaces con data-browser se abren en el navegador del escritorio.
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-browser]');
  if (!a) return;
  e.preventDefault();
  openWin(document.getElementById('navegador')).api.go(a.href);
});

function closeWin(id) {
  const o = open.get(id);
  o.win.remove(); o.task.remove(); open.delete(id);
}

function drag(win, handle) {
  handle.addEventListener('pointerdown', e => {
    if (e.target.closest('button') || innerWidth <= 600) return;
    const dx = e.clientX - win.offsetLeft, dy = e.clientY - win.offsetTop;
    handle.setPointerCapture(e.pointerId);
    const move = ev => {
      // Mantiene la barra de título siempre alcanzable dentro de la pantalla.
      win.style.left = Math.min(Math.max(ev.clientX - dx, -win.offsetWidth + 80), innerWidth - 80) + 'px';
      win.style.top = Math.min(Math.max(ev.clientY - dy, 0), innerHeight - 80) + 'px';
    };
    handle.addEventListener('pointermove', move);
    handle.addEventListener('pointerup', () => handle.removeEventListener('pointermove', move), { once: true });
  });
}

function toggleMenu(show = menu.hidden) {
  menu.hidden = !show;
  startBtn.classList.toggle('on', show);
  startBtn.setAttribute('aria-expanded', show);
  if (show) menu.querySelector('.btn').focus();
}
startBtn.onclick = e => { e.stopPropagation(); toggleMenu(); };
document.addEventListener('click', e => { if (!menu.contains(e.target)) toggleMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || document.getElementById('boot')) return;
  if (!menu.hidden) { toggleMenu(false); startBtn.focus(); return; }
  const top = [...open].find(([, o]) => o.win.classList.contains('active'));
  if (top) closeWin(top[0]);
});

const clock = document.getElementById('clock');
const tick = () => clock.textContent = new Date().toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' });
tick(); setInterval(tick, 10000);

// Abre "Sobre mí" al cargar para que el visitante no vea un escritorio vacío.
openWin(document.getElementById('sobre'));

const ICONS = {
  folder: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 12h15l4 4h21v24H4z" fill="var(--folder-edge)"/><path d="M4 18h40l-3 22H7z" fill="var(--folder)" stroke="var(--folder-edge)"/></svg>',
  doc: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 4h20l8 8v32H10z" fill="#fff" stroke="#888"/><path d="M30 4v8h8" fill="#ddd" stroke="#888"/><path d="M15 20h18M15 26h18M15 32h12" stroke="#666" stroke-width="2"/></svg>',
  exe: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="8" width="40" height="32" fill="#c0c0c0" stroke="#000"/><rect x="4" y="8" width="40" height="7" fill="#000080"/><rect x="10" y="20" width="28" height="14" fill="#fff" stroke="#808080"/></svg>',
  pc: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="6" width="36" height="26" fill="#c0c0c0" stroke="#000"/><rect x="10" y="10" width="28" height="18" fill="#008080"/><rect x="18" y="32" width="12" height="5" fill="#808080"/><rect x="10" y="37" width="28" height="5" fill="#c0c0c0" stroke="#000"/></svg>',
  browser: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="18" fill="#3a7bd5" stroke="#000080"/><path d="M6 24h36M24 6c-8 10-8 26 0 36M24 6c8 10 8 26 0 36" fill="none" stroke="#fff" stroke-width="2"/></svg>',
  trash: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M12 14h24l-3 28H15z" fill="#ddd" stroke="#555"/><rect x="9" y="9" width="30" height="5" fill="#bbb" stroke="#555"/><path d="M20 19v19M24 19v19M28 19v19" stroke="#888" stroke-width="2"/></svg>',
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
    document.querySelectorAll('.icon.sel').forEach(i => i.classList.remove('sel'));
    b.classList.add('sel');
    if (e.detail === 0 || touch) openWin(t);
  });
  b.addEventListener('dblclick', () => openWin(t));
  return b;
}

for (const t of templates) {
  if (!('hidden' in t.dataset)) desktop.append(makeIcon(t));

  const li = document.createElement('li');
  li.innerHTML = '<button class="btn" role="menuitem"></button>';
  li.firstChild.textContent = t.dataset.title;
  li.firstChild.onclick = () => { toggleMenu(false); openWin(t); };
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
  // Explorador de archivos: muestra las carpetas del escritorio.
  explorer(body) {
    body.innerHTML = '<div class="ex-bar sunken">C:\\Usuarios\\Matthew\\Escritorio</div><div class="ex-grid"></div><div class="ex-status"></div><button class="btn raised ex-props">Propiedades del sistema</button>';
    body.querySelector('.ex-props').onclick = () => openWin(document.getElementById('sistema'));
    const items = [...templates].filter(t => t.dataset.icon === 'folder');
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
  if (e.key !== 'Escape') return;
  if (!menu.hidden) { toggleMenu(false); startBtn.focus(); return; }
  const top = [...open].find(([, o]) => o.win.classList.contains('active'));
  if (top) closeWin(top[0]);
});

const clock = document.getElementById('clock');
const tick = () => clock.textContent = new Date().toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' });
tick(); setInterval(tick, 10000);

// Abre "Sobre mí" al cargar para que el visitante no vea un escritorio vacío.
openWin(document.getElementById('sobre'));

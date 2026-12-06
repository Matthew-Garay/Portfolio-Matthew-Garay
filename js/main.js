const ICONS = {
  folder: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 12h15l4 4h21v24H4z" fill="var(--folder-edge)"/><path d="M4 18h40l-3 22H7z" fill="var(--folder)" stroke="var(--folder-edge)"/></svg>',
  doc: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 4h20l8 8v32H10z" fill="#fff" stroke="#888"/><path d="M30 4v8h8" fill="#ddd" stroke="#888"/><path d="M15 20h18M15 26h18M15 32h12" stroke="#666" stroke-width="2"/></svg>',
  exe: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="8" width="40" height="32" fill="#c0c0c0" stroke="#000"/><rect x="4" y="8" width="40" height="7" fill="#000080"/><rect x="10" y="20" width="28" height="14" fill="#fff" stroke="#808080"/></svg>',
};
const desktop = document.getElementById('desktop');
const tasks = document.getElementById('tasks');
const menu = document.getElementById('menu');
const startBtn = document.getElementById('start');
const touch = matchMedia('(pointer: coarse)').matches;
const open = new Map(); // id -> {win, task}
let z = 10, offset = 0;

for (const t of document.querySelectorAll('template')) {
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
  desktop.append(b);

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
  if (open.has(t.id)) return focusWin(t.id);
  const win = document.createElement('section');
  win.className = 'win raised';
  win.setAttribute('aria-labelledby', 'h-' + t.id);
  win.innerHTML = `<div class="bar"><h2 id="h-${t.id}"></h2><button class="btn raised x" aria-label="Cerrar">×</button></div><div class="body"></div>`;
  win.querySelector('h2').textContent = t.dataset.title;
  win.querySelector('.body').append(t.content.cloneNode(true));
  win.style.left = 140 + offset + 'px';
  win.style.top = 40 + offset + 'px';
  offset = (offset + 28) % 140;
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
  open.set(t.id, { win, task });
  focusWin(t.id);
  win.querySelector('.x').focus();
}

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

// Barra y escritorio: menú de estado, calendario con trayectoria, menú de clic derecho,
// accesos directos del escritorio y apagado. Usa openWin, notificar, setTema y PROYECTOS.

// ---------- Paneles emergentes (menús y calendario) ----------
// Uno abierto a la vez. Esc, un clic fuera o abrir otro lo cierran; el foco vuelve a quien lo abrió.
let panelAbierto = null;
function cerrarPanel() {
  if (!panelAbierto) return;
  const { el, origen } = panelAbierto;
  panelAbierto = null;
  el.remove();
  origen?.setAttribute?.('aria-expanded', 'false');
  origen?.focus?.();
}
// pos: { x, y } en píxeles, o el botón bajo el que se abre. Se recoloca para no salirse de la pantalla.
function abrirPanel(el, pos, origen) {
  cerrarPanel();
  document.body.append(el);
  const r = pos instanceof Element ? pos.getBoundingClientRect() : null;
  const x = r ? r.right - el.offsetWidth : pos.x, y = r ? r.bottom + 6 : pos.y;
  el.style.left = Math.max(8, Math.min(x, innerWidth - el.offsetWidth - 8)) + 'px';
  el.style.top = Math.max(40, Math.min(y, innerHeight - el.offsetHeight - 8)) + 'px';
  origen?.setAttribute('aria-expanded', 'true');
  panelAbierto = { el, origen };
  (el.querySelector('[role=menuitem]') || el).focus(); // menús: primera opción; calendario: el panel
}
document.addEventListener('pointerdown', e => { if (panelAbierto && !panelAbierto.el.contains(e.target) && !panelAbierto.origen?.contains?.(e.target)) cerrarPanel(); });
document.addEventListener('keydown', e => {
  if (!panelAbierto) return;
  if (e.key === 'Escape') { e.stopImmediatePropagation(); cerrarPanel(); return; }
  // Flechas arriba/abajo recorren las opciones de un menú.
  const items = [...panelAbierto.el.querySelectorAll('[role=menuitem]')];
  if (!items.length || (e.key !== 'ArrowDown' && e.key !== 'ArrowUp')) return;
  e.preventDefault();
  const i = items.indexOf(document.activeElement);
  items[(i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus();
}, true);

// Menú a partir de una lista de opciones: [texto, acción] o null para un separador.
function menu(etiqueta, opciones) {
  const el = Object.assign(document.createElement('div'), { className: 'menu' });
  el.setAttribute('role', 'menu');
  el.setAttribute('aria-label', etiqueta);
  for (const op of opciones) {
    if (!op) { el.append(Object.assign(document.createElement('hr'), { role: 'separator' })); continue; }
    const [texto, accion] = op;
    const b = Object.assign(document.createElement('button'), { textContent: texto });
    b.setAttribute('role', 'menuitem');
    b.onclick = () => { cerrarPanel(); accion(); };
    el.append(b);
  }
  return el;
}

// ---------- Menú de estado: Wi-Fi, sonido, tema y apagar ----------
const estadoBtn = $('#estado-btn');
const silencio = () => !!localStorage.getItem('mos-silencio');
function pintarEstado() {
  estadoBtn.classList.toggle('sin-red', !navigator.onLine);
  estadoBtn.classList.toggle('silencio', silencio());
  estadoBtn.setAttribute('aria-label', `Menú de estado: ${navigator.onLine ? 'conectado' : 'sin conexión'}, sonido ${silencio() ? 'apagado' : 'activado'}`);
}
estadoBtn.onclick = () => {
  if (panelAbierto?.origen === estadoBtn) return cerrarPanel();
  const claro = document.body.dataset.theme === 'claro';
  abrirPanel(menu('Estado del sistema', [
    [navigator.onLine ? 'Wi-Fi: conectado' : 'Wi-Fi: sin conexión', () => notificar(navigator.onLine ? 'Conectado a internet' : 'Sin conexión: el portafolio sigue funcionando sin los datos de GitHub')],
    [silencio() ? 'Sonido: apagado (activar)' : 'Sonido: activado (silenciar)', () => {
      silencio() ? localStorage.removeItem('mos-silencio') : localStorage.setItem('mos-silencio', '1');
      pintarEstado();
      notificar(silencio() ? 'Sonido apagado' : 'Sonido activado');
    }],
    [claro ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro', () => setTema(claro ? 'oscuro' : 'claro')],
    null,
    ['Ajustes', () => openWin(T('sistema'))],
    ['Apagar…', apagar],
  ]), estadoBtn, estadoBtn);
};
addEventListener('online', pintarEstado);
addEventListener('offline', pintarEstado);
pintarEstado();

// Apagar: pantalla negra con "Encender", que vuelve a mostrar el arranque.
function apagar() {
  document.querySelectorAll('.win').forEach(w => w.remove());
  const capa = document.createElement('div');
  capa.id = 'apagado';
  capa.setAttribute('role', 'dialog');
  capa.setAttribute('aria-modal', 'true');
  capa.setAttribute('aria-label', 'Matthew OS apagado');
  capa.innerHTML = '<p>Matthew OS se apagó.</p><button class="btn primario">Encender</button>';
  capa.querySelector('button').onclick = () => { sessionStorage.removeItem('mos-arranque'); location.reload(); };
  document.body.append(capa);
  capa.querySelector('button').focus();
}

// ---------- Calendario con trayectoria ----------
// EDITA AQUÍ: estudios y trabajo, sin fechas a propósito. Los proyectos salen solos de PROYECTOS.
const TRAYECTORIA = [
  { tipo: 'trabajo', titulo: 'Auxiliar de soporte de TI', nota: 'actual' },
  { tipo: 'estudios', titulo: 'Ingeniería en Sistemas Computacionales · TESCo', nota: 'en curso' },
];
function calendario() {
  const hoy = new Date();
  const primero = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
  const dias = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0).getDate();
  const hueco = (primero.getDay() + 6) % 7; // semana de lunes a domingo
  const celdas = [...Array(hueco).fill(''), ...Array.from({ length: dias }, (_, i) => i + 1)];
  const semanas = [];
  for (let i = 0; i < celdas.length; i += 7) semanas.push(celdas.slice(i, i + 7));
  const mes = hoy.toLocaleDateString('es', { month: 'long', year: 'numeric' }).replace(/^./, c => c.toUpperCase());
  const mesCorto = f => new Date(f + 'T12:00').toLocaleDateString('es', { month: 'short', year: 'numeric' }).replace('.', '');

  const el = Object.assign(document.createElement('div'), { className: 'panel-cal' });
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', 'Calendario y trayectoria');
  el.tabIndex = -1;
  el.innerHTML = `<div class="cal-hoy"><b>${hoy.toLocaleDateString('es', { weekday: 'long' })}</b><span>${hoy.toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' })}</span></div>
    <table class="cal"><caption>${mes}</caption>
      <thead><tr>${['L', 'M', 'X', 'J', 'V', 'S', 'D'].map(d => `<th scope="col">${d}</th>`).join('')}</tr></thead>
      <tbody>${semanas.map(s => `<tr>${s.map(d => `<td${d === hoy.getDate() ? ' class="hoy" aria-current="date"' : ''}>${d}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>
    <h3>Trayectoria</h3>
    <ol class="tray">
      ${TRAYECTORIA.map(t => `<li><span class="tray-tipo">${t.tipo}</span><b>${t.titulo}</b><span class="muted">${t.nota}</span></li>`).join('')}
      ${[...PROYECTOS].sort((a, b) => b.creado.localeCompare(a.creado)).map(p =>
        `<li><span class="tray-tipo">proyecto</span><button class="enlace" data-proyecto="${p.id}">${p.nombre}</button><span class="muted">${mesCorto(p.creado)}</span></li>`).join('')}
    </ol>`;
  el.querySelectorAll('[data-proyecto]').forEach(b => { b.onclick = () => { cerrarPanel(); abrirProyecto(b.dataset.proyecto); }; });
  return el;
}
const relojBtn = $('#reloj-btn');
relojBtn.setAttribute('aria-haspopup', 'dialog');
relojBtn.setAttribute('aria-expanded', 'false');
relojBtn.onclick = () => {
  if (panelAbierto?.origen === relojBtn) return cerrarPanel();
  const el = calendario();
  abrirPanel(el, { x: 0, y: 0 }, relojBtn);
  // Centrado bajo el reloj, como en GNOME.
  const r = relojBtn.getBoundingClientRect();
  el.style.left = Math.max(8, Math.min(r.left + r.width / 2 - el.offsetWidth / 2, innerWidth - el.offsetWidth - 8)) + 'px';
  el.style.top = r.bottom + 6 + 'px';
};

// ---------- Menú de clic derecho en el escritorio ----------
// Solo sobre el fondo: dentro de ventanas, barra o dock se deja el menú del navegador.
const sobreFondo = el => !el.closest('.win, #top, #dock, #vista, .menu, .panel-cal, #avisos, #boot, #apagado, .icono-escritorio');
const menuEscritorio = pos => abrirPanel(menu('Menú del escritorio', [
  ['Cambiar fondo', siguienteFondo],
  ['Abrir terminal', () => openWin(T('terminal'))],
  ['Centro de software', () => openWin(T('proyectos'))],
  ['Ver cv.pdf', () => openWin(T('cv'))],
  null,
  ['Ajustes', () => openWin(T('sistema'))],
]), pos, null);
document.addEventListener('contextmenu', e => {
  if (!sobreFondo(e.target)) return;
  e.preventDefault();
  menuEscritorio({ x: e.clientX, y: e.clientY });
});
// Teclado: Shift+F10 o la tecla de menú con el foco en el escritorio.
document.addEventListener('keydown', e => {
  if (!((e.shiftKey && e.key === 'F10') || e.key === 'ContextMenu')) return;
  if (document.activeElement !== document.body && !document.activeElement?.matches('#escritorio, .icono-escritorio')) return;
  e.preventDefault();
  menuEscritorio({ x: innerWidth / 2 - 100, y: innerHeight / 3 });
});

// ---------- Accesos directos del escritorio ----------
const ACCESOS = [['cv', 'cv.pdf', 'pdf'], ['proyectos', 'Centro de software', 'code'], ['contacto', 'contacto.vcf', 'mail']];
$('#escritorio').replaceChildren(...ACCESOS.map(([id, texto, icono]) => {
  const b = document.createElement('button');
  b.className = 'icono-escritorio';
  b.innerHTML = ICONO(icono) + '<span></span>';
  b.querySelector('span').textContent = texto;
  b.onclick = () => openWin(T(id));
  return b;
}));

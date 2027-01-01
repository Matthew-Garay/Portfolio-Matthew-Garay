// Barra y escritorio: menú de estado, calendario con trayectoria, menú de clic derecho,
// accesos directos del escritorio y apagado. Usa openWin, notificar, setTema y PROYECTOS.
// Los textos salen de tr(): los menús y el calendario se crean al abrirse, así que ya usan el idioma actual.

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
  estadoBtn.setAttribute('aria-label', tr('estado.aria', {
    c: tr(navigator.onLine ? 'estado.conectado' : 'estado.sin-conexion'),
    s: tr(silencio() ? 'estado.apagado' : 'estado.activado'),
  }));
}
estadoBtn.onclick = () => {
  if (panelAbierto?.origen === estadoBtn) return cerrarPanel();
  const claro = document.body.dataset.theme === 'claro';
  abrirPanel(menu(tr('estado.menu'), [
    [tr(navigator.onLine ? 'estado.wifi-on' : 'estado.wifi-off'), () => notificar(tr(navigator.onLine ? 'estado.msg.conectado' : 'estado.msg.sin-conexion'))],
    [tr(silencio() ? 'estado.sonido-off' : 'estado.sonido-on'), () => {
      silencio() ? localStorage.removeItem('mos-silencio') : localStorage.setItem('mos-silencio', '1');
      pintarEstado();
      notificar(tr(silencio() ? 'estado.msg.silencio-on' : 'estado.msg.silencio-off'));
    }],
    [tr(claro ? 'estado.tema-oscuro' : 'estado.tema-claro'), () => setTema(claro ? 'oscuro' : 'claro')],
    null,
    [tr('estado.ajustes'), () => openWin(T('sistema'))],
    [tr('estado.reiniciar'), () => apagar(true)],
    [tr('estado.apagar'), () => apagar(false)],
  ]), estadoBtn, estadoBtn);
};
addEventListener('online', pintarEstado);
addEventListener('offline', pintarEstado);
alCambiarIdioma(pintarEstado);
pintarEstado();

// Apagar o reiniciar: las ventanas se cierran, un registro de servicios avanza y la pantalla se apaga.
// Reiniciar vuelve a mostrar el arranque sin pedir "Encender".
const pausaApagado = ms => new Promise(r => setTimeout(r, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : ms));
async function apagar(reiniciar = false) {
  if (document.getElementById('apagado')) return;
  const capa = document.createElement('div');
  capa.id = 'apagado';
  capa.className = 'transparente';
  capa.setAttribute('role', 'dialog');
  capa.setAttribute('aria-modal', 'true');
  capa.setAttribute('aria-label', tr('apagado.aria'));
  capa.innerHTML = `<ol class="apagado-log" aria-live="polite"></ol>`
    + `<div class="apagado-fin" hidden><div class="boot-anillo" aria-hidden="true"><svg viewBox="0 0 100 100"><circle class="pista" cx="50" cy="50" r="46"/><circle class="progreso" cx="50" cy="50" r="46"/></svg><div class="boot-marca">${MARCA}</div></div><p>${tr('apagado.texto')}</p><button class="btn primario">${tr('apagado.encender')}</button></div>`;
  document.body.append(capa);

  // 1. Las ventanas se cierran una tras otra; el fondo todavía deja ver el escritorio.
  const ventanas = [...document.querySelectorAll('.win')];
  ventanas.forEach((w, i) => setTimeout(() => w.classList.add('cerrando'), i * 80));
  await pausaApagado(300 + ventanas.length * 80);
  ventanas.forEach(w => w.remove());
  capa.classList.remove('transparente');
  await pausaApagado(250);

  // 2. Registro de servicios, línea a línea.
  const log = capa.querySelector('.apagado-log');
  const pasos = reiniciar
    ? ['apagado.log.ventanas', 'apagado.log.preferencias', 'apagado.log.reiniciar']
    : ['apagado.log.ventanas', 'apagado.log.preferencias', 'apagado.log.servicios', 'apagado.log.fin'];
  for (const clave of pasos) {
    const li = document.createElement('li');
    li.innerHTML = `<span class="ok">[  OK  ]</span> ${tr(clave)}`;
    log.append(li);
    await pausaApagado(420);
  }

  const fin = capa.querySelector('.apagado-fin'), btn = fin.querySelector('button');
  const arrancar = async ms => {
    await pausaApagado(ms);
    sessionStorage.removeItem('mos-arranque');
    location.reload();
  };

  // 3. Reiniciar: el logo con un giro de carga y la página se recarga; el arranque se muestra solo.
  if (reiniciar) {
    fin.querySelector('p').remove();
    btn.remove();
    fin.classList.add('reinicia');
    fin.hidden = false;
    return arrancar(1400);
  }
  // Apagar: la imagen se contrae a una línea, como un monitor antiguo; el logo pierde la luz y aparece "Encender".
  capa.classList.add('colapsa');
  await pausaApagado(700);
  fin.hidden = false;
  btn.onclick = () => { btn.disabled = true; fin.classList.add('enciende'); arrancar(1100); };
  btn.focus();
  await pausaApagado(450);
  fin.classList.add('sin-luz');
}

// ---------- Calendario con trayectoria ----------
// EDITA AQUÍ: estudios y trabajo, sin fechas a propósito. Los proyectos salen solos de PROYECTOS.
// tipo, titulo y nota son claves del diccionario (i18n.js), así se traducen con el resto.
const TRAYECTORIA = [
  { tipo: 'tray.trabajo', titulo: 'tray.puesto', nota: 'tray.actual' },
  { tipo: 'tray.estudios', titulo: 'tray.carrera', nota: 'tray.terminada' },
];
function calendario() {
  const hoy = new Date();
  const primero = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
  const dias = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0).getDate();
  const hueco = (primero.getDay() + 6) % 7; // semana de lunes a domingo
  const celdas = [...Array(hueco).fill(''), ...Array.from({ length: dias }, (_, i) => i + 1)];
  const semanas = [];
  for (let i = 0; i < celdas.length; i += 7) semanas.push(celdas.slice(i, i + 7));
  const mes = hoy.toLocaleDateString(LANG, { month: 'long', year: 'numeric' }).replace(/^./, c => c.toUpperCase());
  const mesCorto = f => new Date(f + 'T12:00').toLocaleDateString(LANG, { month: 'short', year: 'numeric' }).replace('.', '');
  const letras = tr('cal.dias').split(' ');

  const el = Object.assign(document.createElement('div'), { className: 'panel-cal' });
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', tr('cal.titulo'));
  el.tabIndex = -1;
  el.innerHTML = `<div class="cal-hoy"><b>${hoy.toLocaleDateString(LANG, { weekday: 'long' })}</b><span>${hoy.toLocaleDateString(LANG, { day: 'numeric', month: 'long', year: 'numeric' })}</span></div>
    <table class="cal"><caption>${mes}</caption>
      <thead><tr>${letras.map(d => `<th scope="col">${d}</th>`).join('')}</tr></thead>
      <tbody>${semanas.map(s => `<tr>${s.map(d => `<td${d === hoy.getDate() ? ' class="hoy" aria-current="date"' : ''}>${d}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>
    <h3>${tr('cal.trayectoria')}</h3>
    <ol class="tray">
      ${TRAYECTORIA.map(t => `<li><span class="tray-tipo">${tr(t.tipo)}</span><b>${tr(t.titulo)}</b><span class="muted">${tr(t.nota)}</span></li>`).join('')}
      ${[...PROYECTOS].sort((a, b) => b.creado.localeCompare(a.creado)).map(p =>
        `<li><span class="tray-tipo">${tr('cal.proyecto')}</span><button class="enlace" data-proyecto="${p.id}">${nombreDe(p)}</button><span class="muted">${mesCorto(p.creado)}</span></li>`).join('')}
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
const menuEscritorio = pos => abrirPanel(menu(tr('menu.escritorio'), [
  [tr('menu.fondo'), siguienteFondo],
  [tr(document.body.dataset.theme === 'claro' ? 'estado.tema-oscuro' : 'estado.tema-claro'), () => setTema(document.body.dataset.theme === 'claro' ? 'oscuro' : 'claro')],
  [tr('menu.terminal'), () => openWin(T('terminal'))],
  [tr('escritorio.centro'), () => openWin(T('proyectos'))],
  [tr('menu.ver-cv'), () => openWin(T('cv'))],
  null,
  [tr('estado.ajustes'), () => openWin(T('sistema'))],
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
// Una etiqueta que empieza por "escritorio." es una clave: se traduce y se actualiza al cambiar de idioma.
const ACCESOS = [['cv', 'cv.pdf', 'pdf'], ['proyectos', 'escritorio.centro', 'code'], ['resumen', 'escritorio.resumen', 'doc'], ['contacto', 'contacto.vcf', 'mail']];
$('#escritorio').replaceChildren(...ACCESOS.map(([id, texto, icono]) => {
  const clave = texto.startsWith('escritorio.');
  const b = document.createElement('button');
  b.className = 'icono-escritorio';
  b.innerHTML = ICONO(icono) + '<span></span>';
  const span = b.querySelector('span');
  span.textContent = clave ? tr(texto) : texto;
  if (clave) span.dataset.i18n = texto;
  b.onclick = () => openWin(T(id));
  return b;
}));

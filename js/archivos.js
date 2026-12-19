// Archivos: sistema de archivos virtual del escritorio y el explorador que lo muestra.
// Cada entrada es una carpeta (tiene "hijos"), un archivo que abre una app (tpl),
// un repositorio que abre el navegador (repo) o una acción: "vcard" (tarjeta) o "cv" (PDF).

const REPOS_PROYECTO = [
  'simulador-terminal', 'WeftScan', 'SIDE-B', 'Microsoft-Office-Installer', 'MG-Toolkit', 'museo-3d', 'qr-studio', 'Adobe-Genuine-Service-AGS-Alert',
];

const FS = {
  Documentos: { hijos: {
    'sobre-mi.md':      { icon: 'sobre', tpl: 'sobre' },
    'habilidades.tree': { icon: 'chip', tpl: 'habilidades' },
    'bitacora.md':      { icon: 'doc', tpl: 'bitacora' },
    'cv.pdf':           { icon: 'pdf', accion: 'cv' },
    'contacto.vcf':     { icon: 'mail', accion: 'vcard' },
  } },
  Proyectos: { hijos: Object.fromEntries(REPOS_PROYECTO.map(r => [r, { icon: 'folder', repo: r }])) },
  Programas: { hijos: {
    'navegador':    { icon: 'globe', tpl: 'navegador' },
    'terminal':     { icon: 'terminal', tpl: 'terminal' },
    'notas.txt':    { icon: 'nota', tpl: 'notas' },
    'calculadora':  { icon: 'calc', tpl: 'calculadora' },
    'serpiente':    { icon: 'snake', tpl: 'serpiente' },
    'monitor.log':  { icon: 'monitor', tpl: 'monitor' },
    'github.log':   { icon: 'pulse', tpl: 'actividad' },
    'buscaminas':   { icon: 'mine', tpl: 'buscaminas' },
    'lienzo':       { icon: 'paint', tpl: 'lienzo' },
    'sistema.cfg':  { icon: 'settings', tpl: 'sistema' },
    'atajos.txt':   { icon: 'keyboard', tpl: 'atajos' },
  } },
  Papelera: { hijos: {} },
};

// Nodo en una ruta de carpetas. La raíz (ruta vacía) es { hijos: FS }.
const nodoEn = ruta => ruta.reduce((n, k) => n.hijos[k], { hijos: FS });

// Correo de contacto: se lee del enlace mailto de la plantilla #contacto (un único lugar que editar).
const correoDeContacto = () => (T('contacto').content.querySelector('a[href^="mailto:"]')?.getAttribute('href') || '')
  .replace(/^mailto:/, '');

function descargarArchivo(url, nombre) {
  const a = Object.assign(document.createElement('a'), { href: url, download: nombre });
  document.body.append(a);
  a.click();
  a.remove();
}

function descargarVcard() {
  const correo = correoDeContacto();
  const texto = [
    'BEGIN:VCARD', 'VERSION:3.0',
    'FN:Matthew Garay', 'ORG:Soporte de TI',
    'TITLE:Auxiliar de soporte de TI',
    correo ? `EMAIL;TYPE=INTERNET:${correo}` : null,
    'URL:https://github.com/Matthew-Garay',
    'URL:https://linkedin.com/in/matthewgarayperez',
    'NOTE:Estudiante de Ingeniería en Sistemas Computacionales (TESCo)',
    'END:VCARD',
  ].filter(Boolean).join('\r\n');
  const url = URL.createObjectURL(new Blob([texto], { type: 'text/vcard' }));
  descargarArchivo(url, 'matthew-garay.vcf');
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Descarga assets/cv.pdf. Antes comprueba que exista, para no bajar una página de error.
async function descargarCv() {
  try {
    const r = await fetch('assets/cv.pdf', { method: 'HEAD', cache: 'no-store' });
    if (!r.ok) throw new Error('no encontrado');
    descargarArchivo('assets/cv.pdf', 'Matthew-Garay-CV.pdf');
    notificar('Descargando el CV…');
  } catch {
    notificar('Aún no hay assets/cv.pdf. Súbelo al repositorio y vuelve a intentar.');
  }
}

const APPS_DE_PROGRAMA = ['navegador', 'terminal', 'notas', 'calculadora', 'serpiente', 'monitor', 'actividad', 'buscaminas', 'lienzo', 'sistema', 'atajos'];
const tipoDe = e => e.hijos ? 'Carpeta'
  : e.repo ? 'Repositorio de GitHub'
  : e.accion === 'cv' ? 'PDF'
  : e.accion ? 'Acción'
  : APPS_DE_PROGRAMA.includes(e.tpl) ? 'Programa'
  : 'Documento';

APPS.explorador = body => {
  body.innerHTML = `<div class="exp">
      <div class="exp-barra">
        <button class="btn" data-act="atras" aria-label="Atrás">‹</button>
        <button class="btn" data-act="arriba" aria-label="Subir a la carpeta de arriba">↑</button>
        <div class="ruta" aria-live="polite"></div>
      </div>
      <div class="exp-cuerpo">
        <div class="exp-grid" role="listbox" aria-label="Contenido de la carpeta"></div>
        <aside class="exp-info" aria-live="polite"></aside>
      </div>
      <div class="exp-estado"></div>
    </div>`;
  const grid = body.querySelector('.exp-grid'), info = body.querySelector('.exp-info');
  const rutaEl = body.querySelector('.ruta'), estado = body.querySelector('.exp-estado');
  let ruta = [], historial = [];

  function pintar() {
    const nodo = nodoEn(ruta);
    rutaEl.textContent = '~' + ruta.map(n => '/' + n).join('');
    grid.replaceChildren();
    info.replaceChildren();
    const nombres = Object.keys(nodo.hijos);
    estado.textContent = nombres.length + (nombres.length === 1 ? ' elemento' : ' elementos');
    if (!nombres.length) {
      grid.append(Object.assign(document.createElement('p'), { className: 'muted', textContent: 'Esta carpeta está vacía.' }));
      return;
    }
    for (const nombre of nombres) {
      const e = nodo.hijos[nombre];
      const b = document.createElement('button');
      b.className = 'exp-item';
      b.setAttribute('role', 'option');
      b.innerHTML = ICONO(e.hijos ? 'folder' : e.icon) + '<span></span>';
      b.querySelector('span').textContent = nombre;
      b.addEventListener('click', () => {
        grid.querySelectorAll('.exp-item.sel').forEach(i => i.classList.remove('sel'));
        b.classList.add('sel');
        mostrarInfo(nombre, e);
      });
      b.addEventListener('dblclick', () => abrir(nombre, e));
      b.addEventListener('keydown', ev => { if (ev.key === 'Enter') abrir(nombre, e); });
      grid.append(b);
    }
  }

  function mostrarInfo(nombre, e) {
    const filas = [['tipo', tipoDe(e)]];
    if (e.hijos) filas.push(['contiene', Object.keys(e.hijos).length + ' elementos']);
    if (e.repo) filas.push(['abre', 'el navegador, en GitHub']);
    if (e.accion === 'vcard') filas.push(['acción', 'descarga una tarjeta de contacto']);
    if (e.accion === 'cv') filas.push(['acción', 'descarga assets/cv.pdf']);
    if (e.tpl) filas.push(['abre', 'una ventana']);
    const h3 = document.createElement('h3');
    h3.textContent = nombre;
    const dl = document.createElement('dl');
    dl.className = 'ficha';
    for (const [k, v] of filas) {
      const dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = k; dd.textContent = v;
      dl.append(dt, dd);
    }
    info.replaceChildren(h3, dl, Object.assign(document.createElement('p'), { className: 'muted', textContent: 'Doble clic o Enter para abrir.' }));
  }

  function abrir(nombre, e) {
    if (e.hijos) { historial.push([...ruta]); ruta = [...ruta, nombre]; return pintar(); }
    if (e.tpl) return openWin(T(e.tpl));
    if (e.repo) return openWin(T('navegador')).api.go('https://github.com/Matthew-Garay/' + e.repo);
    if (e.accion === 'vcard') return descargarVcard();
    if (e.accion === 'cv') return descargarCv();
  }

  body.querySelector('[data-act="atras"]').onclick = () => { if (historial.length) { ruta = historial.pop(); pintar(); } };
  body.querySelector('[data-act="arriba"]').onclick = () => { if (ruta.length) { historial.push([...ruta]); ruta = ruta.slice(0, -1); pintar(); } };
  pintar();
};

// Botón "descargar cv.pdf" dentro de la ventana cv.pdf (delegado: las ventanas se crean al abrirlas).
document.addEventListener('click', e => {
  if (e.target.closest('[data-cv]')) descargarCv();
});

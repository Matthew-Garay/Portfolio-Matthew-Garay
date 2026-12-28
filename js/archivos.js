// Archivos: sistema de archivos virtual del escritorio y el explorador que lo muestra.
// Cada entrada es una carpeta (tiene "hijos"), un archivo que abre una app (tpl),
// un proyecto que abre el centro de software (proyecto), un texto (texto) o una acción: "vcard" (tarjeta).

// EDITA AQUÍ: los proyectos. Los usan el centro de software, la terminal, el arranque, el buscador y el calendario.
// destacado: sale primero en el centro. resumen: el problema que resuelve (la ficha del centro).
// demo: URL de la demo solo si está confirmada; si es null, la ficha dice "Repo/Demo pendiente de enlazar".
// creado: fecha del repo en GitHub.
const GH = 'https://github.com/Matthew-Garay/', PAGES = 'https://matthew-garay.github.io/';
const PROYECTOS = [
  { id: 'WeftScan', nombre: 'WeftScan', stack: 'Python · redes · seguridad', icon: 'monitor', creado: '2026-09-18', destacado: true,
    img: 'weftscan', alt: 'WeftScan: lista de dispositivos de una red de oficina con tipo, marca, modelo y puertos abiertos',
    resumen: 'En una red de oficina nadie sabe qué equipos hay conectados ni cuáles exponen servicios inseguros.',
    desc: 'Escáner de red y auditoría de seguridad para Windows: descubre dispositivos, puertos abiertos y riesgos.',
    problema: 'En una oficina pequeña nadie sabe qué equipos hay conectados a la red ni cuáles exponen servicios inseguros, y las herramientas profesionales piden servidor o configuración compleja.',
    solucion: 'App de escritorio para Windows que descubre cada dispositivo (ARP, ICMP, SSDP, mDNS), identifica tipo, marca y modelo, revisa puertos abiertos y audita riesgos como SMBv1, FTP anónimo o certificados vencidos. Todo local, sin enviar datos fuera.',
    resultado: 'Clasifica dispositivos en 18 tipos, guarda historial y compara escaneos, programa escaneos con reporte HTML y está traducida a 5 idiomas.',
    demo: PAGES + 'WeftScan/' },
  { id: 'simulador-terminal', nombre: 'Simulador de terminal', stack: 'JavaScript', icon: 'terminal', creado: '2026-12-16', destacado: true,
    img: 'simulador', alt: 'Simulador de terminal: consola de CMD junto a la referencia de comandos y el panel de sintaxis',
    resumen: 'Practicar comandos sin el riesgo de borrar archivos reales en tu propio equipo.',
    desc: 'Simulador web de CMD, PowerShell y Linux, con un servidor de laboratorio, para practicar sin tocar tu equipo.',
    problema: 'Practicar comandos de soporte y administración en tu propio equipo da miedo: un rm o un del mal escrito borra archivos reales.',
    solucion: 'Simulador web de CMD, PowerShell, Linux y un servidor de laboratorio sobre un disco virtual aislado, con lecciones, ejercicios que se validan solos y escenarios de incidentes reales (disco lleno, fuerza bruta, nginx caído).',
    resultado: '27 lecciones, 41 retos y referencia de más de 150 comandos, cubiertos por 10 suites de pruebas automáticas. Se usa gratis desde el navegador.',
    demo: PAGES + 'simulador-terminal/' },
  { id: 'Microsoft-Office-Installer', nombre: 'Instalador de Microsoft Office', stack: 'PowerShell', icon: 'doc', creado: '2026-10-18', destacado: true,
    img: 'office', alt: 'Página del instalador de Office: comando de PowerShell para copiar y versiones LTSC disponibles',
    resumen: 'Instalar Office a mano en cada equipo es lento y repetitivo en el día a día del soporte.',
    desc: 'Instala Office LTSC 2024, 2021, 2019 y 2016 en Windows con un solo comando de PowerShell.',
    problema: 'Instalar Office en cada equipo a mano (descargar, configurar la herramienta de implementación, elegir apps) es lento y repetitivo en el día a día del soporte.',
    solucion: 'Script de PowerShell que descarga e instala Office LTSC desde los servidores de Microsoft con un solo comando, con interfaz gráfica o de consola y sin dependencias externas.',
    resultado: 'Una instalación completa con un comando, para 4 versiones (2024, 2021, 2019 y 2016), con guía de solución de problemas y página propia.',
    demo: PAGES + 'Microsoft-Office-Installer/' },
  { id: 'SIDE-B', nombre: 'SIDE-B', stack: 'JavaScript', icon: 'pulse', creado: '2026-12-16', destacado: true,
    resumen: 'Convierte lo que suena en Windows en un escritorio de discos y tarjetas para compartir.',
    desc: 'Lo que suena en Windows, convertido en CD, cassette o tocadiscos 3D en el escritorio: letra en karaoke, widget y tarjetas para compartir.',
    demo: PAGES + 'SIDE-B/' },
  { id: 'MG-Toolkit', nombre: 'MG-Toolkit', stack: 'Batch', icon: 'settings', creado: '2026-11-17', destacado: true,
    resumen: 'Limpieza, optimización y reparación de Windows 10 y 11 en un solo archivo.',
    desc: 'Herramientas de limpieza, optimización y reparación de Windows 10 y 11 en un solo archivo .bat.',
    demo: null },
  { id: 'museo-3d', nombre: 'Museo 3D', stack: 'HTML · Three.js', icon: 'paint', creado: '2026-12-05',
    resumen: 'Visitar un museo de arte en 3D desde el navegador, sin instalar nada.',
    desc: 'Museo de arte en 3D dentro del navegador, hecho con Three.js.', demo: PAGES + 'museo-3d/' },
  { id: 'qr-studio', nombre: 'QR Studio', stack: 'JavaScript', icon: 'chip', creado: '2026-10-19',
    resumen: 'Crear códigos QR con logo, patrones y colores sin salir del navegador.',
    desc: 'Generador de códigos QR con logo, patrones, colores y degradados.', demo: PAGES + 'qr-studio/' },
  { id: 'Adobe-Genuine-Service-AGS-Alert', nombre: 'Quitar avisos de Adobe AGS', stack: 'PowerShell', icon: 'pdf', creado: '2026-11-10',
    resumen: 'Quitar los avisos de Acrobat desactivando Adobe Genuine Service. Es reversible.',
    desc: 'Script de PowerShell que detiene y desactiva Adobe Genuine Service para quitar sus avisos de Acrobat. Es reversible.',
    demo: null },
].map(p => ({ ...p, codigo: GH + p.id }));

// Datos de contacto: se leen de la plantilla #contacto en index.html (un único lugar que editar).
const datoDeContacto = sel => T('contacto').content.querySelector(sel)?.getAttribute('href') || '';
const correoDeContacto = () => datoDeContacto('a[href^="mailto:"]').replace(/^mailto:/, '');
const telefonoDeContacto = () => datoDeContacto('a[href^="tel:"]').replace(/^tel:/, '');

// Documentos, y los mismos archivos como accesos directos en la carpeta principal (la que ve la terminal al abrir).
const DOCUMENTOS = {
  'sobre-mi.md':      { icon: 'sobre', tpl: 'sobre' },
  'habilidades.tree': { icon: 'chip', tpl: 'habilidades' },
  'cv.pdf':           { icon: 'pdf', tpl: 'cv' },
  'contacto.vcf':     { icon: 'mail', tpl: 'contacto', texto: () => contactoTexto() },
};
const PROGRAMAS = {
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
};
const FS = {
  Documentos: { hijos: DOCUMENTOS },
  Proyectos: { hijos: Object.fromEntries(PROYECTOS.map(p => [p.id, { icon: 'code', proyecto: p.id }])) },
  Programas: { hijos: PROGRAMAS },
  Papelera: { hijos: {} },
  'cv.txt': { icon: 'doc', texto: () => cvTexto() },
  'sobre-mi.md': DOCUMENTOS['sobre-mi.md'],
  'contacto.vcf': DOCUMENTOS['contacto.vcf'],
  'cv.pdf': DOCUMENTOS['cv.pdf'],
};

// Nodo en una ruta de carpetas. La raíz (ruta vacía) es { hijos: FS }.
const nodoEn = ruta => ruta.reduce((n, k) => n.hijos[k], { hijos: FS });

function descargarArchivo(url, nombre) {
  const a = Object.assign(document.createElement('a'), { href: url, download: nombre });
  document.body.append(a);
  a.click();
  a.remove();
}

function descargarVcard() {
  const correo = correoDeContacto();
  const telefono = telefonoDeContacto().replace(/^\+/, '');
  const texto = [
    'BEGIN:VCARD', 'VERSION:3.0',
    'FN:Matthew Garay', 'ORG:Soporte de TI',
    'TITLE:Ingeniero en Sistemas Computacionales',
    correo ? `EMAIL;TYPE=INTERNET:${correo}` : null,
    telefono ? `TEL;TYPE=CELL:+${telefono}` : null,
    'URL:https://github.com/Matthew-Garay',
    'URL:https://linkedin.com/in/matthewgarayperez',
    'NOTE:Ingeniero en Sistemas Computacionales (egresado de TESCo)',
    'END:VCARD',
  ].filter(Boolean).join('\r\n');
  const url = URL.createObjectURL(new Blob([texto], { type: 'text/vcard' }));
  descargarArchivo(url, 'matthew-garay.vcf');
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ¿Existe assets/cv.pdf? Se comprueba antes de mostrarlo o descargarlo, para no servir una página de error.
const hayCv = () => fetch('assets/cv.pdf', { method: 'HEAD', cache: 'no-store' }).then(r => r.ok, () => false);

async function descargarCv() {
  if (!(await hayCv())) return notificar('El CV en PDF está en preparación. Mientras tanto, mira cv.txt o LinkedIn.');
  descargarArchivo('assets/cv.pdf', 'Matthew-Garay-CV.pdf');
  notificar('Descargando el CV…');
}

// Tarjeta de contacto en texto (cat contacto.vcf).
function contactoTexto() {
  return [
    'MATTHEW GARAY',
    'Ingeniero en Sistemas Computacionales · Auxiliar de soporte de TI',
    '',
    'correo     ' + correoDeContacto(),
    'teléfono   ' + telefonoDeContacto().replace(/^tel:/, '').replace(/^\+52/, ''),
    'linkedin   linkedin.com/in/matthewgarayperez',
    'github     github.com/Matthew-Garay',
    '',
    'Para guardarla en tus contactos: abrir contacto.vcf',
  ].join('\n');
}

// Resumen del CV en texto (cat cv.txt). Se arma con el contenido de "sobre mí" y los proyectos destacados.
function cvTexto() {
  const sobre = T('sobre').content;
  const txt = el => el.textContent.trim().replace(/\s+/g, ' ');
  const tec = [...sobre.querySelectorAll('.tecnologias dt')].map(dt => `  ${txt(dt).padEnd(18)}${txt(dt.nextElementSibling)}`);
  return [
    'MATTHEW GARAY',
    txt(sobre.querySelector('.hero-etiqueta')),
    `${txt(sobre.querySelectorAll('.ficha dd')[1])} · ${correoDeContacto()} · linkedin.com/in/matthewgarayperez`,
    '', 'FORMACIÓN', '  ' + txt(sobre.querySelector('.ficha dd')),
    '', 'EXPERIENCIA', '  ' + txt(sobre.querySelector('.puesto strong')),
    ...[...sobre.querySelectorAll('.puesto li')].map(li => '  - ' + txt(li)),
    '', 'PROYECTOS DESTACADOS',
    ...PROYECTOS.filter(p => p.destacado).map(p => `  - ${p.nombre} (${p.stack}): ${p.resumen}`),
    '', 'STACK', ...tec,
    '', 'CV completo en PDF: abrir cv.pdf',
  ].join('\n');
}

// Visor de documentos: muestra assets/cv.pdf dentro de la ventana, o un aviso si aún no está subido.
APPS.visor = async body => {
  body.innerHTML = '<p class="muted">Abriendo cv.pdf…</p>';
  if (await hayCv()) {
    body.innerHTML = `<div class="visor">
      <p class="acciones visor-barra"><button class="btn primario" data-cv>Descargar PDF</button>
        <a class="btn" href="assets/cv.pdf" target="_blank" rel="noopener">Abrir en otra pestaña</a></p>
      <iframe src="assets/cv.pdf" title="CV de Matthew Garay"></iframe></div>`;
  } else {
    body.innerHTML = `<div class="visor-vacio">${ICONO('pdf')}
      <h3>CV en preparación</h3>
      <p class="muted">La versión en PDF llega pronto. Mientras tanto, mi experiencia está en LinkedIn y el resumen en cv.txt.</p>
      <p class="acciones"><a class="btn primario" href="https://linkedin.com/in/matthewgarayperez" target="_blank" rel="noopener">Abrir LinkedIn</a>
        <button class="btn" data-abrir-terminal="cat cv.txt">Ver cv.txt</button></p></div>`;
  }
};

const APPS_DE_PROGRAMA = ['navegador', 'terminal', 'notas', 'calculadora', 'serpiente', 'monitor', 'actividad', 'buscaminas', 'lienzo', 'sistema', 'atajos'];
const tipoDe = e => e.hijos ? tr('exp.tipo.carpeta')
  : e.tpl === 'cv' ? 'PDF'
  : e.proyecto ? tr('exp.tipo.proyecto')
  : e.texto && !e.tpl ? tr('exp.tipo.texto')
  : e.accion ? tr('exp.tipo.accion')
  : APPS_DE_PROGRAMA.includes(e.tpl) ? tr('exp.tipo.programa')
  : tr('exp.tipo.documento');

APPS.explorador = body => {
  body.innerHTML = `<div class="exp">
      <div class="exp-barra">
        <button class="btn" data-act="atras" data-i18n-attr="aria-label:exp.atras;title:exp.atras" aria-label="Atrás">‹</button>
        <button class="btn" data-act="arriba" data-i18n-attr="aria-label:exp.arriba;title:exp.arriba" aria-label="Subir a la carpeta de arriba">↑</button>
        <div class="ruta" aria-live="polite"></div>
      </div>
      <nav class="exp-acc" data-i18n-attr="aria-label:exp.acceso">
        <span class="muted" data-i18n="exp.acceso">Accesos rápidos</span>
        <button class="btn" data-rapido="cv.pdf">cv.pdf</button>
        <button class="btn" data-rapido="Proyectos">Proyectos</button>
        <button class="btn" data-rapido="contacto.vcf">contacto.vcf</button>
      </nav>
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
    estado.textContent = nombres.length + ' ' + tr(nombres.length === 1 ? 'exp.elemento' : 'exp.elementos');
    if (!nombres.length) {
      grid.append(Object.assign(document.createElement('p'), { className: 'muted', textContent: tr('exp.vacia') }));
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
    const filas = [[tr('exp.tipo'), tipoDe(e)]];
    if (e.hijos) filas.push([tr('exp.contiene'), Object.keys(e.hijos).length + ' ' + tr('exp.elementos')]);
    if (e.proyecto) filas.push([tr('exp.abre'), tr('exp.abre.ficha')]);
    if (e.texto) filas.push([tr('exp.abre'), tr('exp.abre.cat')]);
    if (e.accion === 'vcard') filas.push([tr('atajos.accion'), tr('exp.accion.vcard')]);
    if (e.tpl) filas.push([tr('exp.abre'), tr('exp.abre.ventana')]);
    const h3 = document.createElement('h3');
    h3.textContent = nombre;
    const dl = document.createElement('dl');
    dl.className = 'ficha';
    for (const [k, v] of filas) {
      const dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = k; dd.textContent = v;
      dl.append(dt, dd);
    }
    info.replaceChildren(h3, dl, Object.assign(document.createElement('p'), { className: 'muted', textContent: tr('exp.doble') }));
  }

  function abrir(nombre, e) {
    if (e.hijos) { historial.push([...ruta]); ruta = [...ruta, nombre]; return pintar(); }
    if (e.tpl) return openWin(T(e.tpl));
    if (e.accion === 'vcard') return descargarVcard();
    if (e.proyecto) return abrirProyecto(e.proyecto);
    if (e.texto) return openWin(T('terminal')).api?.run('cat ' + nombre);
  }

  body.querySelector('[data-act="atras"]').onclick = () => { if (historial.length) { ruta = historial.pop(); pintar(); } };
  body.querySelector('[data-act="arriba"]').onclick = () => { if (ruta.length) { historial.push([...ruta]); ruta = ruta.slice(0, -1); pintar(); } };
  // Accesos rápidos: cv.pdf, la carpeta de proyectos y la tarjeta de contacto.
  body.querySelector('.exp-acc').onclick = e => {
    const b = e.target.closest('[data-rapido]');
    if (!b) return;
    const nombre = b.dataset.rapido;
    if (nombre === 'Proyectos') { historial.push([...ruta]); ruta = ['Proyectos']; return pintar(); }
    abrir(nombre, FS[nombre]);
  };
  pintar();
  // Al cambiar de idioma se vuelve a dibujar la carpeta (las etiquetas fijas ya las traduce traducir()).
  return { idioma: () => { pintar(); info.replaceChildren(); } };
};

// Botones delegados (las ventanas se crean al abrirlas): descargar el CV y ejecutar algo en la terminal.
document.addEventListener('click', e => {
  if (e.target.closest('[data-cv]')) descargarCv();
  const t = e.target.closest('[data-abrir-terminal]');
  if (t) openWin(T('terminal')).api?.run(t.dataset.abrirTerminal);
});

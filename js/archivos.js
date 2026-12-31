// Archivos: sistema de archivos virtual del escritorio (carpetas, programas y documentos del sistema).
// El explorador está en explorador.js y la gestión de archivos del usuario en gestion.js.
// Cada entrada es una carpeta (tiene "hijos"), un archivo que abre una app (tpl),
// un proyecto que abre el centro de software (proyecto), un texto (texto) o una acción: "vcard" (tarjeta).

// EDITA AQUÍ: los proyectos. Los usan el centro de software, la terminal, el arranque, el buscador y el calendario.
// destacado: sale primero en el centro. resumen: el problema que resuelve (la ficha del centro).
// demo: URL de la demo solo si está confirmada; si es null, la ficha muestra solo el código y el detalle.
// creado: fecha del repo en GitHub.
const GH = 'https://github.com/Matthew-Garay/', PAGES = 'https://matthew-garay.github.io/';
const PROYECTOS = [
  { id: 'supportly', nombre: 'Supportly', stack: 'Rust · Tauri · WebRTC', icon: 'monitor', creado: '2026-12-26', destacado: true,
    resumen: 'Ayudar a alguien con su PC sin cuentas, sin servidor propio y sin abrir puertos.',
    desc: 'Soporte remoto para Windows, gratuito y de código abierto: un código, una contraseña y conexión directa.',
    problema: 'Ayudar a alguien a distancia no debería exigir cuentas, pagos ni confiar la contraseña a un servidor.',
    solucion: 'Una app de escritorio en Rust y Tauri: quien recibe la ayuda dicta un código de 9 números y una contraseña de 6 caracteres. La contraseña nunca viaja: ambos equipos usan SPAKE2 para acordar una clave, y el servidor de señalización no puede suplantar a ninguno.',
    resultado: 'Instalador de unos 1,7 MB, sin cuentas ni telemetría. Durante la sesión, quien recibe la ayuda puede quitar o devolver permisos, chatear y enviar archivos de hasta 300 MB. Código abierto con licencia MIT.',
    img: 'supportly', alto: 748, alt: 'Supportly: página de inicio con el código de 9 números y la contraseña de un solo uso para la sesión', demo: PAGES + 'supportly/' },
  { id: 'rutas-cdmx', nombre: 'Rutas CDMX', stack: 'TypeScript · Expo (React Native)', icon: 'globe', creado: '2026-12-27', destacado: true,
    resumen: 'Planear un viaje en transporte público de la CDMX, incluso sin señal.',
    desc: 'App para Android e iOS que planea viajes en Metro, Metrobús, Trolebús, Tren Ligero y más, y funciona sin conexión.',
    problema: 'Moverse por la Ciudad de México implica combinar varias redes, líneas y transbordos, y muchas veces no hay señal para consultar un mapa.',
    solucion: 'Calcula las rutas en el teléfono: hasta 3 alternativas con caminata, esperas, transbordos y tarifa, con mapa o esquema sin conexión. Casa, Trabajo y recientes se guardan solo en el teléfono.',
    resultado: 'Sin cuentas ni analítica. Cubre Metro, Metrobús, Trolebús, Tren Ligero, Cablebús, RTP, Tren Suburbano, Tren Interurbano, Mexibús y Mexicable, con búsqueda tolerante a acentos y errores de dedo. Es un proyecto independiente, sin afiliación con el Gobierno de la Ciudad de México ni con los operadores.',
    demo: null },
  { id: 'price-signal', nombre: 'Price Signal', stack: 'JavaScript · Python · Chrome (MV3)', icon: 'calc', creado: '2026-12-23',
    resumen: 'Saber cuándo baja un precio sin revisar cada tienda a mano.',
    desc: 'Extensión de Chrome y bot en GitHub Actions que siguen precios, guardan su historial y avisan al llegar a tu precio.',
    problema: 'Comparar precios entre tiendas exige abrir cada una, recordar cuánto costaba antes y calcular el total con envío e impuestos.',
    solucion: 'Sigues productos pegando su enlace. La extensión guarda el historial, muestra mínimo y promedio, calcula el costo total y avisa al bajar a tu precio objetivo. Un bot revisa las URLs exactas cada 3 horas en GitHub Actions y respeta robots.txt.',
    resultado: 'Exporta a CSV y guarda respaldos en JSON. Recomienda la tienda más barata entre las que sigues y marca como bloqueado un producto cuya tienda pide inicio de sesión o captcha. Amazon queda fuera por sus términos de uso.',
    demo: null },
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
    demo: PAGES + 'simulador-terminal/', vivo: true },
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
    img: 'side-b', alto: 748, alt: 'SIDE B: escritorio con un disco y una tarjeta que muestran la canción que suena', demo: PAGES + 'SIDE-B/', vivo: true },
  { id: 'MG-Toolkit', nombre: 'MG-Toolkit', stack: 'Batch', icon: 'settings', creado: '2026-11-17', destacado: true,
    resumen: 'Limpieza, optimización y reparación de Windows 10 y 11 en un solo archivo.',
    desc: 'Herramientas de limpieza, optimización y reparación de Windows 10 y 11 en un solo archivo .bat.',
    demo: null },
  { id: 'museo-3d', nombre: 'Museo 3D', stack: 'HTML · Three.js', icon: 'paint', creado: '2026-12-05',
    resumen: 'Visitar un museo de arte en 3D desde el navegador, sin instalar nada.',
    desc: 'Museo de arte en 3D dentro del navegador, hecho con Three.js.', img: 'museo-3d', alt: 'Museo Umbral: sala de pinturas en 3D con la portada de la galería', demo: PAGES + 'museo-3d/', vivo: true },
  { id: 'qr-studio', nombre: 'QR Studio', stack: 'JavaScript', icon: 'chip', creado: '2026-10-19',
    resumen: 'Crear códigos QR con logo, patrones y colores sin salir del navegador.',
    desc: 'Generador de códigos QR con logo, patrones, colores y degradados.', img: 'qr-studio', alto: 748, alt: 'QR Studio: generador de códigos QR con controles de color, patrón y logo', demo: PAGES + 'qr-studio/', vivo: true },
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
// fijo: true marca los archivos del sistema; no se pueden renombrar, mover a la papelera ni editar.
const DOCUMENTOS = {
  'sobre-mi.md':      { icon: 'sobre', tpl: 'sobre', fijo: true },
  'habilidades.tree': { icon: 'chip', tpl: 'habilidades', fijo: true },
  'cv.pdf':           { icon: 'pdf', tpl: 'cv', fijo: true },
  'contacto.vcf':     { icon: 'mail', tpl: 'contacto', texto: () => contactoTexto(), fijo: true },
};
const JUEGOS = {
  'tetris':    { icon: 'tetris', tpl: 'tetris' },
  '2048':      { icon: 'tile', tpl: '2048' },
  'pong':      { icon: 'pong', tpl: 'pong' },
  'serpiente': { icon: 'snake', tpl: 'serpiente' },
  'buscaminas': { icon: 'mine', tpl: 'buscaminas' },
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
  'Juegos':       { hijos: JUEGOS },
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
    'FN:Matthew Garay', 'ORG:' + tr('vcard.org'),
    'TITLE:' + tr('vcard.titulo'),
    correo ? `EMAIL;TYPE=INTERNET:${correo}` : null,
    telefono ? `TEL;TYPE=CELL:+${telefono}` : null,
    'URL:https://github.com/Matthew-Garay',
    'URL:https://linkedin.com/in/matthewgarayperez',
    'NOTE:' + tr('vcard.nota'),
    'END:VCARD',
  ].filter(Boolean).join('\r\n');
  const url = URL.createObjectURL(new Blob([texto], { type: 'text/vcard' }));
  descargarArchivo(url, 'matthew-garay.vcf');
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ¿Existe assets/cv.pdf? Se comprueba antes de mostrarlo o descargarlo, para no servir una página de error.
// Un 200 no basta: si el archivo falta, algunos hosts sirven la portada con estado 200. Hay que ser un PDF.
const hayCv = () => fetch('assets/cv.pdf', { method: 'HEAD', cache: 'no-store' })
  .then(r => r.ok && (r.headers.get('content-type') || '').includes('pdf'), () => false);

async function descargarCv() {
  if (!(await hayCv())) return notificar(tr('cv.preparacion'));
  descargarArchivo('assets/cv.pdf', 'Matthew-Garay-CV.pdf');
  notificar(tr('cv.descargando'));
}

// Tarjeta de contacto en texto (cat contacto.vcf).
function contactoTexto() {
  return [
    'MATTHEW GARAY',
    tr('boot.rol'),
    '',
    tr('hire.l.correo').padEnd(11) + correoDeContacto(),
    ...(telefonoDeContacto() ? [tr('hire.l.telefono').padEnd(11) + telefonoDeContacto().replace(/^\+52/, '')] : []),
    'linkedin   linkedin.com/in/matthewgarayperez',
    'github     github.com/Matthew-Garay',
    '',
    tr('contacto.guardar'),
  ].join('\n');
}

// Resumen del CV en texto (cat cv.txt). Se arma con el contenido de "sobre mí" y los proyectos destacados.
function cvTexto() {
  const sobre = plantilla('sobre');
  const txt = el => el.textContent.trim().replace(/\s+/g, ' ');
  const tec = [...sobre.querySelectorAll('.tecnologias dt')].map(dt => `  ${txt(dt).padEnd(18)}${txt(dt.nextElementSibling)}`);
  return [
    'MATTHEW GARAY',
    txt(sobre.querySelector('.hero-etiqueta')),
    `${txt(sobre.querySelectorAll('.ficha dd')[1])} · ${correoDeContacto()} · linkedin.com/in/matthewgarayperez`,
    '', tr('cv.txt.formacion'), '  ' + txt(sobre.querySelector('.ficha dd')),
    '', tr('cv.txt.experiencia'), '  ' + txt(sobre.querySelector('.puesto strong')),
    ...[...sobre.querySelectorAll('.puesto li')].map(li => '  - ' + txt(li)),
    '', tr('cv.txt.proyectos'),
    ...PROYECTOS.filter(p => p.destacado).map(p => `  - ${nombreDe(p)} (${stackDe(p)}): ${STR['res.' + p.id] ? tr('res.' + p.id) : p.resumen}`),
    '', 'STACK', ...tec,
    '', tr('cv.txt.pdf'),
  ].join('\n');
}

// Visor de documentos: muestra assets/cv.pdf dentro de la ventana, o un aviso si aún no está subido.
APPS.visor = async body => {
  body.innerHTML = '<p class="muted" data-i18n="visor.abriendo">Abriendo cv.pdf…</p>';
  if (await hayCv()) {
    body.innerHTML = `<div class="visor">
      <p class="acciones visor-barra"><button class="btn primario" data-cv data-i18n="visor.descargar">Descargar PDF</button>
        <a class="btn" href="assets/cv.pdf" target="_blank" rel="noopener" data-i18n="visor.pestana">Abrir en otra pestaña</a></p>
      <iframe src="assets/cv.pdf" data-i18n-attr="title:visor.titulo" title="CV de Matthew Garay"></iframe></div>`;
  } else {
    body.innerHTML = `<div class="visor-vacio">${ICONO('pdf')}
      <h3 data-i18n="visor.prep-titulo">CV en preparación</h3>
      <p class="muted" data-i18n="visor.prep-texto">La versión en PDF llega pronto. Mientras tanto, mi experiencia está en LinkedIn y el resumen en cv.txt.</p>
      <p class="acciones"><a class="btn primario" href="https://linkedin.com/in/matthewgarayperez" target="_blank" rel="noopener" data-i18n="visor.linkedin">Abrir LinkedIn</a>
        <button class="btn" data-abrir-terminal="cat cv.txt" data-i18n="visor.ver-txt">Ver cv.txt</button></p></div>`;
  }
  traducir(body);
};

const APPS_DE_PROGRAMA = ['navegador', 'terminal', 'notas', 'calculadora', 'serpiente', 'monitor', 'actividad', 'buscaminas', 'lienzo', 'sistema', 'atajos', 'tetris', '2048', 'pong'];
const tipoDe = e => e.hijos ? tr('exp.tipo.carpeta')
  : e.tpl === 'cv' ? 'PDF'
  : e.proyecto ? tr('exp.tipo.proyecto')
  : e.texto && !e.tpl ? tr('exp.tipo.texto')
  : e.accion ? tr('exp.tipo.accion')
  : APPS_DE_PROGRAMA.includes(e.tpl) ? tr('exp.tipo.programa')
  : tr('exp.tipo.documento');


// Botones delegados (las ventanas se crean al abrirlas): descargar el CV y ejecutar algo en la terminal.
document.addEventListener('click', e => {
  if (e.target.closest('[data-cv]')) descargarCv();
  const t = e.target.closest('[data-abrir-terminal]');
  if (t) openWin(T('terminal')).api?.run(t.dataset.abrirTerminal);
});

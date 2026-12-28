// Gestión de archivos: lo que se crea, renombra o manda a la papelera dentro de Documentos se guarda en este navegador
// (localStorage, clave mos-archivos). La terminal y el explorador leen el mismo árbol, así que ven los mismos cambios.
// Los archivos del sistema (sobre-mi.md, contacto.vcf...) llevan fijo: true y no se pueden cambiar.

const CLAVE_ARCHIVOS = 'mos-archivos';

const nodoTexto = (contenido = '') => {
  const n = { icon: 'doc', usuario: true, contenido, texto: () => n.contenido };
  return n;
};
const nodoCarpeta = (hijos = {}) => ({ icon: 'folder', usuario: true, hijos });

// Solo se guarda lo que creó la persona: los archivos del sistema siempre vienen del código.
function aDatos(hijos) {
  const out = {};
  for (const [k, n] of Object.entries(hijos)) {
    if (!n.usuario || n.fijo) continue;
    const d = n.hijos ? { h: aDatos(n.hijos) } : { c: n.contenido };
    if (n.origen) d.o = n.origen;
    out[k] = d;
  }
  return out;
}
function desdeDatos(datos) {
  return Object.fromEntries(Object.entries(datos || {}).map(([k, d]) => {
    const n = d.h ? nodoCarpeta(desdeDatos(d.h)) : nodoTexto(String(d.c ?? ''));
    if (d.o) n.origen = d.o;
    return [k, n];
  }));
}

function guardarArchivos() {
  try {
    localStorage.setItem(CLAVE_ARCHIVOS, JSON.stringify({ d: aDatos(DOCUMENTOS), p: aDatos(FS.Papelera.hijos) }));
  } catch {
    notificar(tr('exp.err.guardar'));
  }
}

// Al cargar la página se recupera lo guardado antes de que el escritorio y la terminal lo usen.
(function cargarArchivos() {
  let g = null;
  try { g = JSON.parse(localStorage.getItem(CLAVE_ARCHIVOS) || 'null'); } catch { g = null; }
  if (!g) return;
  Object.assign(DOCUMENTOS, desdeDatos(g.d));
  Object.assign(FS.Papelera.hijos, desdeDatos(g.p));
})();

// ---------- Operaciones (devuelven una clave de error o null si salió bien) ----------

const claveNombre = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const escribible = ruta => ruta.length >= 1 && ruta[0] === 'Documentos';
// Una carpeta puede haber desaparecido (se mandó a la papelera): en ese caso devuelve null en vez de fallar.
const nodoSeguro = ruta => { try { return nodoEn(ruta); } catch { return null; } };

function errorNombre(nombre, hijos) {
  const n = (nombre || '').trim();
  if (!n || n.length > 80 || /[\\/]/.test(n) || n === '.' || n === '..') return 'exp.err.nombre';
  if (Object.keys(hijos).some(k => claveNombre(k) === claveNombre(n))) return 'exp.err.existe';
  return null;
}

// Nombre libre en un destino: "nota.txt" → "nota (2).txt" si ya existe.
function nombreLibre(hijos, nombre) {
  if (!hijos[nombre]) return nombre;
  const punto = nombre.lastIndexOf('.');
  const base = punto > 0 ? nombre.slice(0, punto) : nombre;
  const ext = punto > 0 ? nombre.slice(punto) : '';
  for (let i = 2; ; i++) {
    const candidato = `${base} (${i})${ext}`;
    if (!hijos[candidato]) return candidato;
  }
}

function crearElemento(ruta, nombre, crear) {
  if (!escribible(ruta)) return 'exp.err.solo-lectura';
  const hijos = nodoEn(ruta).hijos;
  const err = errorNombre(nombre, hijos);
  if (err) return err;
  hijos[nombre.trim()] = crear();
  guardarArchivos();
  return null;
}
const crearCarpeta = (ruta, nombre) => crearElemento(ruta, nombre, () => nodoCarpeta());
const crearTexto = (ruta, nombre) => crearElemento(ruta, nombre, () => nodoTexto());

function renombrar(ruta, viejo, nuevo) {
  if (!escribible(ruta)) return 'exp.err.solo-lectura';
  const hijos = nodoEn(ruta).hijos;
  const e = hijos[viejo];
  if (!e) return 'exp.err.nombre';
  if (e.fijo) return 'exp.err.fijo';
  // Si solo cambian mayúsculas o acentos, no se compara con el nombre que ya tiene el elemento.
  const err = claveNombre(nuevo.trim()) === claveNombre(viejo) ? null : errorNombre(nuevo, hijos);
  if (err) return err;
  // Se rehace el objeto para conservar el orden de las entradas.
  const orden = Object.entries(hijos).map(([k, v]) => [k === viejo ? nuevo.trim() : k, v]);
  for (const k of Object.keys(hijos)) delete hijos[k];
  Object.assign(hijos, Object.fromEntries(orden));
  guardarArchivos();
  return null;
}

// Mandar a la papelera: el elemento se guarda con su carpeta de origen para poder restaurarlo.
function enPapelera(ruta, nombre) {
  if (!escribible(ruta)) return 'exp.err.solo-lectura';
  const hijos = nodoEn(ruta).hijos;
  const e = hijos[nombre];
  if (!e) return 'exp.err.nombre';
  if (e.fijo) return 'exp.err.fijo';
  delete hijos[nombre];
  e.origen = [...ruta];
  const papelera = FS.Papelera.hijos;
  papelera[nombreLibre(papelera, nombre)] = e;
  guardarArchivos();
  return null;
}

// Restaura en su carpeta de origen (o en Documentos si ya no existe o no se puede escribir).
function restaurar(nombre) {
  const papelera = FS.Papelera.hijos;
  const e = papelera[nombre];
  if (!e) return { error: 'exp.err.nombre' };
  let destino = e.origen || ['Documentos'];
  if (!escribible(destino) || !nodoSeguro(destino)?.hijos) destino = ['Documentos'];
  const hijos = nodoEn(destino).hijos;
  delete papelera[nombre];
  delete e.origen;
  hijos[nombreLibre(hijos, nombre)] = e;
  guardarArchivos();
  return { destino };
}

function eliminarDefinitivo(nombre) {
  if (!FS.Papelera.hijos[nombre]) return 'exp.err.nombre';
  delete FS.Papelera.hijos[nombre];
  guardarArchivos();
  return null;
}

function vaciarPapelera() {
  for (const k of Object.keys(FS.Papelera.hijos)) delete FS.Papelera.hijos[k];
  guardarArchivos();
}

// ---------- Editor de texto: una sola ventana. Abrir otro archivo guarda el actual. ----------
// El texto se guarda solo mientras se escribe (con una pausa corta), así que cerrar la ventana no pierde nada.
APPS.editor = body => {
  body.innerHTML = `<div class="editor">
    <div class="editor-barra">
      <span class="editor-ruta muted"></span>
      <span class="editor-estado muted" aria-live="polite"></span>
    </div>
    <textarea class="editor-texto" spellcheck="false" aria-label="${tr('editor.texto')}"></textarea>
  </div>`;
  const ta = body.querySelector('textarea'), ruta = body.querySelector('.editor-ruta'), estado = body.querySelector('.editor-estado');
  let actual = null, actualRuta = [], pendiente = null;

  const pintarEstado = () => {
    if (!actual) return;
    estado.textContent = actual.fijo ? tr('editor.solo-lectura') : (pendiente ? tr('editor.guardando') : tr('editor.guardado'));
  };
  // Escribe el texto en el nodo y en localStorage.
  function volcar() {
    clearTimeout(pendiente); pendiente = null;
    if (!actual || actual.fijo) return;
    if (actual.contenido !== ta.value) { actual.contenido = ta.value; guardarArchivos(); }
    pintarEstado();
  }
  ta.addEventListener('input', () => {
    if (!actual || actual.fijo) return;
    clearTimeout(pendiente);
    pendiente = setTimeout(volcar, 400);
    pintarEstado();
  });
  body.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S')) { e.preventDefault(); volcar(); pintarEstado(); }
  });

  function abrir(nombre, nodo, rutaArchivo) {
    volcar();
    actual = nodo;
    actualRuta = rutaArchivo;
    ta.value = nodo.contenido;
    ta.readOnly = !!nodo.fijo;
    ruta.textContent = '~' + [...rutaArchivo, nombre].map(n => '/' + n).join('');
    pintarEstado();
    ta.focus();
  }
  // Al cerrar la ventana no hay evento que lo capture; por eso el texto ya se guardó con la pausa de 400 ms.
  return { abrir, idioma: () => pintarEstado() };
};

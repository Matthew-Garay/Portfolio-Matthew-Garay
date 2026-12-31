// Comprobaciones estáticas del escritorio: no abren el navegador, leen los archivos.
// Atrapan errores que antes solo aparecían en el navegador: una plantilla que falta,
// una clave de idioma sin traducir, un nombre repetido entre scripts o una versión sin actualizar.
// Ejecuta: node --test
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const raiz = path.join(__dirname, '..');
const leer = ruta => fs.readFileSync(path.join(raiz, ruta), 'utf8');
// Sin comentarios HTML: un comentario que menciona data-i18n no es un uso real.
const html = leer('index.html').replace(/<!--[\s\S]*?-->/g, '');
const i18n = leer('js/i18n.js');
const jsFiles = fs.readdirSync(path.join(raiz, 'js')).filter(f => f.endsWith('.js')).sort();
const codigo = Object.fromEntries(jsFiles.map(f => [f, leer('js/' + f)]));
const todoJs = Object.values(codigo).join('\n');

// Claves de i18n.js: cada línea "  'clave': [ ... ]," con sus traducciones entre comillas.
const TOKEN = /'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"/g;
const STR = {};
for (const linea of i18n.split(/\r?\n/)) {
  const m = linea.match(/^\s*'([^']+)':\s*\[(.*)\],?\s*$/);
  if (m) STR[m[1]] = (m[2].match(TOKEN) || []);
}
const claves = Object.keys(STR);
const plantillas = [...html.matchAll(/<template id="([^"]+)"/g)].map(m => m[1]);

test('cada clave de idioma tiene exactamente seis traducciones', () => {
  const malas = claves.filter(k => STR[k].length !== 6).map(k => `${k} (${STR[k].length})`);
  assert.deepEqual(malas, []);
});

test('todo tr("clave") que usa el código existe en i18n.js', () => {
  const usadas = new Set([...todoJs.matchAll(/\btr\('([^']+)'\s*[,)]/g)].map(m => m[1]));
  const faltan = [...usadas].filter(k => !claves.includes(k));
  assert.deepEqual(faltan, []);
});

test('todo data-i18n y data-i18n-attr de index.html existe en i18n.js', () => {
  const usadas = new Set();
  for (const m of html.matchAll(/data-i18n(?:-html)?="([^"$]+)"/g)) usadas.add(m[1]);
  for (const m of html.matchAll(/data-i18n-attr="([^"]+)"/g)) {
    for (const par of m[1].split(';')) usadas.add(par.slice(par.indexOf(':') + 1));
  }
  const faltan = [...usadas].filter(k => !claves.includes(k));
  assert.deepEqual(faltan, []);
});

test('todo T("id") del código apunta a una plantilla de index.html', () => {
  const usadas = new Set([...todoJs.matchAll(/\bT\('([^']+)'\)/g)].map(m => m[1]));
  const faltan = [...usadas].filter(id => !plantillas.includes(id));
  assert.deepEqual(faltan, []);
});

test('cada plantilla con data-app tiene su APPS.<nombre> en el código', () => {
  const apps = new Set([...todoJs.matchAll(/^APPS(?:\.(\w+)|\['([^']+)'\])\s*=/gm)].map(m => m[1] || m[2]));
  const faltan = [...html.matchAll(/<template id="[^"]+"[^>]*data-app="([^"]+)"/g)]
    .map(m => m[1]).filter(a => !apps.has(a));
  assert.deepEqual(faltan, []);
});

test('las apps fijadas en el dock existen como plantilla', () => {
  const bloque = todoJs.match(/const FIJADAS = \[([^\]]*)\]/);
  assert.ok(bloque, 'no se encontró FIJADAS en el código');
  const fijadas = [...bloque[1].matchAll(/'([^']+)'/g)].map(m => m[1]);
  assert.deepEqual(fijadas.filter(id => !plantillas.includes(id)), []);
});

test('ningún nombre de nivel superior está declarado en dos scripts', () => {
  // Los scripts comparten el ámbito global: dos "const hora" rompen el escritorio entero.
  const dueno = new Map();
  const repetidos = [];
  for (const [archivo, texto] of Object.entries(codigo)) {
    for (const m of texto.matchAll(/^(?:const|let|var|function|class|async function)\s+([A-Za-z_$][\w$]*)/gm)) {
      const nombre = m[1];
      if (dueno.has(nombre) && dueno.get(nombre) !== archivo) repetidos.push(`${nombre}: ${dueno.get(nombre)} y ${archivo}`);
      else dueno.set(nombre, archivo);
    }
  }
  assert.deepEqual(repetidos, []);
});

test('los scripts y estilos que enlaza index.html existen', () => {
  const rutas = [...html.matchAll(/(?:src|href)="((?:js|css)\/[^"?]+)/g)].map(m => m[1]);
  assert.ok(rutas.length > 0);
  assert.deepEqual(rutas.filter(r => !fs.existsSync(path.join(raiz, r))), []);
});

test('index.html tiene la versión actual de cada archivo (ejecuta node scripts/version.js)', () => {
  // Mismo cálculo que scripts/version.js (con finales de línea CRLF → LF): si un archivo cambió y no se versionó, esta prueba falla.
  const viejas = [];
  for (const m of html.matchAll(/(?:src|href)="((?:js|css)\/[^"?]+)\?v=([0-9a-f]+)"/g)) {
    const contenido = fs.readFileSync(path.join(raiz, m[1]), 'utf8').replace(/\r\n/g, '\n');
    const hash = crypto.createHash('sha256').update(contenido).digest('hex').slice(0, 10);
    if (hash !== m[2]) viejas.push(m[1]);
  }
  assert.deepEqual(viejas, []);
});

test('la app instalable tiene un manifiesto válido y sus iconos existen', () => {
  const manifiesto = JSON.parse(leer('manifest.webmanifest'));
  assert.equal(manifiesto.display, 'standalone');
  const faltan = manifiesto.icons.map(i => i.src).filter(src => !fs.existsSync(path.join(raiz, src)));
  assert.deepEqual(faltan, []);
  assert.ok(fs.existsSync(path.join(raiz, 'sw.js')), 'falta sw.js');
});

test('la página 404 existe y el sitio no usa noindex', () => {
  assert.ok(fs.existsSync(path.join(raiz, '404.html')), 'falta 404.html');
  const todas = ['index.html', '404.html', ...jsFiles.map(f => 'js/' + f)].map(f => leer(f));
  assert.ok(!todas.some(t => /noindex/i.test(t)), 'hay noindex en el sitio');
});

test('robots.txt deja fuera las páginas de prueba', () => {
  assert.match(leer('robots.txt'), /Disallow: \/test\//);
});

test('el flujo de CI corre las pruebas y las insignias apuntan a él', () => {
  assert.match(leer('.github/workflows/pruebas.yml'), /node --test/);
  for (const f of ['README.md', 'README.es.md', 'README.en.md', 'README.pt.md', 'README.fr.md', 'README.zh.md', 'README.hi.md']) {
    assert.match(leer(f), /workflows\/pruebas\.yml\/badge\.svg/, f);
  }
});

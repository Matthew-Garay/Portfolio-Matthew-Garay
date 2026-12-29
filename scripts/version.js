// Versiona los archivos locales de index.html según su contenido: js/x.js?v=<hash>.
// Así el navegador pide un archivo nuevo solo cuando cambia, sin depender del caché de Cloudflare.
// Ejecuta después de editar: node scripts/version.js
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const raiz = path.join(__dirname, '..');
const html = path.join(raiz, 'index.html');
const original = fs.readFileSync(html, 'utf8');

// Atributos src/href que apuntan a js/ o css/ (las URLs externas no se tocan).
const re = /(src|href)="((?:js|css)\/[^"?]+)(?:\?v=[^"]*)?"/g;
let cambios = 0;
const nuevo = original.replace(re, (_, attr, ruta) => {
  const archivo = path.join(raiz, ruta);
  if (!fs.existsSync(archivo)) throw new Error('No existe ' + ruta + ' (referenciado en index.html)');
  const hash = crypto.createHash('sha256').update(fs.readFileSync(archivo)).digest('hex').slice(0, 10);
  cambios++;
  return `${attr}="${ruta}?v=${hash}"`;
});

if (nuevo !== original) fs.writeFileSync(html, nuevo, 'utf8');
console.log(`Versiones revisadas: ${cambios} archivos${nuevo !== original ? ' (index.html actualizado)' : ' (sin cambios)'}`);

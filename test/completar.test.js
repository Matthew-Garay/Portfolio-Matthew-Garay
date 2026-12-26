// Pruebas del autocompletado de la terminal. Ejecuta: node --test test/
const test = require('node:test');
const assert = require('node:assert/strict');
const { completar } = require('../js/util.js');

test('una coincidencia completa la palabra', () => {
  assert.deepEqual(completar('ne', ['neofetch', 'ls']), { valor: 'neofetch', opciones: ['neofetch'] });
});

test('varias coincidencias completan el prefijo común y devuelven la lista', () => {
  assert.deepEqual(completar('c', ['cat', 'cd', 'cv', 'ls']), { valor: 'c', opciones: ['cat', 'cd', 'cv'] });
  assert.deepEqual(completar('cat cv', ['cv.txt', 'cv.pdf', 'sobre-mi.md']), { valor: 'cat cv.', opciones: ['cv.txt', 'cv.pdf'] });
});

test('completa solo la última palabra', () => {
  assert.deepEqual(completar('cat so', ['sobre-mi.md']), { valor: 'cat sobre-mi.md', opciones: ['sobre-mi.md'] });
});

test('sin coincidencias deja la entrada igual', () => {
  assert.deepEqual(completar('zz', ['ls']), { valor: 'zz', opciones: [] });
});

test('ignora mayúsculas y acentos al comparar', () => {
  assert.deepEqual(completar('cd doc', ['Documentos/']), { valor: 'cd Documentos/', opciones: ['Documentos/'] });
});

test('entrada vacía no completa nada', () => {
  assert.deepEqual(completar('', ['ls', 'cd']), { valor: '', opciones: [] });
});

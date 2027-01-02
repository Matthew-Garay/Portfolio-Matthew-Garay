// Pruebas de la lógica de los juegos (Tetris y 2048). Ejecuta: node --test
const test = require('node:test');
const assert = require('node:assert/strict');
const { rotarPieza, limpiarLineas, mover2048, hayMovimientos2048, partirTexto } = require('../js/util.js');

test('rotar una pieza en T la gira en sentido horario', () => {
  assert.deepEqual(rotarPieza([[1, 2], [3, 4]]), [[3, 1], [4, 2]]);
  assert.deepEqual(rotarPieza([[0, 1, 0], [1, 1, 1]]), [[1, 0], [1, 1], [1, 0]]);
});

test('un mensaje largo se reparte en líneas que caben y no pierde palabras', () => {
  const medir = s => s.length;
  assert.deepEqual(partirTexto('Pulsa Espacio o Enter para empezar', 21, medir), ['Pulsa Espacio o Enter', 'para empezar']);
  assert.deepEqual(partirTexto('pausa', 21, medir), ['pausa']);
  assert.deepEqual(partirTexto('unapalabramuylarga y ya', 5, medir), ['unapalabramuylarga', 'y ya']);
});

test('limpiar líneas quita las completas y baja el resto', () => {
  const tab = [
    [0, 0, 0],
    [1, 1, 1],
    [1, 0, 1],
  ];
  assert.deepEqual(limpiarLineas(tab), { tablero: [[0, 0, 0], [0, 0, 0], [1, 0, 1]], n: 1 });
});

test('2048: dos fichas iguales se unen una sola vez y suman puntos', () => {
  const r = mover2048([[2, 2, 4, 4], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], 'izq');
  assert.deepEqual(r.tablero[0], [4, 8, 0, 0]);
  assert.equal(r.puntos, 12);
  assert.equal(r.movio, true);
});

test('2048: moverse a la derecha une desde el lado derecho', () => {
  const r = mover2048([[2, 2, 4, 4], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], 'der');
  assert.deepEqual(r.tablero[0], [0, 0, 4, 8]);
});

test('2048: hacia arriba y hacia abajo trabajan por columnas', () => {
  const tab = [[2, 0, 0, 0], [2, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
  assert.deepEqual(mover2048(tab, 'arr').tablero.map(f => f[0]), [4, 0, 0, 0]);
  assert.deepEqual(mover2048([[2, 0], [2, 0]], 'aba').tablero, [[0, 0], [4, 0]]);
});

test('2048: un movimiento que no cambia nada no se cuenta', () => {
  const r = mover2048([[2, 4], [8, 16]], 'izq');
  assert.equal(r.movio, false);
  assert.equal(r.puntos, 0);
});

test('2048: detecta cuándo ya no hay movimientos', () => {
  assert.equal(hayMovimientos2048([[2, 4], [8, 16]]), false);
  assert.equal(hayMovimientos2048([[2, 4], [8, 8]]), true);
  assert.equal(hayMovimientos2048([[2, 4], [8, 0]]), true);
});

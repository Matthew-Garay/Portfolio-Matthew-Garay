// Utilidades puras (sin DOM). Se cargan en el navegador y también en las pruebas de node (test/).

// Autocompletado de la terminal: completa la última palabra de la entrada con los candidatos.
// Una coincidencia: la palabra entera. Varias: el prefijo común y la lista para mostrarla.
function completar(entrada, candidatos) {
  const corte = entrada.lastIndexOf(' ') + 1;
  const antes = entrada.slice(0, corte), palabra = entrada.slice(corte);
  if (!palabra) return { valor: entrada, opciones: [] };
  const clave = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const opciones = candidatos.filter(c => clave(c).startsWith(clave(palabra)));
  if (!opciones.length) return { valor: entrada, opciones };
  let comun = opciones[0];
  for (const o of opciones) while (!clave(o).startsWith(clave(comun))) comun = comun.slice(0, -1);
  // Si el prefijo común no alarga lo escrito, se conserva lo que escribió la persona.
  return { valor: antes + (comun.length > palabra.length ? comun : palabra), opciones };
}

// Tetris: gira una pieza (matriz de filas) 90° en sentido horario.
function rotarPieza(m) {
  const h = m.length, w = m[0].length;
  return Array.from({ length: w }, (_, r) => Array.from({ length: h }, (_, c) => m[h - 1 - c][r]));
}

// Tetris: quita las filas completas y añade filas vacías arriba. Devuelve el tablero y cuántas filas se quitaron.
function limpiarLineas(tablero) {
  const filas = tablero.filter(f => f.some(c => !c));
  const quitadas = tablero.length - filas.length;
  const vacias = Array.from({ length: quitadas }, () => Array(tablero[0].length).fill(0));
  return { tablero: [...vacias, ...filas], n: quitadas };
}

// 2048: une una línea hacia la izquierda. Dos fichas iguales se unen una sola vez por movimiento.
function deslizarIzquierda(linea) {
  const v = linea.filter(x => x);
  const salida = [];
  let puntos = 0;
  for (let i = 0; i < v.length; i++) {
    if (i + 1 < v.length && v[i] === v[i + 1]) { salida.push(v[i] * 2); puntos += v[i] * 2; i++; }
    else salida.push(v[i]);
  }
  while (salida.length < linea.length) salida.push(0);
  return { linea: salida, puntos };
}

// 2048: mueve todo el tablero en una dirección ('izq', 'der', 'arr', 'aba'). Devuelve el tablero nuevo, los puntos y si algo se movió.
function mover2048(tab, dir) {
  const trasponer = m => m[0].map((_, c) => m.map(f => f[c]));
  const invertir = m => m.map(f => [...f].reverse());
  // Cada dirección se reduce a "hacia la izquierda" por filas, y luego se deshace.
  const leer = {
    izq: m => m.map(f => [...f]),
    der: m => invertir(m),
    arr: m => trasponer(m),
    aba: m => invertir(trasponer(m)),
  }[dir];
  const escribir = {
    izq: l => l,
    der: l => invertir(l),
    arr: l => trasponer(l),
    aba: l => trasponer(invertir(l)),
  }[dir];
  const res = leer(tab).map(deslizarIzquierda);
  const nuevo = escribir(res.map(r => r.linea));
  const movio = JSON.stringify(nuevo) !== JSON.stringify(tab);
  return { tablero: nuevo, puntos: res.reduce((s, r) => s + r.puntos, 0), movio };
}

// 2048: ¿queda algún movimiento? (una casilla vacía o dos fichas iguales vecinas).
function hayMovimientos2048(t) {
  return t.some((f, r) => f.some((c, k) =>
    !c || (k + 1 < f.length && f[k + 1] === c) || (r + 1 < t.length && t[r + 1][k] === c)));
}

// Reparte un texto en líneas de ancho máximo `max`; `medir` da el ancho de un texto.
function partirTexto(texto, max, medir) {
  const lineas = [];
  for (const palabra of texto.split(' ')) {
    const junta = lineas.length ? lineas[lineas.length - 1] + ' ' + palabra : '';
    if (junta && medir(junta) <= max) lineas[lineas.length - 1] = junta;
    else lineas.push(palabra);
  }
  return lineas;
}

if (typeof module !== 'undefined') module.exports = { completar, rotarPieza, limpiarLineas, mover2048, hayMovimientos2048, partirTexto };

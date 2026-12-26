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

if (typeof module !== 'undefined') module.exports = { completar };

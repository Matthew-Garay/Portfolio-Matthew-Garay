// Arranque: líneas de estado al estilo de un arranque de Linux (systemd) y luego la bienvenida.
// No tiene botón para saltarlo. Se muestra una vez por sesión del navegador;
// "reiniciar" en el menú de inicio lo vuelve a mostrar.
(async () => {
  const KEY = 'mos-arranque';
  const boot = document.getElementById('boot');
  if (!boot) return;
  if (sessionStorage.getItem(KEY)) return boot.remove();
  sessionStorage.setItem(KEY, '1');

  // Mientras arranca, el escritorio, el panel y la barra no reciben foco ni clics.
  const detras = ['desktop', 'panel', 'bar'].map(id => document.getElementById(id));
  const soltar = () => { detras.forEach(el => { el.inert = false; }); boot.remove(); };
  detras.forEach(el => { el.inert = true; });

  const log = boot.querySelector('.log');
  const carga = boot.querySelector('.carga');
  const logWrap = boot.querySelector('.log-wrap');
  const hello = boot.querySelector('.hello');
  const reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esperar = ms => new Promise(r => setTimeout(r, reducir ? 0 : ms));

  // Los números salen del contenido real de la página, no de valores escritos a mano.
  const entradas = (function contar(nodo) {
    return Object.values(nodo.hijos).reduce((s, e) => s + (e.hijos ? contar(e) : 1), 0);
  })({ hijos: FS });
  const proyectos = document.getElementById('proyectos').content.querySelectorAll('tbody tr').length;
  const grupos = (document.getElementById('habilidades').content.textContent.match(/[├└]──/g) || []).length;

  // Una línea nueva con la etiqueta en espera; devuelve la etiqueta para cambiarla al terminar.
  function linea(texto) {
    const div = document.createElement('div');
    div.className = 'ln';
    const tag = document.createElement('span');
    tag.className = 'tag wait';
    tag.textContent = '[ .... ]';
    div.append(tag, ' ' + texto);
    log.append(div);
    return { tag, div };
  }
  function cerrar({ tag, div }, ok, nota) {
    tag.className = 'tag ' + (ok ? 'ok' : 'fail');
    tag.textContent = ok ? '[  OK  ]' : '[FALLO ]';
    if (nota) div.append(' · ' + nota);
  }
  const BLOQUES = 24;
  function pintarCarga(hechos, total) {
    const pct = Math.round(hechos * 100 / total);
    const b = Math.round(pct * BLOQUES / 100);
    carga.textContent = `carga [${'█'.repeat(b)}${'░'.repeat(BLOQUES - b)}] ${String(pct).padStart(3)}%`;
  }

  // Cada tarea devuelve { ok, nota }. La de GitHub tiene tiempo máximo: si GitHub tarda, el arranque sigue.
  const local = async () => { await esperar(230); return { ok: true }; };
  const pasos = [
    [`Pantalla ${innerWidth}×${innerHeight}`, local],
    [`Montando sistema de archivos (${entradas} entradas)`, local],
    [`Cargando habilidades (${grupos} grupos)`, local],
    [`Cargando proyectos (${proyectos})`, local],
    ['Conectando con GitHub', async () => {
      const r = await Promise.race([cargarGitHub(), esperar(4000).then(() => null)]);
      if (!r) return { ok: false, nota: 'sin respuesta en 4 s, se continúa' };
      if (r.error) return { ok: false, nota: 'sin datos en vivo' };
      const commits = r.hoy.reduce((s, p) => s + p.n, 0);
      return { ok: true, nota: `${r.repos.length} repos · ${commits} commit(s) hoy` };
    }],
    ['Iniciando escritorio', local],
  ];

  try {
    let hechos = 0;
    pintarCarga(0, pasos.length);
    log.append(Object.assign(document.createElement('div'), { className: 'ln', textContent: 'Matthew OS 2.0 · arranque del sistema' }));
    for (const [texto, tarea] of pasos) {
      const l = linea(texto);
      const { ok, nota } = await tarea();
      cerrar(l, ok, nota);
      pintarCarga(++hechos, pasos.length);
      await esperar(80);
    }
    await esperar(250);
    logWrap.hidden = true;
    hello.hidden = false;
    await esperar(1500);
    boot.classList.add('out');
    await esperar(450);
  } finally {
    // Pase lo que pase, el escritorio vuelve a estar disponible.
    soltar();
  }
})();

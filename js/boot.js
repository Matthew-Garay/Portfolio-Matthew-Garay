// Arranque: marca, puntos de carga y el estado de cada paso; luego la bienvenida y el escritorio.
// No tiene botón para saltarlo. Se muestra una vez por sesión del navegador;
// "Ver el arranque otra vez" en Ajustes lo vuelve a mostrar.
(async () => {
  const KEY = 'mos-arranque';
  const boot = document.getElementById('boot');
  if (!boot) return;
  if (sessionStorage.getItem(KEY)) { boot.remove(); abrirInicio(); avisoPracticas(); return; }
  sessionStorage.setItem(KEY, '1');

  // Mientras arranca, el escritorio, la barra y el dock no reciben foco ni clics.
  const detras = ['escritorio', 'top', 'dock'].map(id => document.getElementById(id));
  detras.forEach(el => { el.inert = true; });

  const lista = boot.querySelector('.boot-pasos'), hello = boot.querySelector('.hello');
  const reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esperar = ms => new Promise(r => setTimeout(r, reducir ? 0 : ms));

  // Los números salen del contenido real de la página, no de valores escritos a mano.
  const entradas = (function contar(nodo) {
    return Object.values(nodo.hijos).reduce((s, e) => s + (e.hijos ? contar(e) : 1), 0);
  })({ hijos: FS });
  const proyectos = PROYECTOS.length;
  const grupos = (document.getElementById('habilidades').content.textContent.match(/[├└]──/g) || []).length;

  const local = async () => { await esperar(260); return { ok: true }; };
  const pasos = [
    [tr('boot.paso.pantalla'), local],
    [tr('boot.paso.archivos', { n: entradas }), local],
    [tr('boot.paso.habilidades', { n: grupos }), local],
    [tr('boot.paso.proyectos', { n: proyectos }), local],
    [tr('boot.paso.github'), async () => {
      const r = await Promise.race([cargarGitHub(), esperar(4000).then(() => null)]);
      if (!r) return { ok: false, nota: tr('boot.nota.sin-respuesta') };
      if (r.error) return { ok: false, nota: tr('boot.nota.sin-datos') };
      const commits = r.hoy.reduce((s, p) => s + p.n, 0);
      return { ok: true, nota: tr('boot.nota.repos', { r: r.repos.length, c: commits }) };
    }],
    [tr('boot.paso.escritorio'), local],
  ];

  let hechos = 0;
  try {
    for (const [texto, tarea] of pasos) {
      const li = document.createElement('li');
      li.textContent = texto + ' …';
      lista.append(li);
      const { ok, nota } = await tarea();
      li.className = ok ? 'ok' : 'fallo';
      li.textContent = '';
      const pref = document.createElement('span');
      pref.className = 'pref';
      pref.textContent = ok ? '[  OK  ]' : '[ FALLA ]';
      li.append(pref, ' ' + texto + (nota ? ' · ' + nota : ''));
      hechos++;
      boot.style.setProperty('--p', hechos / pasos.length); // el anillo del logo avanza con cada paso
      await esperar(90);
    }
    await esperar(300);
    lista.hidden = true;
    hello.hidden = false;
    await esperar(1500);
    boot.classList.add('out');
    await esperar(500);
  } finally {
    // Pase lo que pase, el escritorio vuelve a estar disponible y se abren sobre-mi.md y el centro de software.
    detras.forEach(el => { el.inert = false; });
    boot.remove();
    abrirInicio();
    avisoPracticas();
  }
})();

// Programas del escritorio: calculadora, bloc de notas, serpiente y monitor del sistema.

// ---------- Calculadora: opera de izquierda a derecha, como una calculadora de bolsillo ----------
APPS.calculadora = body => {
  const TECLAS = ['C', '±', '%', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '0', '.', '⌫', '='];
  body.innerHTML = `<div class="calc">
    <output class="calc-pantalla" aria-live="polite">0</output>
    <div class="calc-teclas">${TECLAS.map(t => `<button data-k="${t}" class="${'÷×−+='.includes(t) ? 'op' : ''}${t === 'C' ? ' fn' : ''}">${t}</button>`).join('')}</div>
    <p class="muted" data-i18n="calc.teclado">Teclado: números, + − * /, Enter, Retroceso y Esc</p>
  </div>`;
  const pantalla = body.querySelector('.calc-pantalla');
  let acc = null, op = null, cur = '0', nuevo = true;

  const fmt = n => (Number.isFinite(n) ? String(Number(n.toPrecision(12))) : 'Error');
  const aplicar = (a, b, o) => ({ '+': a + b, '−': a - b, '×': a * b, '÷': b === 0 ? NaN : a / b })[o];
  const reiniciar = () => { acc = null; op = null; cur = '0'; nuevo = true; };

  function pulsar(k) {
    if (/^\d$/.test(k)) { cur = nuevo || cur === '0' ? k : cur + k; nuevo = false; }
    else if (k === '.') { if (nuevo) { cur = '0'; nuevo = false; } if (!cur.includes('.')) cur += '.'; }
    else if (k === 'C') reiniciar();
    else if (k === '⌫') { cur = cur.length > 1 ? cur.slice(0, -1) : '0'; }
    else if (k === '±') { cur = String(-parseFloat(cur)); }
    else if (k === '%') { cur = fmt(parseFloat(cur) / 100); }
    else if ('+−×÷'.includes(k)) {
      if (op && !nuevo) { acc = aplicar(acc, parseFloat(cur), op); cur = fmt(acc); }
      else acc = parseFloat(cur);
      op = k; nuevo = true;
    }
    else if (k === '=') {
      if (op) { cur = fmt(aplicar(acc, parseFloat(cur), op)); op = null; acc = null; nuevo = true; }
    }
    if (cur === 'Error') { acc = null; op = null; nuevo = true; } // el siguiente número empieza de cero
    pantalla.textContent = cur;
  }

  body.querySelector('.calc-teclas').onclick = e => { const b = e.target.closest('button'); if (b) pulsar(b.dataset.k); };
  // Teclado: solo cuando esta ventana es la activa.
  document.addEventListener('keydown', e => {
    if (!body.isConnected || !body.closest('.win.activa')) return;
    const mapa = { '*': '×', '/': '÷', '-': '−', Enter: '=', '=': '=', Backspace: '⌫', Escape: 'C', ',': '.' };
    const k = mapa[e.key] || e.key;
    if (/^[\d.+−×÷%]$/.test(k) || ['=', '⌫', 'C'].includes(k)) { e.preventDefault(); pulsar(k); }
  });
};

// ---------- Bloc de notas: se guarda solo en este navegador ----------
APPS.notas = body => {
  body.innerHTML = `<div class="notas">
    <textarea aria-label="Notas" spellcheck="false"></textarea>
    <p class="muted estado"></p>
  </div>`;
  const ta = body.querySelector('textarea'), estado = body.querySelector('.estado');
  ta.value = localStorage.getItem('mos-notas') ?? tr('notas.inicial');
  const resumen = () => {
    const t = ta.value.trim();
    return tr('notas.resumen', { c: ta.value.length, p: t ? t.split(/\s+/).length : 0 });
  };
  ta.addEventListener('input', () => {
    localStorage.setItem('mos-notas', ta.value);
    estado.textContent = tr('notas.guardado', { h: hora() }) + ' · ' + resumen();
  });
  estado.textContent = resumen();
};

// ---------- Serpiente ----------
APPS.serpiente = body => {
  const N = 15, T = 18; // celdas por lado y tamaño de cada celda en px
  body.innerHTML = `<div class="snake">
    <div class="snake-top"><span><span data-i18n="juego.puntos">puntos</span> <b class="pts">0</b></span><span><span data-i18n="juego.mejor">mejor</span> <b class="mejor">0</b></span></div>
    <canvas width="${N * T}" height="${N * T}" data-i18n-attr="aria-label:snake.tablero" aria-label="Tablero de la serpiente"></canvas>
    <div class="dpad" role="group" data-i18n-attr="aria-label:snake.direccion" aria-label="Dirección">
      <span></span><button data-d="0,-1" data-i18n-attr="aria-label:juego.arriba" aria-label="Arriba">↑</button><span></span>
      <button data-d="-1,0" data-i18n-attr="aria-label:juego.izq" aria-label="Izquierda">←</button><button data-d="0,1" data-i18n-attr="aria-label:juego.abajo" aria-label="Abajo">↓</button><button data-d="1,0" data-i18n-attr="aria-label:juego.der" aria-label="Derecha">→</button>
    </div>
    <p class="muted" data-i18n="snake.ayuda">Flechas o WASD mueven · Espacio pausa · Enter reinicia</p>
  </div>`;
  const cv = body.querySelector('canvas'), g = cv.getContext('2d');
  const ptsEl = body.querySelector('.pts'), mejorEl = body.querySelector('.mejor');
  let mejor = +localStorage.getItem('mos-serpiente') || 0;
  mejorEl.textContent = mejor;
  let serp, comida, dir, pendiente, puntos, fin, pausa, timer;

  const azar = () => {
    let p;
    do p = { x: Math.random() * N | 0, y: Math.random() * N | 0 };
    while (serp.some(s => s.x === p.x && s.y === p.y));
    return p;
  };
  const marcador = () => { ptsEl.textContent = puntos; mejorEl.textContent = mejor; };

  function dibujar() {
    const est = getComputedStyle(cv);
    const color = v => est.getPropertyValue(v).trim();
    g.fillStyle = color('--app-fondo'); g.fillRect(0, 0, cv.width, cv.height);
    g.fillStyle = color('--acento');
    serp.slice(1).forEach(s => g.fillRect(s.x * T + 2, s.y * T + 2, T - 4, T - 4));
    g.fillStyle = color('--texto');
    g.fillRect(serp[0].x * T + 1, serp[0].y * T + 1, T - 2, T - 2);
    g.fillStyle = color('--acento-2');
    g.fillRect(comida.x * T + 4, comida.y * T + 4, T - 8, T - 8);
    if (fin || pausa) {
      g.fillStyle = color('--texto');
      g.font = '600 16px ' + color('--fuente');
      g.textAlign = 'center';
      g.fillText(fin ? tr('snake.fin') : tr('juego.pausa'), cv.width / 2, cv.height / 2);
    }
  }

  function reiniciar() {
    serp = [{ x: 7, y: 7 }, { x: 6, y: 7 }, { x: 5, y: 7 }];
    dir = pendiente = { x: 1, y: 0 };
    puntos = 0; fin = false; pausa = false;
    comida = azar();
    marcador(); dibujar();
    clearInterval(timer);
    timer = setInterval(paso, 130);
  }

  function paso() {
    if (!body.isConnected) return clearInterval(timer); // la ventana se cerró
    if (fin || pausa) return;
    dir = pendiente;
    const cab = { x: serp[0].x + dir.x, y: serp[0].y + dir.y };
    if (cab.x < 0 || cab.y < 0 || cab.x >= N || cab.y >= N || serp.some(s => s.x === cab.x && s.y === cab.y)) {
      fin = true;
      if (puntos > mejor) { mejor = puntos; localStorage.setItem('mos-serpiente', String(mejor)); }
      marcador(); dibujar();
      return;
    }
    serp.unshift(cab);
    if (cab.x === comida.x && cab.y === comida.y) { puntos++; comida = azar(); marcador(); }
    else serp.pop();
    dibujar();
  }

  // Cambia la dirección sin permitir dar la vuelta de golpe sobre uno mismo.
  function girar(dx, dy) {
    if (fin) return reiniciar();
    if (dx === -dir.x && dy === -dir.y) return;
    pendiente = { x: dx, y: dy };
  }

  body.querySelector('.dpad').onclick = e => {
    const b = e.target.closest('button');
    if (b) { const [dx, dy] = b.dataset.d.split(',').map(Number); girar(dx, dy); }
  };
  document.addEventListener('keydown', e => {
    if (!body.isConnected || !body.closest('.win.activa')) return;
    const teclas = { ArrowUp: [0, -1], w: [0, -1], W: [0, -1], ArrowDown: [0, 1], s: [0, 1], S: [0, 1], ArrowLeft: [-1, 0], a: [-1, 0], A: [-1, 0], ArrowRight: [1, 0], d: [1, 0], D: [1, 0] };
    if (e.key === ' ') { e.preventDefault(); if (!fin) { pausa = !pausa; dibujar(); } return; }
    if (e.key === 'Enter') { e.preventDefault(); return reiniciar(); }
    if (teclas[e.key]) { e.preventDefault(); girar(...teclas[e.key]); }
  });

  reiniciar();
  // Pausa al cerrar: el intervalo se detiene solo cuando la ventana desaparece.
};

// Procesos del monitor: las tecnologías de "sobre mí" (.tecnologias), agrupadas. Sin porcentajes a propósito.
function filasProcesos() {
  let pid = 1200;
  return [...plantilla('sobre').querySelectorAll('.tecnologias dt')].flatMap(dt =>
    dt.nextElementSibling.textContent.split('·').map(t => `<tr><td>${pid++}</td><td>${t.trim()}</td><td>${dt.textContent}</td><td class="activo">${tr('mon.ejecucion')}</td></tr>`)).join('');
}

// ---------- Monitor del sistema: rendimiento real de este navegador y procesos (habilidades) ----------
APPS.monitor = body => {
  body.innerHTML = `<div class="pestanas" role="tablist" data-i18n-attr="aria-label:mon.vistas" aria-label="Vistas del monitor">
      <button role="tab" id="tab-rend" aria-controls="pan-rend" aria-selected="true" data-i18n="mon.rend">Rendimiento</button>
      <button role="tab" id="tab-proc" aria-controls="pan-proc" aria-selected="false" tabindex="-1" data-i18n="mon.proc">Procesos</button>
    </div>
    <div role="tabpanel" id="pan-rend" aria-labelledby="tab-rend">
      <canvas width="440" height="110" data-i18n-attr="aria-label:mon.grafica" aria-label="Gráfica de cuadros por segundo"></canvas>
      <dl class="sys mon"></dl>
      <p class="muted" data-i18n="mon.nota-rend">Datos reales de tu navegador. Se actualiza cada segundo. La latencia mide la respuesta de este mismo sitio.</p>
    </div>
    <div role="tabpanel" id="pan-proc" aria-labelledby="tab-proc" hidden>
      <table class="tabla procesos"><thead><tr><th data-i18n="mon.pid">PID</th><th data-i18n="mon.proceso">proceso</th><th data-i18n="mon.grupo">grupo</th><th data-i18n="mon.estado">estado</th></tr></thead><tbody>${filasProcesos()}</tbody></table>
      <p class="nota" data-i18n="mon.nota-proc">Cada proceso es una tecnología que uso. Sin porcentajes: lo que sé hacer con ellas se ve en el centro de software.</p>
    </div>`;
  // Pestañas: clic o flechas izquierda/derecha.
  const tabs = [...body.querySelectorAll('[role=tab]')];
  const elegir = tab => tabs.forEach(t => {
    const si = t === tab;
    t.setAttribute('aria-selected', si);
    t.tabIndex = si ? 0 : -1;
    body.querySelector('#' + t.getAttribute('aria-controls')).hidden = !si;
    if (si) t.focus();
  });
  tabs.forEach((t, i) => {
    t.onclick = () => elegir(t);
    t.onkeydown = e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') elegir(tabs[(i + 1) % 2]); };
  });
  const cv = body.querySelector('canvas'), g = cv.getContext('2d'), dl = body.querySelector('.mon');
  const ETQ = { 'FPS': 'FPS', 'memoria JS': 'mon.memoria', 'conexión': 'mon.conexion', 'latencia a este sitio': 'mon.latencia', 'batería': 'mon.bateria', 'sesión': 'ajustes.sesion' };
  const filas = ['FPS', 'memoria JS', 'conexión', 'latencia a este sitio', 'batería', 'sesión'];
  const valores = {};
  for (const f of filas) {
    const dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = tr(ETQ[f]); dt.dataset.i18n = ETQ[f]; dd.textContent = '…';
    dl.append(dt, dd);
    valores[f] = dd;
  }
  // Cifras reales de GitHub (caché de 5 min en navegador.js): repos, estrellas y seguidores.
  const ghDD = {};
  for (const [clave, etq] of [['repos', 'mon.gh-repos'], ['estrellas', 'mon.gh-estrellas'], ['seguidores', 'mon.gh-seguidores']]) {
    const dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = tr(etq); dt.dataset.i18n = etq; dd.textContent = '…';
    dl.append(dt, dd);
    ghDD[clave] = dd;
  }
  Promise.all([cargarReposInfo(GH_USUARIO), gh(`/users/${GH_USUARIO}`)]).then(([info, u]) => {
    ghDD.repos.textContent = String(u.public_repos);
    ghDD.estrellas.textContent = String(info.d.reduce((s, r) => s + r.stargazers_count, 0));
    ghDD.seguidores.textContent = String(u.followers);
  }).catch(() => { for (const dd of Object.values(ghDD)) dd.textContent = tr('mon.gh-sin'); });

  const historial = [];
  let cuadros = 0, latencia = null;

  // Contar cuadros de pantalla: rAF se detiene cuando la ventana se cierra.
  function contar() {
    if (!body.isConnected) return;
    cuadros++;
    requestAnimationFrame(contar);
  }
  requestAnimationFrame(contar);

  async function medir() {
    if (!body.isConnected) return clearInterval(latenciaTimer); // la ventana se cerró
    const t0 = performance.now();
    try { await fetch('favicon.svg', { cache: 'no-store' }); latencia = Math.round(performance.now() - t0) + ' ms'; }
    catch { latencia = 'sin respuesta'; }
  }
  medir();
  const latenciaTimer = setInterval(medir, 5000);

  navigator.getBattery?.().then(b => {
    const pintarBateria = () => { valores['batería'].textContent = Math.round(b.level * 100) + '%' + (b.charging ? ' · ' + tr('mon.cargando') : ''); };
    pintarBateria();
    b.addEventListener('levelchange', pintarBateria);
    b.addEventListener('chargingchange', pintarBateria);
  }).catch(() => { valores['batería'].textContent = tr('sys.nd'); });
  if (!navigator.getBattery) valores['batería'].textContent = tr('sys.nd');

  function actualizar() {
    if (!body.isConnected) return clearInterval(tiempo);
    historial.push(cuadros);
    if (historial.length > 110) historial.shift();
    valores['FPS'].textContent = cuadros + ' fps';
    cuadros = 0;
    const m = performance.memory;
    valores['memoria JS'].textContent = m ? (m.usedJSHeapSize / 1048576).toFixed(1) + ' MB' : tr('mon.mem-no');
    const c = navigator.connection;
    valores['conexión'].textContent = (navigator.onLine ? tr('mon.en-linea') : tr('mon.sin-conexion')) + (c?.effectiveType ? ' · ' + c.effectiveType : '');
    valores['latencia a este sitio'].textContent = latencia ?? tr('mon.midiendo');
    valores['sesión'].textContent = dur(performance.now() / 1000 | 0);
    dibujarGrafica();
  }
  function dibujarGrafica() {
    const est = getComputedStyle(cv);
    g.fillStyle = est.getPropertyValue('--app-fondo').trim();
    g.fillRect(0, 0, cv.width, cv.height);
    g.fillStyle = est.getPropertyValue('--acento').trim();
    const max = Math.max(60, ...historial);
    historial.forEach((v, i) => {
      const alto = Math.round(v / max * (cv.height - 4));
      g.fillRect(i * 4, cv.height - alto, 3, alto);
    });
    g.fillStyle = est.getPropertyValue('--acento-2').trim();
    g.fillRect(0, cv.height - 60 / max * (cv.height - 4), cv.width, 1); // línea de 60 fps
  }
  const tiempo = setInterval(actualizar, 1000);
  actualizar();
};

// Juegos del escritorio: Tetris, 2048 y Pong. Cada uno es una app (APPS.nombre) que se abre en su ventana.
// La lógica pura (rotar, limpiar líneas, unir fichas) está en util.js y se prueba en test/juegos.test.js.

// Tecla solo cuando la ventana del juego está activa. El listener se quita cuando la ventana se cierra.
function teclasDeLaVentana(body, fn) {
  const h = e => {
    if (!body.isConnected) return document.removeEventListener('keydown', h);
    if (body.closest('.win.activa')) fn(e);
  };
  document.addEventListener('keydown', h);
}

// Mejor puntuación por juego, en localStorage (mos-tetris, mos-2048, mos-pong).
const mejorGuardado = clave => +localStorage.getItem(clave) || 0;
const guardarMejor = (clave, valor) => localStorage.setItem(clave, String(valor));

// ---------- Tetris ----------
const PIEZAS_TETRIS = {
  I: [[1, 1, 1, 1]],
  O: [[1, 1], [1, 1]],
  T: [[0, 1, 0], [1, 1, 1]],
  S: [[0, 1, 1], [1, 1, 0]],
  Z: [[1, 1, 0], [0, 1, 1]],
  J: [[1, 0, 0], [1, 1, 1]],
  L: [[0, 0, 1], [1, 1, 1]],
};
const COLOR_TETRIS = { I: '#4FD1E3', O: '#F6D32D', T: '#C061CB', S: '#2EC27E', Z: '#E01B24', J: '#1C71D8', L: '#FF7800' };

APPS.tetris = body => {
  const COLS = 10, ROWS = 20, CELDA = 20, CLAVE = 'mos-tetris';
  body.innerHTML = `<div class="juego tetris">
    <div class="juego-top"><span>${tr('juego.puntos')} <b class="pts">0</b></span><span>${tr('juego.nivel')} <b class="niv">1</b></span><span>${tr('juego.mejor')} <b class="mejor">0</b></span></div>
    <div class="juego-main">
      <canvas class="tab" width="${COLS * CELDA}" height="${ROWS * CELDA}" data-i18n-attr="aria-label:juego.tab-tetris" aria-label="Tablero de Tetris"></canvas>
      <aside class="juego-lado">
        <p class="muted">${tr('juego.siguiente')}</p>
        <canvas class="sig" width="80" height="80" aria-hidden="true"></canvas>
        <button class="btn" data-nueva>${tr('juego.nueva')}</button>
      </aside>
    </div>
    <div class="juego-botones" role="group" data-i18n-attr="aria-label:juego.controles" aria-label="Controles">
      <button data-k="ArrowLeft" data-i18n-attr="aria-label:juego.izq" aria-label="Izquierda">←</button>
      <button data-k="ArrowUp" data-i18n-attr="aria-label:juego.girar" aria-label="Girar">↑</button>
      <button data-k="ArrowDown" data-i18n-attr="aria-label:juego.bajar" aria-label="Bajar">↓</button>
      <button data-k="ArrowRight" data-i18n-attr="aria-label:juego.der" aria-label="Derecha">→</button>
      <button data-k=" " data-i18n-attr="aria-label:juego.caer" aria-label="Caer">⤓</button>
    </div>
    <p class="muted juego-ayuda">${tr('juego.controles-tetris')}</p>
  </div>`;
  const cv = body.querySelector('.tab'), g = cv.getContext('2d');
  const sv = body.querySelector('.sig'), gs = sv.getContext('2d');
  const ptsEl = body.querySelector('.pts'), nivEl = body.querySelector('.niv'), mejorEl = body.querySelector('.mejor');
  let mejor = mejorGuardado(CLAVE);
  mejorEl.textContent = mejor;

  let tab = [], pieza = null, sig = null, puntos = 0, nivel = 1, lineas = 0;
  let fin = false, pausa = false, empezado = false, timer;

  const vacio = () => Array.from({ length: ROWS }, () => Array(COLS).fill(0));
  function nuevaPieza() {
    const nombres = Object.keys(PIEZAS_TETRIS);
    const l = nombres[Math.random() * nombres.length | 0];
    const m = PIEZAS_TETRIS[l].map(f => [...f]);
    return { l, m, x: (COLS - m[0].length) >> 1, y: 0 };
  }
  const choca = (m, x, y) => m.some((f, r) => f.some((c, k) => {
    if (!c) return false;
    const nx = x + k, ny = y + r;
    return nx < 0 || nx >= COLS || ny >= ROWS || (ny >= 0 && !!tab[ny][nx]);
  }));
  const marcador = () => {
    ptsEl.textContent = puntos;
    nivEl.textContent = nivel;
    if (puntos > mejor) { mejor = puntos; guardarMejor(CLAVE, mejor); }
    mejorEl.textContent = mejor;
  };

  // Fija la pieza en el tablero, quita filas completas y pasa a la siguiente.
  function fijar() {
    pieza.m.forEach((f, r) => f.forEach((c, k) => { if (c && pieza.y + r >= 0) tab[pieza.y + r][pieza.x + k] = pieza.l; }));
    const res = limpiarLineas(tab);
    tab = res.tablero;
    if (res.n) {
      puntos += [0, 40, 100, 300, 1200][res.n] * nivel;
      lineas += res.n;
      nivel = Math.floor(lineas / 10) + 1;
    }
    pieza = sig;
    sig = nuevaPieza();
    if (choca(pieza.m, pieza.x, pieza.y)) fin = true;
    marcador();
    dibujar();
  }
  function mover(dx, dy) {
    if (fin || pausa || !pieza) return false;
    if (choca(pieza.m, pieza.x + dx, pieza.y + dy)) return false;
    pieza.x += dx; pieza.y += dy;
    dibujar();
    return true;
  }
  // Si la pieza no puede bajar, se fija. Así cae sola cada tiempo.
  function caer() { if (!mover(0, 1) && !fin && !pausa) fijar(); }
  function girar() {
    if (fin || pausa || !pieza) return;
    const r = rotarPieza(pieza.m);
    // Pequeños desplazamientos laterales para girar junto a una pared.
    for (const o of [0, -1, 1, -2, 2]) {
      if (!choca(r, pieza.x + o, pieza.y)) { pieza.m = r; pieza.x += o; dibujar(); return; }
    }
  }
  function caidaRapida() {
    if (fin || pausa || !pieza) return;
    while (mover(0, 1));
    fijar();
  }
  const velocidad = () => Math.max(110, 720 - (nivel - 1) * 60);
  function programar() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (!body.isConnected || fin) return;
      if (!pausa && empezado) caer();
      programar();
    }, velocidad());
  }
  function reiniciar() {
    tab = vacio(); puntos = 0; nivel = 1; lineas = 0;
    fin = false; pausa = false; empezado = true;
    pieza = nuevaPieza(); sig = nuevaPieza();
    marcador(); dibujar(); programar();
  }

  function dibujar() {
    const est = getComputedStyle(cv);
    const color = v => est.getPropertyValue(v).trim();
    const celda = (ctx, x, y, col) => { ctx.fillStyle = col; ctx.fillRect(x * CELDA + 1, y * CELDA + 1, CELDA - 2, CELDA - 2); };
    g.fillStyle = color('--app-fondo'); g.fillRect(0, 0, cv.width, cv.height);
    tab.forEach((f, r) => f.forEach((c, k) => { if (c) celda(g, k, r, COLOR_TETRIS[c]); }));
    if (pieza) pieza.m.forEach((f, r) => f.forEach((c, k) => { if (c && pieza.y + r >= 0) celda(g, pieza.x + k, pieza.y + r, COLOR_TETRIS[pieza.l]); }));
    const texto = fin ? tr('juego.fin') : pausa ? tr('juego.pausa') : !empezado ? tr('juego.pulsa-enter') : '';
    if (texto) {
      g.fillStyle = color('--texto');
      g.font = '600 16px ' + color('--fuente');
      g.textAlign = 'center';
      const renglones = partirTexto(texto, cv.width - 24, s => g.measureText(s).width);
      renglones.forEach((s, i) => g.fillText(s, cv.width / 2, cv.height / 2 + (i - (renglones.length - 1) / 2) * 22));
    }
    // Siguiente pieza
    gs.fillStyle = color('--app-fondo'); gs.fillRect(0, 0, sv.width, sv.height);
    if (sig) {
      const s = 16, m = sig.m;
      const ox = (sv.width - m[0].length * s) / 2, oy = (sv.height - m.length * s) / 2;
      gs.fillStyle = COLOR_TETRIS[sig.l];
      m.forEach((f, r) => f.forEach((c, k) => { if (c) gs.fillRect(ox + k * s + 1, oy + r * s + 1, s - 2, s - 2); }));
    }
  }

  // Acción de una tecla o de un botón táctil.
  function accion(k) {
    if (k === 'Enter' || (k === ' ' && !empezado)) return reiniciar();
    if (!empezado || fin) return;
    if (k === 'ArrowLeft') mover(-1, 0);
    else if (k === 'ArrowRight') mover(1, 0);
    else if (k === 'ArrowUp') girar();
    else if (k === 'ArrowDown') { if (mover(0, 1)) { puntos += 1; marcador(); } }
    else if (k === ' ') caidaRapida();
    else if (k === 'p' || k === 'P') { pausa = !pausa; dibujar(); }
  }
  const TECLAS = { ArrowLeft: 1, ArrowRight: 1, ArrowUp: 1, ArrowDown: 1, ' ': 1, Enter: 1, p: 1, P: 1 };
  teclasDeLaVentana(body, e => {
    if (!TECLAS[e.key]) return;
    e.preventDefault();
    accion(e.key);
  });
  body.querySelector('[data-nueva]').onclick = reiniciar;
  body.querySelector('.juego-botones').onclick = e => {
    const b = e.target.closest('[data-k]');
    if (b) accion(b.dataset.k);
  };
  dibujar();
};

// ---------- 2048 ----------
APPS['2048'] = body => {
  const CLAVE = 'mos-2048';
  // Colores de cada ficha: fondo y color del número.
  const COLORES = {
    2: ['#eee4da', '#776e65'], 4: ['#ede0c8', '#776e65'], 8: ['#f2b179', '#f9f6f2'], 16: ['#f59563', '#f9f6f2'],
    32: ['#f67c5f', '#f9f6f2'], 64: ['#f65e3b', '#f9f6f2'], 128: ['#edcf72', '#f9f6f2'], 256: ['#edcc61', '#f9f6f2'],
    512: ['#edc850', '#f9f6f2'], 1024: ['#edc53f', '#f9f6f2'], 2048: ['#edc22e', '#f9f6f2'],
  };
  body.innerHTML = `<div class="juego j2048">
    <div class="juego-top"><span>${tr('juego.puntos')} <b class="pts">0</b></span><span>${tr('juego.mejor')} <b class="mejor">0</b></span><button class="btn" data-nueva>${tr('juego.nueva')}</button></div>
    <div class="j2048-tab" role="grid" data-i18n-attr="aria-label:juego.tab-2048" aria-label="Tablero 2048"></div>
    <p class="muted juego-msg" aria-live="polite"></p>
    <p class="muted juego-ayuda">${tr('juego.controles-2048')}</p>
  </div>`;
  const ptsEl = body.querySelector('.pts'), mejorEl = body.querySelector('.mejor'), msg = body.querySelector('.juego-msg');
  const cont = body.querySelector('.j2048-tab');
  cont.replaceChildren(...Array.from({ length: 16 }, () => Object.assign(document.createElement('div'), { className: 'j2048-celda' })));
  const celdas = [...cont.children];
  let mejor = mejorGuardado(CLAVE), tab, puntos, fin, ganado;
  mejorEl.textContent = mejor;

  function agregar() {
    const libres = [];
    tab.forEach((f, r) => f.forEach((c, k) => { if (!c) libres.push([r, k]); }));
    if (!libres.length) return;
    const [r, k] = libres[Math.random() * libres.length | 0];
    tab[r][k] = Math.random() < 0.9 ? 2 : 4;
  }
  function pintar() {
    tab.forEach((f, r) => f.forEach((c, k) => {
      const d = celdas[r * 4 + k];
      const col = COLORES[c] || ['#3c3a32', '#f9f6f2'];
      d.textContent = c || '';
      d.style.background = c ? col[0] : 'rgba(127,127,127,.14)';
      d.style.color = c ? col[1] : 'transparent';
      d.style.fontSize = c >= 1024 ? '20px' : c >= 128 ? '24px' : '28px';
    }));
    ptsEl.textContent = puntos;
    mejorEl.textContent = mejor;
    msg.textContent = fin ? tr('juego.sin-movimientos') + ' · ' + tr('juego.toca-enter') : ganado ? tr('juego.2048-gano') : '';
  }
  function nueva() {
    tab = Array.from({ length: 4 }, () => Array(4).fill(0));
    puntos = 0; fin = false; ganado = false;
    agregar(); agregar();
    pintar();
  }
  function mover(dir) {
    if (fin) return;
    const res = mover2048(tab, dir);
    if (!res.movio) return;
    tab = res.tablero;
    puntos += res.puntos;
    agregar();
    if (puntos > mejor) { mejor = puntos; guardarMejor(CLAVE, mejor); }
    if (!ganado && tab.some(f => f.includes(2048))) ganado = true;
    if (!hayMovimientos2048(tab)) fin = true;
    pintar();
  }

  const DIRS = { ArrowLeft: 'izq', a: 'izq', A: 'izq', ArrowRight: 'der', d: 'der', D: 'der', ArrowUp: 'arr', w: 'arr', W: 'arr', ArrowDown: 'aba', s: 'aba', S: 'aba' };
  teclasDeLaVentana(body, e => {
    if (DIRS[e.key]) { e.preventDefault(); mover(DIRS[e.key]); }
    else if (e.key === 'Enter') { e.preventDefault(); nueva(); }
  });
  body.querySelector('[data-nueva]').onclick = nueva;
  nueva();
};

// ---------- Pong contra la CPU ----------
APPS.pong = body => {
  const W = 480, H = 300, PALA = 60, GROSOR = 8, RADIO = 6, META = 5, CLAVE = 'mos-pong';
  body.innerHTML = `<div class="juego pong">
    <div class="juego-top"><span>${tr('juego.tu')} <b class="pts-j">0</b></span><span>${tr('juego.cpu')} <b class="pts-c">0</b></span><button class="btn" data-nueva>${tr('juego.nueva')}</button></div>
    <canvas width="${W}" height="${H}" data-i18n-attr="aria-label:juego.partida-pong" aria-label="Partida de Pong"></canvas>
    <p class="muted juego-ayuda">${tr('juego.controles-pong')}</p>
  </div>`;
  const cv = body.querySelector('canvas'), g = cv.getContext('2d');
  const ptsJ = body.querySelector('.pts-j'), ptsC = body.querySelector('.pts-c');

  let jy = H / 2, cy = H / 2, bola, puntosJ = 0, puntosC = 0;
  let empezado = false, pausa = false, fin = false, ganador = '';
  let timer;

  function saque(hacia) {
    bola = { x: W / 2, y: H / 2, vx: 4 * hacia, vy: (Math.random() * 2 - 1) * 3 };
  }
  function marcador() { ptsJ.textContent = puntosJ; ptsC.textContent = puntosC; }
  function punto(quien) {
    if (quien === 'j') puntosJ++; else puntosC++;
    marcador();
    if (puntosJ >= META || puntosC >= META) {
      fin = true;
      ganador = puntosJ >= META ? tr('juego.gana-tu') : tr('juego.gana-cpu');
      return;
    }
    saque(quien === 'j' ? -1 : 1);
  }
  const acotar = (v, min, max) => Math.max(min, Math.min(max, v));

  function avanzar() {
    bola.x += bola.vx;
    bola.y += bola.vy;
    if (bola.y < RADIO || bola.y > H - RADIO) {
      bola.vy = -bola.vy;
      bola.y = acotar(bola.y, RADIO, H - RADIO);
    }
    // La CPU sigue la bola con velocidad limitada, así que se puede ganar.
    cy += acotar((bola.y - cy) * 0.12, -2.7, 2.7);
    cy = acotar(cy, PALA / 2, H - PALA / 2);
    // Rebote en la pala del jugador (izquierda).
    if (bola.vx < 0 && bola.x - RADIO <= 20 && bola.x + RADIO >= 12 && Math.abs(bola.y - jy) <= PALA / 2 + RADIO) {
      bola.vx = Math.min(Math.abs(bola.vx) * 1.05, 9);
      bola.vy += (bola.y - jy) / (PALA / 2) * 2.5;
      bola.x = 20 + RADIO;
    }
    // Rebote en la pala de la CPU (derecha).
    if (bola.vx > 0 && bola.x + RADIO >= W - 20 && bola.x - RADIO <= W - 12 && Math.abs(bola.y - cy) <= PALA / 2 + RADIO) {
      bola.vx = -Math.min(Math.abs(bola.vx) * 1.05, 9);
      bola.vy += (bola.y - cy) / (PALA / 2) * 2.5;
      bola.x = W - 20 - RADIO;
    }
    if (bola.x < 0) punto('c');
    else if (bola.x > W) punto('j');
  }

  function dibujar() {
    const est = getComputedStyle(cv);
    const color = v => est.getPropertyValue(v).trim();
    g.fillStyle = color('--app-fondo'); g.fillRect(0, 0, W, H);
    // Línea central punteada
    g.fillStyle = color('--linea') || '#888';
    for (let y = 0; y < H; y += 18) g.fillRect(W / 2 - 1, y, 2, 10);
    g.fillStyle = color('--texto');
    g.fillRect(12, jy - PALA / 2, GROSOR, PALA);
    g.fillRect(W - 20, cy - PALA / 2, GROSOR, PALA);
    if (bola) {
      g.fillStyle = color('--acento');
      g.beginPath(); g.arc(bola.x, bola.y, RADIO, 0, Math.PI * 2); g.fill();
    }
    const texto = fin ? ganador + ' · ' + tr('juego.toca-enter') : pausa ? tr('juego.pausa') : !empezado ? tr('juego.pulsa-enter') : '';
    if (texto) {
      g.fillStyle = color('--texto');
      g.font = '600 15px ' + color('--fuente');
      g.textAlign = 'center';
      g.fillText(texto, W / 2, H / 2 + 40);
    }
  }

  function tick() {
    if (!body.isConnected) return clearInterval(timer);
    if (empezado && !pausa && !fin) avanzar();
    dibujar();
  }
  function nueva() {
    puntosJ = 0; puntosC = 0; fin = false; ganador = ''; pausa = false;
    jy = H / 2; cy = H / 2;
    empezado = true;
    saque(Math.random() < 0.5 ? -1 : 1);
    marcador();
    dibujar();
  }

  // El ratón mueve la pala del jugador.
  cv.addEventListener('mousemove', e => {
    const r = cv.getBoundingClientRect();
    jy = acotar((e.clientY - r.top) * (H / r.height), PALA / 2, H - PALA / 2);
  });
  teclasDeLaVentana(body, e => {
    const k = e.key;
    if (k === 'ArrowUp' || k === 'w' || k === 'W') { e.preventDefault(); jy = acotar(jy - 10, PALA / 2, H - PALA / 2); }
    else if (k === 'ArrowDown' || k === 's' || k === 'S') { e.preventDefault(); jy = acotar(jy + 10, PALA / 2, H - PALA / 2); }
    else if (k === ' ') {
      e.preventDefault();
      if (!empezado || fin) nueva(); else pausa = !pausa;
    }
    else if (k === 'Enter') { e.preventDefault(); nueva(); }
  });
  body.querySelector('[data-nueva]').onclick = nueva;
  saque(1);
  dibujar();
  timer = setInterval(tick, 16);
};

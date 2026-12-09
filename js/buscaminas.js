// Buscaminas 9×9 con 10 minas. La lógica (sin DOM) va aparte para poder probarla.

// Índices de las celdas vecinas de i en un tablero de filas×cols.
function vecinos(i, filas, cols) {
  const r = Math.floor(i / cols), c = i % cols, v = [];
  for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
    const rr = r + dr, cc = c + dc;
    if ((dr || dc) && rr >= 0 && rr < filas && cc >= 0 && cc < cols) v.push(rr * cols + cc);
  }
  return v;
}

// Coloca las minas evitando la celda del primer clic, para no perder a la primera.
function ponerMinas(filas, cols, n, seguro, rnd = Math.random) {
  const libres = [...Array(filas * cols).keys()].filter(i => i !== seguro);
  for (let i = 0; i < n; i++) {
    const j = i + Math.floor(rnd() * (libres.length - i));
    [libres[i], libres[j]] = [libres[j], libres[i]];
  }
  return new Set(libres.slice(0, n));
}

// Abre la celda i; si no tiene minas alrededor abre también sus vecinas (en cadena).
function abrirCelda(i, minas, abiertas, banderas, filas, cols) {
  const pila = [i];
  while (pila.length) {
    const k = pila.pop();
    if (abiertas.has(k) || banderas.has(k)) continue;
    abiertas.add(k);
    if (minas.has(k)) continue;
    const vs = vecinos(k, filas, cols);
    if (!vs.some(v => minas.has(v))) pila.push(...vs);
  }
}

APPS.buscaminas = body => {
  const F = 9, C = 9, M = 10;
  body.innerHTML = `<div class="mines">
    <div class="mines-top sunken">
      <span class="lcd cnt" aria-label="Minas restantes"></span>
      <button class="btn raised cara" aria-label="Nueva partida">🙂</button>
      <span class="lcd time" aria-label="Segundos"></span>
    </div>
    <div class="mines-grid sunken" style="--cols:${C}"></div>
    <label class="mines-flag"><input type="checkbox"> Modo bandera (para pantallas táctiles)</label>
    <p class="mines-help">Clic: abrir · Clic derecho o tecla F: bandera</p>
  </div>`;
  const grid = body.querySelector('.mines-grid'), cara = body.querySelector('.cara');
  const cnt = body.querySelector('.cnt'), time = body.querySelector('.time');
  const modoBandera = body.querySelector('.mines-flag input');
  const celdas = [];
  let minas, abiertas, banderas, fin, t0, reloj;

  for (let i = 0; i < F * C; i++) {
    const b = document.createElement('button');
    b.className = 'cell';
    b.onclick = () => (modoBandera.checked ? bandera(i) : abrir(i));
    b.oncontextmenu = e => { e.preventDefault(); bandera(i); };
    b.onkeydown = e => { if (e.key === 'f' || e.key === 'F') bandera(i); };
    celdas.push(b);
  }
  grid.append(...celdas);

  const lcd = n => String(Math.max(-99, Math.min(999, n))).padStart(3, '0');
  function nueva() {
    minas = null; abiertas = new Set(); banderas = new Set(); fin = false;
    clearInterval(reloj);
    time.textContent = lcd(0);
    cara.textContent = '🙂';
    pintar();
  }
  function bandera(i) {
    if (fin || abiertas.has(i)) return;
    banderas.has(i) ? banderas.delete(i) : banderas.add(i);
    pintar();
  }
  function abrir(i) {
    if (fin || banderas.has(i)) return;
    if (!minas) {
      minas = ponerMinas(F, C, M, i);
      t0 = Date.now();
      reloj = setInterval(() => {
        if (!body.isConnected) return clearInterval(reloj); // la ventana se cerró
        time.textContent = lcd(Math.floor((Date.now() - t0) / 1000));
      }, 1000);
    }
    abrirCelda(i, minas, abiertas, banderas, F, C);
    if (minas.has(i)) { fin = true; cara.textContent = '😵'; celdas[i].classList.add('boom'); }
    else if (abiertas.size === F * C - M) { fin = true; cara.textContent = '😎'; }
    if (fin) clearInterval(reloj);
    pintar();
  }
  function pintar() {
    cnt.textContent = lcd(M - banderas.size);
    celdas.forEach((b, i) => {
      const abierta = abiertas.has(i) || (fin && minas?.has(i));
      b.classList.toggle('open', abierta);
      b.removeAttribute('data-n');
      if (abierta && minas?.has(i)) { b.textContent = '💣'; b.setAttribute('aria-label', 'mina'); }
      else if (abierta) {
        const n = vecinos(i, F, C).filter(v => minas.has(v)).length;
        b.textContent = n || '';
        if (n) b.dataset.n = n;
        b.setAttribute('aria-label', n ? n + ' minas cerca' : 'vacía');
      } else {
        b.textContent = banderas.has(i) ? '🚩' : '';
        b.setAttribute('aria-label', banderas.has(i) ? 'bandera' : 'cerrada');
      }
    });
  }
  cara.onclick = nueva;
  nueva();
};

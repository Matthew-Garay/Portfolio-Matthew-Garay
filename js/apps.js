// Apps del escritorio: terminal, buscaminas, lienzo y ajustes.
// Se registran en APPS (definido en escritorio.js) y reciben el cuerpo de su ventana.

// EDITA ESTO: es lo que muestra el comando `hire` (y el atajo Ctrl+Alt+H).
// Son valores de ejemplo: revísalos antes de publicar. El correo se toma de la plantilla #contacto.
const DISPONIBILIDAD = {
  estado: 'disponible para prácticas profesionales y proyectos',
  horario: 'lunes a viernes, 18:00 a 21:00 (hora de Ciudad de México)',
  modalidad: 'remoto, o presencial en el Estado de México',
  respuesta: 'en menos de 24 horas hábiles',
  linkedin: 'linkedin.com/in/matthewgarayperez',
};

// Datos del equipo de quien visita, para Ajustes y el comando sysinfo.
function sysRows() {
  const ua = navigator.userAgent;
  const pick = lista => lista.find(([, re]) => re.test(ua))?.[0] || 'Desconocido';
  return [
    ['Sistema', 'Matthew OS 3.0'],
    ['Tu navegador', pick([['Edge', /Edg\//], ['Opera', /OPR\//], ['Chrome', /Chrome\//], ['Firefox', /Firefox\//], ['Safari', /Safari\//]])],
    ['Tu sistema', pick([['Android', /Android/], ['iOS', /iPhone|iPad/], ['Windows', /Windows/], ['macOS', /Mac OS/], ['Linux', /Linux/]])],
    ['Pantalla', `${screen.width} × ${screen.height}`],
    ['Núcleos', navigator.hardwareConcurrency || 'No disponible'],
    // deviceMemory solo existe en navegadores basados en Chromium y está redondeado.
    ['Memoria', navigator.deviceMemory ? `${navigator.deviceMemory} GB aprox.` : 'No disponible'],
    ['Sesión', dur(performance.now() / 1000 | 0)],
    ['Hecho con', 'HTML, CSS y JavaScript, sin frameworks'],
    ['Alojado en', 'GitHub Pages'],
  ];
}

// Caja de texto con ancho fijo para `hire`. El borde se ajusta al texto más largo.
function cajaHire(filas) {
  const textos = filas.map(([k, v]) => k.padEnd(11) + v);
  const ancho = Math.max(30, ...textos.map(t => t.length));
  const lineas = [
    '┌─ hire ' + '─'.repeat(ancho + 2 - 7) + '┐',
    ...textos.map(t => '│ ' + t.padEnd(ancho) + ' │'),
    '└' + '─'.repeat(ancho + 2) + '┘',
  ];
  return lineas.join('\n');
}

// neofetch: logo en texto y perfil, leído de "sobre mí" y de los proyectos (no hay datos escritos dos veces).
function neofetch() {
  const sobre = T('sobre').content;
  const txt = sel => sobre.querySelector(sel)?.textContent.trim().replace(/\s+/g, ' ') || '';
  const navegador = sysRows().find(([k]) => k === 'Tu navegador')[1];
  const logo = [
    ' ##        ## ',
    ' ###      ### ',
    ' ####    #### ',
    ' ## ##  ## ## ',
    ' ##  ####  ## ',
    ' ##   ##   ## ',
    ' ##        ## ',
    '              ',
  ];
  const info = [
    'matthew@os',
    '----------',
    'SO:          Matthew OS 3.0',
    'Rol:         ' + txt('.hero-etiqueta'),
    'Estudios:    ' + txt('.ficha dd'),
    'Ubicación:   ' + sobre.querySelectorAll('.ficha dd')[1].textContent.trim(),
    'Proyectos:   ' + PROYECTOS.length + ' públicos (escribe proyectos)',
    'Desarrollo:  ' + txt('.tecnologias dd').split(' · ').slice(0, 6).join(' · ') + ' …',
    'Shell:       mosh (escribe ayuda)',
    'Navegador:   ' + navegador,
    'Contacto:    ' + correoDeContacto(),
  ];
  return info.map((l, i) => (logo[i] ?? ' '.repeat(14)) + '   ' + l).join('\n');
}

// ---------- Centro de software: cada proyecto como una app, con su ficha ----------
APPS.centro = body => {
  const enlaces = p => [
    p.demo ? `<a class="btn primario" href="${p.demo}" target="_blank" rel="noopener">${p.demoTexto || 'Abrir demo'}</a>` : '',
    `<a class="btn${p.demo ? '' : ' primario'}" href="${p.codigo}" target="_blank" rel="noopener">Ver código</a>`,
  ].join(' ');
  const tarjeta = p => `<button class="app-card" data-id="${p.id}">
      ${ICONO(p.icon)}
      <span class="app-nombre">${p.nombre}</span>
      <span class="app-stack">${p.stack}</span>
      ${p.destacado ? '<span class="app-sello">destacada</span>' : ''}
    </button>`;

  function lista() {
    body.innerHTML = `<div class="centro">
      <p class="muted">${PROYECTOS.length} proyectos públicos. Abre uno para ver captura, demo y código.</p>
      <h3>Destacadas</h3>
      <div class="app-grid">${PROYECTOS.filter(p => p.destacado).map(tarjeta).join('')}</div>
      <h3>Más apps</h3>
      <div class="app-grid">${PROYECTOS.filter(p => !p.destacado).map(tarjeta).join('')}</div>
      <p class="nota">Más en <a href="https://github.com/Matthew-Garay" target="_blank" rel="noopener">github.com/Matthew-Garay</a></p>
    </div>`;
    body.querySelectorAll('.app-card').forEach(b => { b.onclick = () => ver(b.dataset.id); });
  }

  function ver(id) {
    const p = PROYECTOS.find(x => x.id === id);
    if (!p) return lista();
    const caso = p.problema ? `<dl class="caso">
        <dt>problema</dt><dd>${p.problema}</dd>
        <dt>solución</dt><dd>${p.solucion}</dd>
        <dt>resultado</dt><dd>${p.resultado}</dd>
      </dl>` : '';
    const creado = new Date(p.creado + 'T12:00').toLocaleDateString('es', { month: 'long', year: 'numeric' });
    body.innerHTML = `<div class="centro ficha-app">
      <button class="btn volver">‹ Todas las apps</button>
      <header class="ficha-cab">${ICONO(p.icon)}<div><h3>${p.nombre}</h3><p class="muted">${p.stack} · desde ${creado}</p></div></header>
      <p class="acciones">${enlaces(p)}</p>
      ${p.img ? `<img class="captura" src="assets/img/${p.img}.webp" width="800" height="${p.img === 'weftscan' ? 487 : 500}" alt="${p.alt}">` : ''}
      <p>${p.desc}</p>
      ${caso}
    </div>`;
    const volver = body.querySelector('.volver');
    volver.onclick = lista;
    volver.focus();
    body.scrollTop = 0;
  }

  lista();
  return { ver };
};

// Abre el centro de software en la ficha de un proyecto (explorador, terminal, buscador y calendario).
function abrirProyecto(id) {
  openWin(T('proyectos')).api?.ver(id);
}

// ---------- Terminal: navega el mismo sistema de archivos que el explorador ----------
APPS.terminal = body => {
  body.innerHTML = '<pre class="term-out" aria-live="polite"></pre><form class="term-line"><label for="term-in">matthew@os:~$</label><input id="term-in" autocomplete="off" spellcheck="false" autocapitalize="off"></form>';
  const out = body.querySelector('.term-out'), form = body.querySelector('form'), input = form.querySelector('input');
  const etiqueta = form.querySelector('label');
  const historial = [];
  let h = 0, cwd = []; // cwd: carpeta actual como lista de nombres

  const print = texto => { out.textContent += texto + '\n'; out.scrollTop = out.scrollHeight; };
  const sinAcentos = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const rutaTexto = () => '~' + cwd.map(n => '/' + n).join('');
  const prompt = () => `matthew@os:${rutaTexto()}$`;
  // Texto plano de un <template>, sin las líneas vacías que deja la indentación del HTML.
  const textoDe = t => t.content.textContent.split('\n').map(l => l.trim()).filter(Boolean).join('\n');
  const entrada = nombre => nodoEn(cwd).hijos[nombre];
  const imprimir = res => {
    // Un comando puede devolver texto o una promesa (commits y logros consultan GitHub).
    if (res && typeof res.then === 'function') res.then(v => { if (v !== undefined) print(v); });
    else if (res !== undefined) print(res);
  };

  const CMDS = {
    ayuda: () => [
      'ayuda               muestra esta lista',
      'pwd                 carpeta actual',
      'ls                  lista la carpeta actual',
      'cd <carpeta>        entra a una carpeta (cd .. sube, cd ~ vuelve)',
      'cat <archivo>       muestra un documento de texto (prueba cat cv.txt)',
      'abrir <nombre>      abre un programa o documento en una ventana',
      'web <url>           abre una dirección en el navegador',
      'proyectos           lista de proyectos',
      'neofetch            mi perfil, al estilo de Linux',
      'commits             commits públicos de hoy (GitHub)',
      'logros              logros calculados con tu actividad pública',
      'hire                disponibilidad y cómo contactarte',
      'cv                  descarga el CV en PDF',
      'atajos              lista de atajos de teclado',
      'whoami              quién soy',
      'sysinfo             datos de tu equipo',
      'uptime              tiempo de esta sesión',
      'fecha               fecha y hora',
      'eco <texto>         repite el texto',
      'cls                 limpia la pantalla',
      '',
      'Tab completa comandos y nombres de archivo. Flechas: comandos anteriores.',
    ].join('\n'),
    pwd: () => rutaTexto(),
    ls: () => {
      const nombres = Object.entries(nodoEn(cwd).hijos).map(([k, v]) => (v.hijos ? k + '/' : k));
      return nombres.length ? nombres.join('  ') : '(carpeta vacía)';
    },
    cd: arg => {
      if (!arg || arg === '~' || arg === '/') { cwd = []; }
      else if (arg === '..') { cwd = cwd.slice(0, -1); }
      else {
        const nombre = arg.replace(/\/$/, '');
        const e = entrada(nombre);
        if (!e) return `cd: ${arg}: no existe`;
        if (!e.hijos) return `cd: ${arg}: no es una carpeta`;
        cwd = [...cwd, nombre];
      }
      etiqueta.textContent = prompt();
      return undefined;
    },
    cat: arg => {
      if (!arg) return 'Uso: cat <archivo>';
      const e = entrada(arg);
      if (!e) return `cat: ${arg}: no existe`;
      if (e.hijos) return `cat: ${arg}: es una carpeta`;
      if (e.accion === 'vcard') return 'Es una tarjeta de contacto. Descárgala desde archivos.';
      if (e.texto) return e.texto();
      if (e.tpl === 'cv') return 'Es un PDF. Usa abrir cv.pdf para verlo, o cat cv.txt para el resumen en texto.';
      if (e.proyecto) return `cat: ${arg}: es un proyecto. Usa abrir ${arg}`;
      const t = T(e.tpl);
      if (t.dataset.app) return `cat: ${arg}: es un programa. Usa abrir ${arg}`;
      return textoDe(t);
    },
    abrir: arg => {
      if (!arg) return 'Uso: abrir <nombre>';
      const e = entrada(arg.replace(/\/$/, ''));
      if (!e) return `abrir: ${arg}: no existe`;
      if (e.hijos) return `abrir: ${arg}: es una carpeta. Usa cd.`;
      if (e.tpl) { openWin(T(e.tpl)); return 'Abriendo ' + arg + '...'; }
      if (e.proyecto) { abrirProyecto(e.proyecto); return 'Abriendo ' + arg + ' en el centro de software...'; }
      if (e.texto) return e.texto();
      return 'Este archivo no se puede abrir desde la terminal. Usa archivos.';
    },
    web: arg => {
      if (!arg) return 'Uso: web <url>';
      openWin(T('navegador')).api.go(arg);
      return 'Abriendo ' + arg + '...';
    },
    proyectos: () => PROYECTOS.map(p => `  ${p.nombre.padEnd(32)}${p.stack}`).join('\n') + '\n\nabrir proyectos/ para verlos con capturas',
    neofetch: () => neofetch(),
    commits: async () => {
      const gh = await cargarGitHub();
      if (gh.error) return 'GitHub no respondió: ' + gh.error;
      if (!gh.hoy.length) return 'Sin commits públicos hoy. Los commits en repos privados no aparecen aquí.';
      const total = gh.hoy.reduce((s, p) => s + p.n, 0);
      return gh.hoy.map(p => `${p.fecha.toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })}  ${p.repo.padEnd(24)} ${String(p.n).padStart(2)} commit(s)  ${p.mensajes[0] || ''}`)
        .join('\n') + `\n${total} commit(s) hoy`;
    },
    logros: async () => {
      const gh = await cargarGitHub();
      if (gh.error) return 'GitHub no respondió: ' + gh.error;
      return gh.logros.map(l => {
        const ok = l.valor >= l.meta;
        return `${ok ? '[x]' : '[ ]'} ${l.titulo.padEnd(20)} ${ok ? 'desbloqueado' : `${l.valor} / ${l.meta}`}`;
      }).join('\n');
    },
    hire: () => {
      const correo = correoDeContacto();
      return [
        cajaHire([
          ['estado', DISPONIBILIDAD.estado],
          ['horario', DISPONIBILIDAD.horario],
          ['modalidad', DISPONIBILIDAD.modalidad],
          ['respuesta', DISPONIBILIDAD.respuesta],
          ['correo', correo],
          ['linkedin', DISPONIBILIDAD.linkedin],
          ['github', 'github.com/Matthew-Garay'],
        ]),
        '',
        `Enlace directo: mailto:${correo}?subject=${encodeURIComponent('Oportunidad - Matthew Garay')}`,
        'Escribe "abrir contacto.vcf" para guardar mi tarjeta de contacto.',
      ].join('\n');
    },
    cv: () => { descargarCv(); return 'Descargando assets/cv.pdf...'; },
    atajos: () => ATAJOS.map(a => a.keys.padEnd(18) + a.desc).join('\n'),
    whoami: () => 'matthew · auxiliar de soporte de TI · desarrollador · estudiante de Ingeniería en Sistemas Computacionales',
    sysinfo: () => sysRows().map(([k, v]) => `${k.padEnd(14)}${v}`).join('\n'),
    uptime: () => 'sesión activa ' + dur(performance.now() / 1000 | 0),
    fecha: () => new Date().toLocaleString('es'),
    eco: arg => arg,
    cls: () => { out.textContent = ''; },
  };

  // Ejecuta una línea de comando: la usa el formulario y también el atajo Ctrl+Alt+H.
  function ejecutar(linea) {
    print(prompt() + ' ' + linea);
    if (!linea) return;
    historial.push(linea);
    h = historial.length;
    const [cmd, ...resto] = linea.split(/\s+/);
    const fn = CMDS[sinAcentos(cmd)];
    imprimir(fn ? fn(resto.join(' ')) : `${cmd}: no se reconoce. Escribe ayuda.`);
  }

  form.onsubmit = e => {
    e.preventDefault();
    const linea = input.value.trim();
    input.value = '';
    ejecutar(linea);
  };
  // Tab completa el comando (primera palabra) o un nombre de la carpeta actual (las demás).
  // Flechas arriba/abajo recorren los comandos anteriores.
  input.onkeydown = e => {
    // Con la línea vacía o con Shift, Tab mueve el foco como siempre: no atrapa a quien navega con teclado.
    if (e.key === 'Tab' && !e.shiftKey && input.value.trim()) {
      e.preventDefault();
      const nombres = input.value.includes(' ')
        ? Object.entries(nodoEn(cwd).hijos).map(([k, v]) => (v.hijos ? k + '/' : k))
        : Object.keys(CMDS);
      const { valor, opciones } = completar(input.value, nombres);
      if (opciones.length > 1) print(prompt() + ' ' + input.value + '\n' + opciones.join('  '));
      input.value = valor;
      return;
    }
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    e.preventDefault();
    h = Math.min(historial.length, Math.max(0, h + (e.key === 'ArrowUp' ? -1 : 1)));
    input.value = historial[h] || '';
  };
  body.onclick = () => { if (!getSelection().toString()) input.focus(); };

  etiqueta.textContent = prompt();
  print('Matthew OS 3.0 · terminal\nEscribe ayuda para ver los comandos.\n');
  return {
    run: linea => { input.focus(); ejecutar(linea); },
  };
};

// ---------- Buscaminas 9×9 con 10 minas ----------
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
    <div class="mines-top">
      <span class="lcd cnt" aria-label="Minas restantes"></span>
      <button class="cara" aria-label="Nueva partida">:)</button>
      <span class="lcd time" aria-label="Segundos"></span>
    </div>
    <div class="mines-grid" style="--cols:${C}"></div>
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
    cara.textContent = ':)';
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
    if (minas.has(i)) { fin = true; cara.textContent = 'x_x'; celdas[i].classList.add('boom'); }
    else if (abiertas.size === F * C - M) { fin = true; cara.textContent = 'B)'; }
    if (fin) clearInterval(reloj);
    pintar();
  }
  function pintar() {
    cnt.textContent = lcd(M - banderas.size);
    celdas.forEach((b, i) => {
      const abierta = abiertas.has(i) || (fin && minas?.has(i));
      b.classList.toggle('open', abierta);
      b.removeAttribute('data-n');
      if (abierta && minas?.has(i)) { b.textContent = '✕'; b.setAttribute('aria-label', 'mina'); }
      else if (abierta) {
        const n = vecinos(i, F, C).filter(v => minas.has(v)).length;
        b.textContent = n || '';
        if (n) b.dataset.n = n;
        b.setAttribute('aria-label', n ? n + ' minas cerca' : 'vacía');
      } else {
        b.textContent = banderas.has(i) ? '⚑' : '';
        b.setAttribute('aria-label', banderas.has(i) ? 'bandera' : 'cerrada');
      }
    });
  }
  cara.onclick = nueva;
  nueva();
};

// ---------- Lienzo: lápiz, borrador, grosor, colores, guardar PNG ----------
APPS.lienzo = body => {
  const COLORES = ['#241F31', '#5E5C64', '#1C71D8', '#613583', '#E66100', '#F6D32D', '#26A269', '#F6F5F4'];
  body.innerHTML = `<div class="paint">
    <div class="paint-tools">
      <button class="btn primario" data-tool="lapiz">Lápiz</button>
      <button class="btn" data-tool="borrador">Borrador</button>
      <label class="grosor">Grosor <select><option>2</option><option selected>4</option><option>8</option><option>16</option></select></label>
      <button class="btn" data-act="limpiar">Limpiar</button>
      <button class="btn" data-act="guardar">Guardar PNG</button>
    </div>
    <canvas width="560" height="340" aria-label="Lienzo de dibujo"></canvas>
    <div class="palette" role="group" aria-label="Colores"></div>
  </div>`;
  const canvas = body.querySelector('canvas'), ctx = canvas.getContext('2d');
  const grosor = body.querySelector('select'), palette = body.querySelector('.palette');
  let color = COLORES[0], tool = 'lapiz';

  const limpiar = () => { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height); };
  limpiar();

  for (const c of COLORES) {
    const b = document.createElement('button');
    b.className = 'swatch';
    b.style.background = c;
    b.setAttribute('aria-label', 'Color ' + c);
    b.onclick = () => {
      color = c;
      palette.querySelectorAll('.swatch').forEach(s => s.classList.toggle('on', s === b));
    };
    palette.append(b);
  }
  palette.firstChild.classList.add('on');

  body.querySelector('.paint-tools').onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.tool) {
      tool = b.dataset.tool;
      body.querySelectorAll('[data-tool]').forEach(t => t.classList.toggle('primario', t === b));
    }
    if (b.dataset.act === 'limpiar') limpiar();
    if (b.dataset.act === 'guardar') {
      const a = document.createElement('a');
      a.href = canvas.toDataURL('image/png');
      a.download = 'lienzo.png';
      a.click();
    }
  };

  // El lienzo se escala con CSS: hay que pasar las coordenadas del puntero a píxeles del canvas.
  const punto = e => {
    const r = canvas.getBoundingClientRect();
    return [(e.clientX - r.left) * canvas.width / r.width, (e.clientY - r.top) * canvas.height / r.height];
  };
  canvas.addEventListener('pointerdown', e => {
    canvas.setPointerCapture(e.pointerId);
    let [x, y] = punto(e);
    ctx.strokeStyle = tool === 'borrador' ? '#fff' : color;
    ctx.lineWidth = +grosor.value * (tool === 'borrador' ? 3 : 1);
    ctx.lineCap = ctx.lineJoin = 'round';
    const trazo = ev => {
      const [nx, ny] = punto(ev);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(nx, ny); ctx.stroke();
      [x, y] = [nx, ny];
    };
    trazo(e);
    canvas.addEventListener('pointermove', trazo);
    canvas.addEventListener('pointerup', () => canvas.removeEventListener('pointermove', trazo), { once: true });
  });
};

// ---------- Ajustes: apariencia, datos del equipo y arranque ----------
APPS.ajustes = body => {
  const ACENTOS = [['naranja', 'Naranja'], ['azul', 'Azul'], ['verde', 'Verde'], ['morado', 'Morado']];
  body.innerHTML = `<div class="ajustes"><header class="ajustes-cab">${MARCA}<div><b>Matthew OS 3.0</b><span>Escritorio personal de Matthew Garay</span></div></header>
    <section>
      <h3>Apariencia</h3>
      <fieldset class="opciones"><legend>Tema</legend>
        <label><input type="radio" name="tema" value="oscuro"> Oscuro</label>
        <label><input type="radio" name="tema" value="claro"> Claro</label>
      </fieldset>
      <fieldset class="opciones"><legend>Color de acento</legend>
        ${ACENTOS.map(([v, t]) => `<label class="acento acento-${v}"><input type="radio" name="acento" value="${v}"><span aria-hidden="true"></span> ${t}</label>`).join('')}
      </fieldset>
      <fieldset class="opciones"><legend>Fondo de escritorio</legend>
        ${FONDOS.map(([v, t]) => `<label><input type="radio" name="fondo" value="${v}"> ${t}</label>`).join('')}
      </fieldset>
    </section>
    <section>
      <h3>Sistema</h3>
      <dl class="sys"></dl>
    </section>
    <section>
      <h3>Sesión</h3>
      <p class="muted">La pantalla de arranque se muestra una vez por sesión del navegador.</p>
      <p><button class="btn" id="ver-arranque">Ver el arranque otra vez</button></p>
    </section>
  </div>`;
  const tema = document.body.dataset.theme, acento = document.body.dataset.accent;
  body.querySelector(`[name=tema][value="${tema}"]`).checked = true;
  body.querySelector(`[name=acento][value="${acento}"]`).checked = true;
  body.querySelector(`[name=fondo][value="${document.body.dataset.fondo}"]`).checked = true;
  body.querySelector('#ver-arranque').onclick = () => { sessionStorage.removeItem('mos-arranque'); location.reload(); };
  const dl = body.querySelector('.sys');
  for (const [k, v] of sysRows()) {
    const dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = k; dd.textContent = v;
    dl.append(dt, dd);
  }
};

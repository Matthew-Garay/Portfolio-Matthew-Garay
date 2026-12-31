// Apps del escritorio: terminal, buscaminas, lienzo y ajustes.
// Se registran en APPS (definido en escritorio.js) y reciben el cuerpo de su ventana.

// EDITA ESTO: es lo que muestra el comando `hire` (y el atajo Ctrl+Alt+H).
// Son valores de ejemplo: revísalos antes de publicar. El correo se toma de la plantilla #contacto.
const DISPONIBILIDAD = {
  get estado() { return tr('hire.estado'); },
  get horario() { return tr('hire.horario'); },
  get modalidad() { return tr('hire.modalidad'); },
  get respuesta() { return tr('hire.respuesta'); },
  linkedin: 'linkedin.com/in/matthewgarayperez',
};

// Copia de una plantilla con sus textos en el idioma actual (para leerla como texto).
function plantilla(id) {
  const copia = T(id).content.cloneNode(true);
  traducir(copia);
  return copia;
}

// Datos del equipo de quien visita, para Ajustes y el comando sysinfo.
function sysRows() {
  const ua = navigator.userAgent;
  const pick = lista => lista.find(([, re]) => re.test(ua))?.[0] || tr('sys.desconocido');
  return [
    [tr('ajustes.sistema'), 'Matthew Garay OS 3.0'],
    [tr('sys.navegador'), pick([['Edge', /Edg\//], ['Opera', /OPR\//], ['Chrome', /Chrome\//], ['Firefox', /Firefox\//], ['Safari', /Safari\//]])],
    [tr('sys.equipo'), pick([['Android', /Android/], ['iOS', /iPhone|iPad/], ['Windows', /Windows/], ['macOS', /Mac OS/], ['Linux', /Linux/]])],
    [tr('sys.pantalla'), `${screen.width} × ${screen.height}`],
    [tr('sys.nucleos'), navigator.hardwareConcurrency || tr('sys.nd')],
    // deviceMemory solo existe en navegadores basados en Chromium y está redondeado.
    [tr('sys.memoria'), navigator.deviceMemory ? tr('sys.gb', { n: navigator.deviceMemory }) : tr('sys.nd')],
    [tr('ajustes.sesion'), dur(performance.now() / 1000 | 0)],
    [tr('sys.hecho'), tr('sys.hecho.v')],
    [tr('sys.alojado'), 'Cloudflare Pages'],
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
  const sobre = plantilla('sobre');
  const txt = sel => sobre.querySelector(sel)?.textContent.trim().replace(/\s+/g, ' ') || '';
  const navegador = sysRows()[1][1];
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
  const L = (clave, valor) => tr(clave).padEnd(13) + valor;
  const info = [
    'matthew@os',
    '----------',
    L('neo.so', 'Matthew Garay OS 3.0'),
    L('neo.rol', txt('.hero-etiqueta')),
    L('neo.estudios', txt('.ficha dd')),
    L('neo.ubicacion', sobre.querySelectorAll('.ficha dd')[1].textContent.trim()),
    L('neo.stack', txt('.tecnologias dd')),
    L('neo.proyectos', tr('neo.proyectos.v', { n: PROYECTOS.length })),
    L('neo.shell', tr('neo.shell.v')),
    L('neo.navegador', navegador),
    L('neo.contacto', correoDeContacto()),
  ];
  return info.map((l, i) => (logo[i] ?? ' '.repeat(14)) + '   ' + l).join('\n');
}

// ---------- Centro de software: cada proyecto como una app, con su ficha ----------
APPS.centro = body => {
  // Texto del proyecto en el idioma actual; si no hay traducción, el original en español.
  const txt = (prefijo, p, base) => (STR[prefijo + p.id] ? tr(prefijo + p.id) : base);
  // Código siempre; la demo solo si está confirmada (no se inventa una URL ni se muestra un texto de pendiente).
  const enlaces = p => [
    `<a class="btn" href="${p.codigo}" target="_blank" rel="noopener">${tr('centro.codigo')}</a>`,
    p.demo ? `<a class="btn primario" href="${p.demo}" target="_blank" rel="noopener">${tr('centro.demo')}</a>` : '',
  ].filter(Boolean).join(' ');
  // Ficha de 3 líneas: qué resuelve, con qué está hecho y los enlaces.
  const ficha = p => `<article class="proy">
      <header class="proy-cab">${ICONO(p.icon)}<h3>${nombreDe(p)}</h3></header>
      <p><b>${tr('centro.problema')}</b> ${txt('res.', p, p.resumen)}</p>
      <p><b>${tr('centro.stack')}</b> ${stackDe(p)}</p>
      <p class="acciones proy-enlaces">${enlaces(p)} <button class="btn-texto" data-id="${p.id}">${tr('centro.detalle')}</button></p>
    </article>`;
  let vista = { tipo: 'lista' };

  function lista() {
    vista = { tipo: 'lista' };
    body.innerHTML = `<div class="centro">
      <p class="muted">${tr('centro.intro', { n: PROYECTOS.length })}</p>
      <h3>${tr('centro.destacadas')}</h3>
      <div class="proy-grid">${PROYECTOS.filter(p => p.destacado).map(ficha).join('')}</div>
      <h3>${tr('centro.mas')}</h3>
      <div class="proy-grid">${PROYECTOS.filter(p => !p.destacado).map(ficha).join('')}</div>
      <p class="nota">${tr('centro.mas-en')} <a href="https://github.com/Matthew-Garay" target="_blank" rel="noopener">github.com/Matthew-Garay</a></p>
    </div>`;
    body.querySelectorAll('[data-id]').forEach(b => { b.onclick = () => ver(b.dataset.id); });
  }

  function ver(id) {
    const p = PROYECTOS.find(x => x.id === id);
    if (!p) return lista();
    vista = { tipo: 'ver', id };
    const caso = p.problema ? `<dl class="caso">
        <dt>${tr('centro.caso.problema')}</dt><dd>${casoDe(p, 'problema')}</dd>
        <dt>${tr('centro.caso.solucion')}</dt><dd>${casoDe(p, 'solucion')}</dd>
        <dt>${tr('centro.caso.resultado')}</dt><dd>${casoDe(p, 'resultado')}</dd>
      </dl>` : '';
    const creado = new Date(p.creado + 'T12:00').toLocaleDateString(LANG, { month: 'long', year: 'numeric' });
    body.innerHTML = `<div class="centro ficha-app">
      <button class="btn volver">${tr('centro.volver')}</button>
      <header class="ficha-cab">${ICONO(p.icon)}<div><h3>${nombreDe(p)}</h3><p class="muted">${stackDe(p)} · ${tr('centro.desde')} ${creado}</p></div></header>
      <p class="acciones">${enlaces(p)}${p.vivo && p.demo ? ' <button class="btn primario" data-probar>' + tr('centro.probar') + '</button>' : ''}</p>
      ${p.img ? `<img class="captura" src="assets/img/${p.img}.webp" width="800" height="${p.alto || (p.img === 'weftscan' ? 487 : 500)}" alt="${STR['alt.' + p.img] ? tr('alt.' + p.img) : p.alt}">` : ''}
      <p>${txt('proy.', p, p.desc)}</p>
      ${caso}
    </div>`;
    body.querySelector('[data-probar]')?.addEventListener('click', () => openWin(T('vivo')).api?.ir(p.demo));
    const volver = body.querySelector('.volver');
    volver.onclick = lista;
    volver.focus();
    body.scrollTop = 0;
  }

  lista();
  // Al cambiar de idioma se vuelve a dibujar la vista que estaba abierta.
  return { ver, idioma: () => (vista.tipo === 'ver' ? ver(vista.id) : lista()) };
};

// Texto de problema, solución o resultado en el idioma actual; si no hay traducción, el original en español.
const casoDe = (p, campo) => (STR['caso.' + p.id + '.' + campo] ? tr('caso.' + p.id + '.' + campo) : p[campo]);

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
  const textoDe = t => {
    const copia = plantilla(t.id);
    return copia.textContent.split('\n').map(l => l.trim()).filter(Boolean).join('\n');
  };
  // Compara nombres sin distinguir mayúsculas ni acentos (Proyectos = proyectos).
  const coincide = (a, b) => normal(a) === normal(b);
  // Resuelve una ruta: "sobre-mi.md", "Documentos/cv.txt", "../x", "~/Proyectos". Devuelve { ruta, e } o null.
  function resolver(arg) {
    let ruta = /^[~/]/.test(arg) ? [] : [...cwd];
    let e = nodoEn(ruta);
    for (const p of arg.replace(/^~/, '').split('/').filter(Boolean)) {
      if (p === '.') continue;
      if (p === '..') { ruta = ruta.slice(0, -1); e = nodoEn(ruta); continue; }
      if (!e.hijos) return null;
      const k = Object.keys(e.hijos).find(n => coincide(n, p));
      if (!k) return null;
      ruta = [...ruta, k];
      e = e.hijos[k];
    }
    return { ruta, e };
  }
  const telefonoTexto = () => telefonoDeContacto().replace(/^\+52/, '');
  const imprimir = res => {
    // Un comando puede devolver texto o una promesa (commits y logros consultan GitHub).
    if (res && typeof res.then === 'function') res.then(v => { if (v !== undefined) print(v); });
    else if (res !== undefined) print(res);
  };

  const CMDS = {
    ayuda: () => tr('term.ayuda'),
    pwd: () => rutaTexto(),
    ls: arg => {
      const r = arg ? resolver(arg) : { e: nodoEn(cwd) };
      if (!r) return tr('term.ls-no', { a: arg });
      if (!r.e.hijos) return arg;
      const nombres = Object.entries(r.e.hijos).map(([k, v]) => (v.hijos ? k + '/' : k));
      return nombres.length ? nombres.join('  ') : tr('term.ls-vacia');
    },
    cd: arg => {
      if (!arg || arg === '~' || arg === '/') { cwd = []; }
      else {
        const r = resolver(arg);
        if (!r) return tr('term.cd-no', { a: arg });
        if (!r.e.hijos) return tr('term.cd-no-carpeta', { a: arg });
        cwd = r.ruta;
      }
      etiqueta.textContent = prompt();
      return undefined;
    },
    // Archivos: se crean y se mandan a la papelera en la carpeta actual (solo dentro de Documentos).
    mkdir: arg => {
      if (!arg) return tr('term.uso', { u: 'mkdir <carpeta>' });
      const err = crearCarpeta(cwd, arg);
      return err ? `mkdir: ${arg}: ${tr(err)}` : undefined;
    },
    touch: arg => {
      if (!arg) return tr('term.uso', { u: 'touch <archivo>' });
      const err = crearTexto(cwd, arg);
      return err ? `touch: ${arg}: ${tr(err)}` : undefined;
    },
    rm: arg => {
      if (!arg) return tr('term.uso', { u: 'rm <nombre>' });
      const err = enPapelera(cwd, arg.trim());
      return err ? `rm: ${arg}: ${tr(err)}` : undefined;
    },
    cat: arg => {
      if (!arg) return tr('term.uso', { u: 'cat <archivo>' });
      const r = resolver(arg);
      if (!r) return tr('term.cat-no', { a: arg });
      const e = r.e;
      if (e.hijos) return tr('term.cat-carpeta', { a: arg });
      if (e.texto) return e.texto();
      if (e.tpl === 'cv') return tr('term.es-pdf');
      if (e.proyecto) return tr('term.cat-proyecto', { a: arg });
      const t = T(e.tpl);
      if (t.dataset.app) return tr('term.cat-programa', { a: arg });
      return textoDe(t);
    },
    abrir: arg => {
      if (!arg) return tr('term.uso', { u: 'abrir <nombre>' });
      const r = resolver(arg);
      if (!r) return tr('term.abrir-no', { a: arg });
      const e = r.e;
      if (e.hijos) {
        if (r.ruta.length === 1 && coincide(r.ruta[0], 'Proyectos')) { openWin(T('proyectos')); return tr('term.abrir-centro'); }
        return tr('term.abrir-carpeta', { a: arg });
      }
      if (e.accion === 'vcard') { descargarVcard(); return tr('term.vcard'); }
      if (e.tpl) { openWin(T(e.tpl)); return tr('term.abriendo', { a: arg }); }
      if (e.proyecto) { abrirProyecto(e.proyecto); return tr('term.abriendo-proy', { a: arg }); }
      if (e.texto) return e.texto();
      return tr('term.no-abre');
    },
    web: arg => {
      if (!arg) return tr('term.uso', { u: 'web <url>' });
      openWin(T('navegador')).api.go(arg);
      return tr('term.abriendo', { a: arg });
    },
    proyectos: () => PROYECTOS.map(p => `  ${nombreDe(p).padEnd(32)}${p.stack}`).join('\n') + '\n\n' + tr('term.proyectos-pie'),
    neofetch: () => neofetch(),
    commits: async () => {
      const gh = await cargarGitHub();
      if (gh.error) return tr('term.gh-no', { e: gh.error });
      if (!gh.hoy.length) return tr('term.sin-commits');
      const total = gh.hoy.reduce((s, p) => s + p.n, 0);
      return gh.hoy.map(p => `${p.fecha.toLocaleTimeString(LANG, { hour: '2-digit', minute: '2-digit' })}  ${p.repo.padEnd(24)} ${String(p.n).padStart(2)} commit(s)  ${p.mensajes[0] || ''}`)
        .join('\n') + '\n' + tr('term.commits-total', { n: total });
    },
    logros: async () => {
      const gh = await cargarGitHub();
      if (gh.error) return tr('term.gh-no', { e: gh.error });
      return gh.logros.map(l => {
        const ok = l.valor >= l.meta;
        return `${ok ? '[x]' : '[ ]'} ${l.titulo.padEnd(20)} ${ok ? tr('term.desbloqueado') : `${l.valor} / ${l.meta}`}`;
      }).join('\n');
    },
    hire: () => {
      const correo = correoDeContacto();
      return [
        cajaHire([
          [tr('hire.l.estado'), DISPONIBILIDAD.estado],
          [tr('hire.l.horario'), DISPONIBILIDAD.horario],
          [tr('hire.l.modalidad'), DISPONIBILIDAD.modalidad],
          [tr('hire.l.respuesta'), DISPONIBILIDAD.respuesta],
          [tr('hire.l.correo'), correo],
          ...(telefonoTexto() ? [[tr('hire.l.telefono'), telefonoTexto()]] : []),
          ['linkedin', DISPONIBILIDAD.linkedin],
          ['github', 'github.com/Matthew-Garay'],
          ['cv', tr('hire.cv-valor')],
        ]),
        '',
        `${tr('hire.enlace')}: mailto:${correo}?subject=${encodeURIComponent(tr('hire.asunto') + ' - Matthew Garay')}`,
        tr('hire.pie'),
      ].join('\n');
    },
    // contacto: muestra la tarjeta en texto; "contact --form" abre el formulario de la ventana contacto.vcf.
    contacto: arg => {
      if (/--form\b/.test(arg)) { openWin(T('formulario')).api?.enfocar(); return tr('term.form'); }
      if (arg.trim()) return tr('term.uso-contact');
      return contactoTexto();
    },
    // lang es|en|pt|fr: cambia el idioma de toda la interfaz al instante (se guarda en este navegador).
    lang: arg => {
      const codigo = arg.trim().toLowerCase();
      if (!codigo) return tr('term.idioma-actual', { n: IDIOMAS[LANG].nombre });
      if (!setIdioma(codigo)) return tr('term.idioma-invalido');
      return tr('term.idioma-cambiado', { n: IDIOMAS[codigo].nombre });
    },
    gh: async arg => {
      const [sub = '', ...resto] = arg.trim().split(/\s+/);
      const nombre = resto.join(' ').trim();
      if (sub === 'projects') return CMDS.proyectos();
      if (!['repos', 'info', 'open'].includes(sub)) return tr('term.uso', { u: 'gh repos | gh projects | gh info <repo> | gh open <repo>' });
      let repos;
      try { repos = await cargarRepos(); }
      catch (err) { return tr('term.gh-no', { e: err.message }); }
      if (sub === 'repos') {
        if (!repos.length) return tr('term.repos-vacio');
        const ancho = Math.max(...repos.map(r => r.name.length)) + 2;
        return repos.map(r => `${r.name.padEnd(ancho)}${(r.language || '—').padEnd(14)}★ ${String(r.stargazers_count).padEnd(4)}${new Date(r.updated_at).toLocaleDateString(LANG)}`)
          .join('\n') + '\n' + tr('term.repos-total', { n: repos.length });
      }
      if (!nombre) return tr('term.uso', { u: 'gh ' + sub + ' <repo>' });
      const r = repos.find(x => coincide(x.name, nombre));
      if (!r) return tr('term.gh-no-repo', { n: nombre });
      if (sub === 'open') { openWin(T('navegador')).api.go(r.html_url); return tr('term.gh-abre', { n: r.name }); }
      return [
        r.full_name, '',
        tr('term.i.descripcion').padEnd(14) + (r.description || tr('term.i.sin-desc')),
        tr('term.i.lenguaje').padEnd(14) + (r.language || tr('term.i.sin-lenguaje')),
        tr('term.i.estrellas').padEnd(14) + r.stargazers_count + ' · ' + tr('term.i.bifurcaciones') + ' ' + r.forks_count,
        tr('term.i.actualizado').padEnd(14) + new Date(r.updated_at).toLocaleDateString(LANG),
        tr('term.i.codigo').padEnd(14) + r.html_url,
        ...(r.homepage ? ['demo          ' + r.homepage] : []),
      ].join('\n');
    },
    ping: async arg => {
      const host = (arg || 'matthewgaray.dev').replace(/^https?:\/\//i, '').replace(/\/.*$/, '').toLowerCase();
      if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(host)) return tr('term.ping-no', { a: arg });
      const ctl = new AbortController(), corte = setTimeout(() => ctl.abort(), 8000);
      const t0 = performance.now();
      try {
        // Sin CORS no se lee la respuesta, pero sí se sabe si el servidor contestó: se mide el tiempo HTTP.
        await fetch(`https://${host}/`, { mode: 'no-cors', cache: 'no-store', signal: ctl.signal });
        return tr('term.ping-ok', { h: host, ms: Math.round(performance.now() - t0) });
      } catch {
        return tr('term.ping-sin', { h: host });
      } finally { clearTimeout(corte); }
    },
    cv: () => { descargarCv(); return tr('term.descargando-cv'); },
    atajos: () => ATAJOS.map(a => a.keys.padEnd(18) + tr(a.desc)).join('\n'),
    whoami: () => tr('term.whoami'),
    sysinfo: () => sysRows().map(([k, v]) => `${k.padEnd(14)}${v}`).join('\n'),
    uptime: () => tr('term.uptime', { t: dur(performance.now() / 1000 | 0) }),
    fecha: () => new Date().toLocaleString(LANG),
    eco: arg => arg,
    cls: () => { out.textContent = ''; },
  };
  // Alias en inglés, como en la mayoría de terminales.
  // github abre mi perfil en el navegador de Matthew Garay OS; repos es el alias corto de "gh repos".
  Object.assign(CMDS, {
    help: CMDS.ayuda, contact: CMDS.contacto, clear: CMDS.cls, open: CMDS.abrir, projects: CMDS.proyectos, date: CMDS.fecha, echo: CMDS.eco,
    repos: () => CMDS.gh('repos'),
    github: () => { openWin(T('navegador')).api?.go(`https://github.com/${GH_USUARIO}`); return tr('term.github-abriendo'); },
  });

  // Ejecuta una línea de comando: la usa el formulario y también el atajo Ctrl+Alt+H.
  function ejecutar(linea) {
    print(prompt() + ' ' + linea);
    if (!linea) return;
    historial.push(linea);
    h = historial.length;
    const [cmd, ...resto] = linea.split(/\s+/);
    const fn = CMDS[sinAcentos(cmd)];
    imprimir(fn ? fn(resto.join(' ')) : `${cmd}: ${tr('term.no-reconoce')}`);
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
  print(`Matthew Garay OS 3.0 · terminal\n${tr('term.bienvenida')}\n`);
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
      <span class="lcd cnt" data-i18n-attr="aria-label:mines.minas" aria-label="Minas restantes"></span>
      <button class="cara" data-i18n-attr="aria-label:mines.nueva" aria-label="Nueva partida">:)</button>
      <span class="lcd time" data-i18n-attr="aria-label:mines.segundos" aria-label="Segundos"></span>
    </div>
    <div class="mines-grid" style="--cols:${C}"></div>
    <label class="mines-flag"><input type="checkbox"> <span data-i18n="mines.bandera">Modo bandera (para pantallas táctiles)</span></label>
    <p class="mines-help" data-i18n="mines.ayuda">Clic: abrir · Clic derecho o tecla F: bandera</p>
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
      <button class="btn primario" data-tool="lapiz" data-i18n="lienzo.lapiz">Lápiz</button>
      <button class="btn" data-tool="borrador" data-i18n="lienzo.borrador">Borrador</button>
      <label class="grosor"><span data-i18n="lienzo.grosor">Grosor</span> <select><option>2</option><option selected>4</option><option>8</option><option>16</option></select></label>
      <button class="btn" data-act="limpiar" data-i18n="lienzo.limpiar">Limpiar</button>
      <button class="btn" data-act="guardar" data-i18n="lienzo.guardar">Guardar PNG</button>
    </div>
    <canvas width="560" height="340" data-i18n-attr="aria-label:lienzo.aria" aria-label="Lienzo de dibujo"></canvas>
    <div class="palette" role="group" data-i18n-attr="aria-label:lienzo.colores" aria-label="Colores"></div>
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
    b.setAttribute('aria-label', tr('lienzo.color', { c }));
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
  // Las etiquetas salen del diccionario (ajustes.*); traducir() las pone en el idioma actual.
  body.innerHTML = `<div class="ajustes"><header class="ajustes-cab">${MARCA}<div><b>Matthew Garay OS 3.0</b><span data-i18n="ajustes.escritorio">Escritorio personal de Matthew Garay</span></div></header>
    <section>
      <h3 data-i18n="ajustes.apariencia">Apariencia</h3>
      <fieldset class="opciones"><legend data-i18n="ajustes.tema">Tema</legend>
        <label><input type="radio" name="tema" value="oscuro"> <span data-i18n="ajustes.oscuro">Oscuro</span></label>
        <label><input type="radio" name="tema" value="claro"> <span data-i18n="ajustes.claro">Claro</span></label>
        <label><input type="radio" name="tema" value="clasico"> <span data-i18n="ajustes.clasico">Ubuntu clásico</span></label>
      </fieldset>
      <fieldset class="opciones"><legend data-i18n="ajustes.acento">Color de acento</legend>
        ${ACENTOS.map(([v, t]) => `<label class="acento acento-${v}"><input type="radio" name="acento" value="${v}"><span aria-hidden="true"></span> <span data-i18n="ajustes.acento.${v}">${t}</span></label>`).join('')}
      </fieldset>
      <fieldset class="opciones"><legend data-i18n="ajustes.fondo">Fondo de escritorio</legend>
        ${FONDOS.map(([v, t]) => `<label><input type="radio" name="fondo" value="${v}"> <span data-i18n="ajustes.fondo.${v}">${t}</span></label>`).join('')}
      </fieldset>
      <fieldset class="opciones"><legend data-i18n="ajustes.idioma">Idioma</legend>
        <div id="ajustes-idiomas" class="idioma-opciones" role="radiogroup" data-i18n-attr="aria-label:ajustes.idioma"></div>
        <p class="muted" data-i18n="ajustes.idioma-ayuda">Cambia el idioma de todo el escritorio.</p>
      </fieldset>
    </section>
    <section>
      <h3 data-i18n="ajustes.sistema">Sistema</h3>
      <dl class="sys"></dl>
    </section>
    <section>
      <h3 data-i18n="ajustes.sesion">Sesión</h3>
      <p class="muted" data-i18n="ajustes.sesion.texto">La pantalla de arranque se muestra una vez por sesión del navegador.</p>
      <p><button class="btn" id="ver-arranque" data-i18n="ajustes.ver-arranque">Ver el arranque otra vez</button></p>
    </section>
  </div>`;
  const tema = document.body.dataset.theme, acento = document.body.dataset.accent;
  body.querySelector(`[name=tema][value="${tema}"]`).checked = true;
  body.querySelector(`[name=acento][value="${acento}"]`).checked = true;
  body.querySelector(`[name=fondo][value="${document.body.dataset.fondo}"]`).checked = true;
  const grupoIdiomas = body.querySelector('#ajustes-idiomas');
  // Una opción por idioma, con bandera. Si el idioma cambia desde la barra, la opción marcada se actualiza.
  grupoIdiomas.append(...Object.entries(IDIOMAS).map(([codigo, i]) => {
    const l = document.createElement('label');
    l.className = 'idioma-op';
    const r = document.createElement('input');
    Object.assign(r, { type: 'radio', name: 'idioma', value: codigo, checked: codigo === LANG });
    r.addEventListener('change', () => setIdioma(codigo));
    const nombre = document.createElement('span');
    nombre.textContent = i.nombre;
    l.append(r, banderaEl(codigo), nombre);
    return l;
  }));
  alCambiarIdioma(() => grupoIdiomas.querySelectorAll('input').forEach(r => { r.checked = r.value === LANG; }));
  body.querySelector('#ver-arranque').onclick = () => { sessionStorage.removeItem('mos-arranque'); location.reload(); };
  const dl = body.querySelector('.sys');
  for (const [k, v] of sysRows()) {
    const dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = k; dd.textContent = v;
    dl.append(dt, dd);
  }
};

// ---------- Vista en vivo: la demo del proyecto dentro de una ventana ----------
APPS.vivo = body => {
  const marco = document.createElement('iframe');
  marco.className = 'vivo-marco';
  marco.title = tr('app.vivo');
  marco.loading = 'lazy';
  body.append(marco);
  return { ir: url => { marco.src = url; } };
};

// ---------- Resumen para reclutadores: lo esencial en una sola ventana ----------
APPS.resumen = body => {
  const destacados = PROYECTOS.filter(p => p.destacado).slice(0, 3);
  const stack = T('sobre').content.querySelector('.tecnologias dd')?.textContent || '';
  const correo = correoDeContacto();
  // El correo se arma aquí, en JavaScript, para que el sistema de ofuscación de Cloudflare no lo reescriba.
  body.innerHTML = `<article class="resumen-rec">
    <h2>Matthew Garay</h2>
    <p class="muted">${tr('boot.rol')}</p>
    <p class="disponible"><span class="punto" aria-hidden="true"></span> ${tr('sobre.disponible')}</p>
    <p>${tr('sobre.perfil')}</p>
    <h3>${tr('resumen.stack')}</h3>
    <p>${stack}</p>
    <h3>${tr('resumen.proyectos')}</h3>
    <ul>${destacados.map(p => `<li><b>${nombreDe(p)}</b>: ${STR['res.' + p.id] ? tr('res.' + p.id) : p.resumen}</li>`).join('')}</ul>
    <h3>${tr('resumen.contacto')}</h3>
    <p><a href="https://github.com/Matthew-Garay" target="_blank" rel="noopener">github.com/Matthew-Garay</a> · <a href="https://www.linkedin.com/in/matthewgarayperez/" target="_blank" rel="noopener">LinkedIn</a> · <a href="mailto:${correo}">${correo}</a></p>
    <p><button class="btn primario" data-cv>${tr('resumen.cv')}</button></p>
  </article>`;
  body.querySelector('[data-cv]').onclick = () => descargarCv();
};

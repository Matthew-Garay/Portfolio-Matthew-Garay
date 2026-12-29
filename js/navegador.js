// Navegador: GitHub se muestra desde su API pública (perfil, repos, README y archivos).
// Los sitios *.github.io se abren dentro de la ventana. Los demás bloquean que se muestren
// en otra página, así que se ofrece abrirlos en una pestaña nueva.
// La API de GitHub permite 60 consultas por hora desde cada navegador sin iniciar sesión:
// perfil, repo y archivos se guardan en localStorage 5 min (gh); la lista de repos usa cargarReposInfo (también 5 min).
// "Recargar" y "Actualizar" ignoran la caché y consultan GitHub en vivo. El README se pide en cada visita.
const GH_USUARIO = 'Matthew-Garay';
const GH_TTL_MIN = 5;

// Crea un elemento sin usar innerHTML con datos externos.
// Propiedades: "text" pone texto; "onclick" etc. agregan listeners; el resto son atributos.
const h = (tag, props = {}, ...hijos) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === 'text') e.textContent = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v);
  }
  for (const c of hijos.flat()) if (c != null && c !== false) e.append(c instanceof Node ? c : document.createTextNode(String(c)));
  return e;
};
const fecha = iso => new Date(iso).toLocaleDateString(LANG, { day: '2-digit', month: 'short', year: 'numeric' });

// Consulta a la API de GitHub con caché en localStorage de 5 minutos. forzar: true la salta.
async function gh(ruta, forzar = false) {
  const clave = 'mos-gh' + ruta;
  if (!forzar) {
    let guardado = null;
    try { guardado = JSON.parse(localStorage.getItem(clave)); } catch { /* caché dañada: se ignora */ }
    if (guardado && Date.now() - guardado.t < GH_TTL_MIN * 60000) return guardado.d;
  }
  const r = await fetch(GH_API + ruta, { headers: { Accept: 'application/vnd.github+json' } });
  if (r.status === 404) throw new Error(tr('nav.err-404'));
  if (r.status === 403 || r.status === 429) throw new Error(tr('nav.err-403'));
  if (!r.ok) throw new Error(tr('nav.err-otro', { c: r.status }));
  const datos = await r.json();
  try { localStorage.setItem(clave, JSON.stringify({ t: Date.now(), d: datos })); } catch { /* sin espacio: se usa sin caché */ }
  return datos;
}

// README renderizado de un repo (null si no tiene o si la API no responde).
const leerReadme = (usuario, nombre) => fetch(`${GH_API}/repos/${usuario}/${nombre}/readme`, { headers: { Accept: 'application/vnd.github.html+json' } })
  .then(r => (r.ok ? r.text() : null)).catch(() => null);

// Convierte lo que escribe el usuario en una ruta: perfil, repos, repo, web, bloqueado o inicio.
function ruta(raw) {
  let s = raw.trim();
  if (s === '' || s === 'inicio') return { tipo: 'inicio' };
  if (!/^https?:\/\//i.test(s)) s = 'https://' + s;
  let u;
  try { u = new URL(s); } catch { return null; }
  const host = u.hostname.toLowerCase();
  if (host === 'github.com' || host === 'www.github.com') {
    const p = u.pathname.split('/').filter(Boolean);
    if (p.length === 0) return { tipo: 'perfil', usuario: GH_USUARIO };
    if (p.length === 1) return { tipo: 'perfil', usuario: p[0] };
    if (p.length === 2 && p[1] === 'repos') return { tipo: 'repos', usuario: p[0] };
    return { tipo: 'repo', usuario: p[0], repo: p[1] };
  }
  if (host.endsWith('.github.io')) return { tipo: 'web', url: u.href };
  return { tipo: 'bloqueado', url: u.href };
}

// Dirección que se muestra en la barra (sin https://).
function direccion(r) {
  switch (r.tipo) {
    case 'inicio': return 'inicio';
    case 'perfil': return `github.com/${r.usuario}`;
    case 'repos': return `github.com/${r.usuario}/repos`;
    case 'repo': return `github.com/${r.usuario}/${r.repo}`;
    default: return r.url;
  }
}

const aviso = (titulo, texto, ...extra) => h('div', { class: 'aviso' }, h('h2', { text: titulo }), h('p', { text: texto }), ...extra);

// Hora corta (HH:MM) en el idioma de la página.
const horaCorta = t => new Date(t).toLocaleTimeString(LANG, { hour: '2-digit', minute: '2-digit' });

// Pestañas internas de una página. Cada pestaña es { titulo, render }; render puede ser asíncrono y devuelve un nodo.
// Si el usuario cambia de pestaña antes de que termine una carga, solo se muestra la última pedida.
function conPestanas(pestanas, inicial = 0) {
  const cont = h('div', { class: 'pestanas-cont' });
  let vez = 0;
  const botones = pestanas.map((p, i) => h('button', { type: 'button', class: 'nav-pestana', role: 'tab', text: p.titulo, onclick: () => mostrar(i) }));
  const barra = h('div', { class: 'nav-pestanas', role: 'tablist' }, ...botones);
  async function mostrar(i) {
    const mi = ++vez;
    botones.forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.classList.toggle('activa', k === i); });
    cont.replaceChildren(h('p', { class: 'muted', text: tr('nav.cargando') }));
    let nodo;
    try { nodo = await pestanas[i].render(); }
    catch (err) { nodo = aviso(tr('nav.no-carga'), err.message); }
    if (mi === vez) cont.replaceChildren(nodo);
  }
  mostrar(inicial);
  return h('div', {}, barra, cont);
}

// Tarjeta del perfil: avatar, nombre, bio y cifras.
function tarjetaPerfil(usuario, d) {
  return h('article', { class: 'perfil' },
    h('img', { src: d.avatar_url, alt: '', width: 96, height: 96, class: 'avatar-img' }),
    h('div', {},
      h('h2', { text: d.name || d.login }),
      h('p', { class: 'muted', text: '@' + d.login + (d.location ? ' · ' + d.location : '') + ' · ' + tr('nav.en-github-desde') + ' ' + fecha(d.created_at) }),
      d.bio ? h('p', { text: d.bio }) : null,
      h('ul', { class: 'stats' },
        h('li', {}, h('b', { text: d.public_repos }), ' ' + tr('nav.repos-publicos')),
        h('li', {}, h('b', { text: d.followers }), ' ' + tr('nav.seguidores')),
        h('li', {}, h('b', { text: d.following }), ' ' + tr('nav.siguiendo'))),
      h('p', {},
        h('a', { href: `https://github.com/${usuario}?tab=repositories`, 'data-ir': `https://github.com/${usuario}/repos`, text: tr('nav.ver-repos') }),
        ' · ',
        h('a', { href: d.html_url, target: '_blank', rel: 'noopener', text: tr('nav.abrir-github') }))));
}

// Una fila de repo: nombre (se abre dentro del navegador), botón para abrirlo en GitHub, descripción y datos.
const filaRepo = r => h('li', {},
  h('div', { class: 'fila-repo' },
    h('a', { href: r.html_url, 'data-ir': r.html_url, text: r.name }),
    h('a', { class: 'btn mini', href: r.html_url, target: '_blank', rel: 'noopener', text: tr('nav.abrir-github') })),
  h('span', { class: 'desc', text: r.description || tr('nav.sin-descripcion') }),
  h('span', { class: 'meta', text: [r.language || tr('nav.sin-lenguaje'), '★ ' + r.stargazers_count, r.fork ? tr('nav.bifurcacion') : null, tr('nav.ultimo', { f: fecha(r.pushed_at) })].filter(Boolean).join(' · ') }));

// Vista general del perfil: tarjeta, README del perfil y repos destacados (por estrellas).
async function resumenPerfil(usuario, forzar) {
  const [d, info, html] = await Promise.all([gh(`/users/${usuario}`, forzar), cargarReposInfo(usuario, { forzar }), leerReadme(usuario, usuario)]);
  const destacados = [...info.d].sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 6);
  return h('div', {},
    tarjetaPerfil(usuario, d),
    h('section', {},
      h('h2', { text: tr('nav.readme-perfil') }),
      html ? h('iframe', { class: 'readme', sandbox: 'allow-popups allow-popups-to-escape-sandbox', srcdoc: marcoReadme(html), title: tr('nav.readme-perfil') }) : h('p', { class: 'muted', text: tr('nav.sin-readme-perfil') })),
    h('section', {},
      h('h2', { text: tr('nav.destacados') }),
      h('ul', { class: 'repos' }, ...destacados.map(filaRepo))));
}

// Explorador de repos públicos. Filtra por nombre y por lenguaje mientras se escribe.
// Los datos vienen de cargarReposInfo (caché de 5 min). "Actualizar" ignora la caché y consulta GitHub en vivo.
async function paginaRepos(usuario, forzar = false) {
  let info = await cargarReposInfo(usuario, { forzar });
  let lista = info.d;
  const titulo = h('h2', {});
  const estado = h('p', { class: 'muted estado-datos', role: 'status' });
  const buscar = h('input', { type: 'search', class: 'filtro', placeholder: tr('nav.buscar'), 'aria-label': tr('nav.buscar.aria') });
  const lenguaje = h('select', { class: 'filtro', 'aria-label': tr('nav.lenguaje.aria') });
  const boton = h('button', { type: 'button', class: 'btn', text: tr('gh.actualizar') });
  const ul = h('ul', { class: 'repos' });

  const pintarFiltros = () => {
    const anterior = lenguaje.value;
    const idiomas = [...new Set(lista.map(r => r.language).filter(Boolean))].sort((a, b) => a.localeCompare(b, LANG));
    lenguaje.replaceChildren(h('option', { value: '', text: tr('nav.lenguaje') }), ...idiomas.map(l => h('option', { value: l, text: l })));
    lenguaje.value = idiomas.includes(anterior) ? anterior : '';
  };
  const pintarTitulo = () => { titulo.textContent = tr('nav.repos', { u: usuario, n: lista.length }); };
  const pintarEstado = () => {
    estado.textContent = info.desactualizado
      ? tr('nav.desactualizado', { m: info.motivo, h: horaCorta(info.t) })
      : tr('nav.actualizado', { h: horaCorta(info.t) });
    estado.classList.toggle('aviso-leve', info.desactualizado);
  };
  const pintarLista = () => {
    const q = buscar.value.trim().toLowerCase();
    const visibles = lista.filter(r =>
      (!q || r.name.toLowerCase().includes(q)) && (!lenguaje.value || r.language === lenguaje.value));
    ul.replaceChildren(...(visibles.length ? visibles.map(filaRepo) : [h('li', { class: 'muted', text: tr('nav.sin-filtro') })]));
  };
  const pintarTodo = () => { pintarFiltros(); pintarTitulo(); pintarEstado(); pintarLista(); };

  async function actualizar() {
    boton.disabled = true;
    boton.textContent = tr('gh.consultando');
    try {
      info = await cargarReposInfo(usuario, { forzar: true });
      lista = info.d;
      pintarTodo();
    } catch (err) {
      // Sin datos guardados y sin respuesta: se conserva la lista que ya se ve.
      estado.textContent = err.message;
      estado.classList.add('aviso-leve');
    } finally {
      boton.disabled = false;
      boton.textContent = tr('gh.actualizar');
    }
  }

  boton.onclick = actualizar;
  buscar.addEventListener('input', pintarLista);
  lenguaje.addEventListener('change', pintarLista);
  pintarTodo();
  return h('section', {},
    titulo,
    estado,
    h('div', { class: 'filtros' }, buscar, lenguaje, boton),
    ul);
}

// Estilo del README dentro del marco (sin scripts; los enlaces se abren en pestaña nueva).
const estiloReadme = 'body{font:15px/1.6 system-ui,sans-serif;color:#1b1b1b;margin:0;padding:14px}img{max-width:100%}pre{background:#f1f3f4;padding:10px;overflow:auto}table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:4px 8px}a{color:#2437e8}';
const marcoReadme = html => `<!doctype html><meta charset="utf-8"><base target="_blank"><style>${estiloReadme}</style>${html}`;

// Detalle de un repo: datos, enlaces y su README.
async function paginaRepo(usuario, nombre, forzar = false) {
  const [d, html] = await Promise.all([gh(`/repos/${usuario}/${nombre}`, forzar), leerReadme(usuario, nombre)]);
  return h('article', { class: 'repo' },
    h('h2', { text: d.full_name }),
    h('p', { text: d.description || tr('nav.sin-descripcion') }),
    h('p', { class: 'meta', text: [d.language || tr('nav.sin-lenguaje'), '★ ' + d.stargazers_count, tr('nav.forks', { n: d.forks_count }), tr('nav.ultimo', { f: fecha(d.pushed_at) })].filter(Boolean).join(' · ') }),
    h('p', {},
      h('a', { href: d.html_url, target: '_blank', rel: 'noopener', text: tr('nav.ver-codigo') }),
      d.homepage && /^https?:\/\//.test(d.homepage) ? [' · ', h('a', { href: d.homepage, target: '_blank', rel: 'noopener', text: tr('nav.ver-demo') })] : null),
    html
      ? h('iframe', { class: 'readme', sandbox: 'allow-popups allow-popups-to-escape-sandbox', srcdoc: marcoReadme(html), title: tr('nav.readme-de', { n: nombre }) })
      : h('p', { class: 'muted', text: tr('nav.sin-readme') }));
}

// Archivos de un repo, con carpetas que se abren en vivo y botón para subir. Solo lectura.
async function archivosRepo(usuario, nombre, forzar = false) {
  const cont = h('div', { class: 'archivos' });
  const pintar = async (carpeta, recargar) => {
    cont.replaceChildren(h('p', { class: 'muted', text: tr('nav.cargando') }));
    const ruta = carpeta ? '/' + carpeta.split('/').map(encodeURIComponent).join('/') : '';
    const datos = await gh(`/repos/${usuario}/${nombre}/contents${ruta}`, recargar);
    const lista = (Array.isArray(datos) ? datos : [datos]).slice().sort((a, b) => (a.type === b.type ? a.name.localeCompare(b.name, LANG) : a.type === 'dir' ? -1 : 1));
    const padre = carpeta.includes('/') ? carpeta.slice(0, carpeta.lastIndexOf('/')) : '';
    cont.replaceChildren(
      h('p', { class: 'migas' },
        h('b', { text: nombre + (carpeta ? ' / ' + carpeta : '') }),
        carpeta ? [' ', h('button', { type: 'button', class: 'btn mini', text: tr('nav.subir'), onclick: () => pintar(padre, false) })] : null),
      lista.length
        ? h('ul', { class: 'repos' }, ...lista.map(e => h('li', {},
            e.type === 'dir'
              ? h('button', { type: 'button', class: 'enlace-btn', text: e.name + '/', onclick: () => pintar(e.path, false) })
              : h('a', { href: e.html_url, target: '_blank', rel: 'noopener', text: e.name }),
            h('span', { class: 'meta', text: e.type === 'dir' ? tr('nav.tipo-carpeta') : tr('nav.tipo-archivo') + (e.size != null ? ' · ' + e.size + ' B' : '') }))))
        : h('p', { class: 'muted', text: tr('nav.sin-archivos') }));
  };
  await pintar('', forzar);
  return cont;
}

// Inicio: marcadores y el explorador de repos públicos. Los enlaces de GitHub y de las demos se abren aquí dentro.
async function paginaInicio(forzar = false) {
  const marcadores = [
    ['GitHub', `https://github.com/${GH_USUARIO}`, true],
    ['LinkedIn', 'https://linkedin.com/in/matthewgarayperez', false],
    ['WeftScan', `https://github.com/${GH_USUARIO}/WeftScan`, true],
    [tr('nombre.simulador-terminal'), 'https://matthew-garay.github.io/simulador-terminal/', true],
  ];
  let explorador;
  try { explorador = await paginaRepos(GH_USUARIO, forzar); }
  catch (err) { explorador = aviso(tr('nav.no-carga'), err.message, h('p', {}, h('a', { href: `https://github.com/${GH_USUARIO}?tab=repositories`, target: '_blank', rel: 'noopener', text: tr('nav.ver-repos') }))); }
  return h('div', {},
    h('p', { class: 'muted', text: tr('nav.bienvenida') }),
    h('section', {},
      h('h2', { text: tr('nav.marcadores') }),
      h('ul', { class: 'accesos' },
        ...marcadores.map(([texto, url, dentro]) => h('li', {},
          dentro
            ? h('a', { href: url, 'data-ir': url, text: texto })
            : h('a', { href: url, target: '_blank', rel: 'noopener', text: texto + ' ' + tr('nav.pestana') }))))),
    explorador);
}

// Las páginas de perfil y de repos tienen pestañas; el repo, README y archivos.
async function construir(r, forzar) {
  switch (r.tipo) {
    case 'inicio': return paginaInicio(forzar);
    case 'perfil':
    case 'repos': {
      const pestanas = [
        { titulo: tr('nav.pestana-resumen'), render: () => resumenPerfil(r.usuario, forzar) },
        { titulo: tr('nav.pestana-repos'), render: () => paginaRepos(r.usuario, forzar) },
      ];
      return conPestanas(pestanas, r.tipo === 'repos' ? 1 : 0);
    }
    case 'repo': return conPestanas([
      { titulo: tr('nav.pestana-readme'), render: () => paginaRepo(r.usuario, r.repo, forzar) },
      { titulo: tr('nav.pestana-archivos'), render: () => archivosRepo(r.usuario, r.repo, forzar) },
    ]);
    case 'web': return h('iframe', { class: 'web-frame', src: r.url, title: tr('nav.tab-web') });
    default: return aviso(tr('nav.no-sitio'),
      `${new URL(r.url).hostname} ${tr('nav.no-permite')}`,
      h('p', {}, h('a', { class: 'btn', href: r.url, target: '_blank', rel: 'noopener', text: tr('nav.nueva-pestana') })));
  }
}

APPS.navegador = body => {
  body.innerHTML = `<div class="nav-bar">
      <button class="btn" data-act="atras" data-i18n-attr="aria-label:nav.atras;title:nav.atras">‹</button>
      <button class="btn" data-act="adelante" data-i18n-attr="aria-label:nav.adelante;title:nav.adelante">›</button>
      <button class="btn" data-act="recargar" data-i18n-attr="aria-label:nav.recargar;title:nav.recargar">↻</button>
      <button class="btn" data-act="inicio" data-i18n-attr="aria-label:nav.inicio;title:nav.inicio">⌂</button>
      <form class="nav-form"><input name="url" data-i18n-attr="aria-label:nav.direccion" placeholder="github.com/Matthew-Garay" autocomplete="off" spellcheck="false"></form>
    </div>
    <div class="nav-page" aria-live="polite"></div>`;
  const form = body.querySelector('form'), input = form.url, page = body.querySelector('.nav-page');
  const atras = [], adelante = [];
  let actual = null, vez = 0;

  // entrada: texto de la barra o una ruta ya resuelta. historial: false al volver o avanzar.
  // forzar: true ignora la caché y consulta GitHub en vivo (botón recargar).
  async function ir(entrada, { historial = true, forzar = false } = {}) {
    const r = typeof entrada === 'string' ? ruta(entrada) : entrada;
    if (!r) return page.replaceChildren(aviso(tr('nav.direccion-no-valida'), 'github.com/Matthew-Garay'));
    if (historial && actual) { atras.push(actual); adelante.length = 0; }
    actual = r;
    input.value = direccion(r);
    const mi = ++vez;
    page.replaceChildren(h('p', { class: 'muted', text: tr('nav.cargando') }));
    let nodo;
    try { nodo = await construir(r, forzar); }
    catch (err) {
      // Si la API no responde o se alcanzó el límite, se ofrece el perfil directo en GitHub.
      nodo = aviso(tr('nav.no-carga'), err.message,
        h('p', {}, h('a', { href: `https://github.com/${GH_USUARIO}`, target: '_blank', rel: 'noopener', text: tr('nav.ver-perfil-github') })));
    }
    if (mi === vez) page.replaceChildren(nodo); // solo pinta la última navegación pedida
  }

  form.onsubmit = e => { e.preventDefault(); const v = input.value.trim(); if (v) ir(v); };
  body.querySelector('[data-act="atras"]').onclick = () => { if (atras.length) { adelante.push(actual); ir(atras.pop(), { historial: false }); } };
  body.querySelector('[data-act="adelante"]').onclick = () => { if (adelante.length) { atras.push(actual); ir(adelante.pop(), { historial: false }); } };
  body.querySelector('[data-act="recargar"]').onclick = () => { if (actual) ir(actual, { historial: false, forzar: true }); };
  body.querySelector('[data-act="inicio"]').onclick = () => { if (actual.tipo !== 'inicio') ir('inicio'); };
  // Los enlaces marcados con data-ir se abren dentro del navegador.
  page.addEventListener('click', e => {
    const a = e.target.closest('a[data-ir]');
    if (!a) return;
    e.preventDefault();
    ir(a.dataset.ir);
  });

  ir('inicio', { historial: false });
  // Al cambiar de idioma se vuelve a dibujar la página que se ve (sin forzar: se usa la caché).
  return { go: raw => ir(raw), idioma: () => { if (actual) ir(actual, { historial: false }); } };
};

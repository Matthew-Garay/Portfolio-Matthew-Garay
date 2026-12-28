// Navegador: GitHub se muestra desde su API pública (perfil, repos, README y explorador).
// Los sitios *.github.io se abren dentro de la ventana. Los demás bloquean que se muestren
// en otra página, así que se ofrece abrirlos en una pestaña nueva.
// La API de GitHub permite 60 consultas por hora desde cada navegador sin iniciar sesión:
// perfil y README se guardan en sessionStorage; la lista de repos, en localStorage (cargarRepos, 30 min).
const GH_USUARIO = 'Matthew-Garay';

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

// Consulta a la API de GitHub con caché en sessionStorage.
async function gh(ruta) {
  const clave = 'gh' + ruta;
  const guardado = sessionStorage.getItem(clave);
  if (guardado) return JSON.parse(guardado);
  const r = await fetch('https://api.github.com' + ruta, { headers: { Accept: 'application/vnd.github+json' } });
  if (r.status === 404) throw new Error('GitHub no encontró esa página. Revisa la dirección.');
  if (r.status === 403) throw new Error('GitHub limitó las consultas desde este navegador por un rato. Prueba en unos minutos.');
  if (!r.ok) throw new Error('GitHub respondió con error ' + r.status + '.');
  const datos = await r.json();
  sessionStorage.setItem(clave, JSON.stringify(datos));
  return datos;
}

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

async function paginaPerfil(usuario) {
  const d = await gh(`/users/${usuario}`);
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

// Explorador de repos públicos: filtro por nombre y por lenguaje. Los datos vienen de cargarRepos (caché de 30 min).
async function paginaRepos(usuario) {
  const lista = await cargarRepos(usuario);
  const buscar = h('input', { type: 'search', class: 'filtro', placeholder: tr('nav.buscar'), 'aria-label': tr('nav.buscar.aria') });
  const idiomas = [...new Set(lista.map(r => r.language).filter(Boolean))].sort((a, b) => a.localeCompare(b, LANG));
  const lenguaje = h('select', { class: 'filtro', 'aria-label': tr('nav.lenguaje.aria') },
    h('option', { value: '', text: tr('nav.lenguaje') }),
    ...idiomas.map(l => h('option', { value: l, text: l })));
  const ul = h('ul', { class: 'repos' });
  const pintar = () => {
    const q = buscar.value.trim().toLowerCase();
    const visibles = lista.filter(r =>
      (!q || r.name.toLowerCase().includes(q)) && (!lenguaje.value || r.language === lenguaje.value));
    ul.replaceChildren(...(visibles.length ? visibles : [h('li', { class: 'muted', text: tr('nav.sin-filtro') })]).map(r => r.nodeType ? r :
      h('li', {},
        h('a', { href: r.html_url, 'data-ir': r.html_url, text: r.name }),
        h('span', { class: 'desc', text: r.description || tr('nav.sin-descripcion') }),
        h('span', { class: 'meta', text: [r.language || tr('nav.sin-lenguaje'), '★ ' + r.stargazers_count, r.fork ? tr('nav.bifurcacion') : null, tr('nav.ultimo', { f: fecha(r.pushed_at) })].filter(Boolean).join(' · ') }))));
  };
  buscar.addEventListener('input', pintar);
  lenguaje.addEventListener('change', pintar);
  pintar();
  return h('section', {},
    h('h2', { text: tr('nav.repos', { u: usuario, n: lista.length }) }),
    h('div', { class: 'filtros' }, buscar, lenguaje),
    ul);
}

async function paginaRepo(usuario, nombre) {
  const leerme = fetch(`https://api.github.com/repos/${usuario}/${nombre}/readme`, { headers: { Accept: 'application/vnd.github.html+json' } })
    .then(r => (r.ok ? r.text() : null)).catch(() => null);
  const [d, html] = await Promise.all([gh(`/repos/${usuario}/${nombre}`), leerme]);
  const estilo = 'body{font:15px/1.6 system-ui,sans-serif;color:#1b1b1b;margin:0;padding:14px}img{max-width:100%}pre{background:#f1f3f4;padding:10px;overflow:auto}table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:4px 8px}a{color:#2437e8}';
  const documento = html ? `<!doctype html><meta charset="utf-8"><base target="_blank"><style>${estilo}</style>${html}` : null;
  return h('article', { class: 'repo' },
    h('h2', { text: d.full_name }),
    h('p', { text: d.description || tr('nav.sin-descripcion') }),
    h('p', { class: 'meta', text: [d.language || tr('nav.sin-lenguaje'), '★ ' + d.stargazers_count, tr('nav.forks', { n: d.forks_count }), tr('nav.ultimo', { f: fecha(d.pushed_at) })].filter(Boolean).join(' · ') }),
    h('p', {},
      h('a', { href: d.html_url, target: '_blank', rel: 'noopener', text: tr('nav.ver-codigo') }),
      d.homepage && /^https?:\/\//.test(d.homepage) ? [' · ', h('a', { href: d.homepage, target: '_blank', rel: 'noopener', text: tr('nav.ver-demo') })] : null),
    documento
      // Sin scripts (sandbox sin allow-scripts); los enlaces se abren en pestaña nueva.
      ? h('iframe', { class: 'readme', sandbox: 'allow-popups allow-popups-to-escape-sandbox', srcdoc: documento, title: 'README de ' + nombre })
      : h('p', { class: 'muted', text: tr('nav.sin-readme') }));
}

// Inicio: marcadores y el explorador de repos públicos. Los enlaces de GitHub y de las demos se abren aquí dentro.
async function paginaInicio() {
  const marcadores = [
    ['GitHub', `https://github.com/${GH_USUARIO}`, true],
    ['LinkedIn', 'https://linkedin.com/in/matthewgarayperez', false],
    ['WeftScan', `https://github.com/${GH_USUARIO}/WeftScan`, true],
    [tr('nombre.simulador-terminal'), 'https://matthew-garay.github.io/simulador-terminal/', true],
  ];
  let explorador;
  try { explorador = await paginaRepos(GH_USUARIO); }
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

async function construir(r) {
  switch (r.tipo) {
    case 'inicio': return paginaInicio();
    case 'perfil': return paginaPerfil(r.usuario);
    case 'repos': return paginaRepos(r.usuario);
    case 'repo': return paginaRepo(r.usuario, r.repo);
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
      <button class="btn" data-act="inicio" data-i18n-attr="aria-label:nav.inicio;title:nav.inicio">⌂</button>
      <form class="nav-form"><input name="url" data-i18n-attr="aria-label:nav.direccion" placeholder="github.com/Matthew-Garay" autocomplete="off" spellcheck="false"></form>
    </div>
    <div class="nav-page" aria-live="polite"></div>`;
  const form = body.querySelector('form'), input = form.url, page = body.querySelector('.nav-page');
  const atras = [], adelante = [];
  let actual = null, vez = 0;

  // entrada: texto de la barra o una ruta ya resuelta. historial: false al volver o avanzar.
  async function ir(entrada, { historial = true } = {}) {
    const r = typeof entrada === 'string' ? ruta(entrada) : entrada;
    if (!r) return page.replaceChildren(aviso(tr('nav.direccion-no-valida'), 'github.com/Matthew-Garay'));
    if (historial && actual) { atras.push(actual); adelante.length = 0; }
    actual = r;
    input.value = direccion(r);
    const mi = ++vez;
    page.replaceChildren(h('p', { class: 'muted', text: tr('nav.cargando') }));
    let nodo;
    try { nodo = await construir(r); }
    catch (err) { nodo = aviso(tr('nav.no-carga'), err.message); }
    if (mi === vez) page.replaceChildren(nodo); // solo pinta la última navegación pedida
  }

  form.onsubmit = e => { e.preventDefault(); const v = input.value.trim(); if (v) ir(v); };
  body.querySelector('[data-act="atras"]').onclick = () => { if (atras.length) { adelante.push(actual); ir(atras.pop(), { historial: false }); } };
  body.querySelector('[data-act="adelante"]').onclick = () => { if (adelante.length) { atras.push(actual); ir(adelante.pop(), { historial: false }); } };
  body.querySelector('[data-act="inicio"]').onclick = () => { if (actual.tipo !== 'inicio') ir('inicio'); };
  // Los enlaces marcados con data-ir se abren dentro del navegador.
  page.addEventListener('click', e => {
    const a = e.target.closest('a[data-ir]');
    if (!a) return;
    e.preventDefault();
    ir(a.dataset.ir);
  });

  ir('inicio', { historial: false });
  // Al cambiar de idioma se vuelve a dibujar la página que se ve.
  return { go: raw => ir(raw), idioma: () => { if (actual) ir(actual, { historial: false }); } };
};

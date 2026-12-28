// GitHub en el escritorio: commits de hoy, logros y repos recientes.
// Usa solo la API pública. Los commits de repos privados no aparecen aquí, y los eventos
// públicos cubren unos 90 días y hasta 300 eventos; los logros se calculan sobre eso.
const GH_USER = 'Matthew-Garay';
const GH_API = 'https://api.github.com';
const GH_CACHE_MIN = 10; // minutos que se reutiliza una respuesta (sessionStorage)

async function ghCache(ruta) {
  const clave = 'ghc:' + ruta;
  let g = null;
  try { g = JSON.parse(sessionStorage.getItem(clave)); } catch {}
  if (g && Date.now() - g.t < GH_CACHE_MIN * 60000) return g.d;
  const r = await fetch(GH_API + ruta, { headers: { Accept: 'application/vnd.github+json' } });
  if (r.status === 403) throw new Error(tr('gh.limite'));
  if (!r.ok) throw new Error(tr('gh.respondio', { c: r.status }));
  const d = await r.json();
  sessionStorage.setItem(clave, JSON.stringify({ t: Date.now(), d }));
  return d;
}

// Repos públicos de un usuario (API pública, sin autenticación). Caché en localStorage durante 5 min.
// Con forzar: true se ignora la caché y se consulta GitHub en vivo.
// Si GitHub falla o limita las consultas, se usa la última respuesta guardada aunque ya haya vencido,
// marcada como desactualizada. Lanza un Error con un motivo legible solo si no hay nada guardado.
const REPOS_TTL_MIN = 5;
async function cargarReposInfo(usuario = GH_USER, { forzar = false } = {}) {
  const clave = 'mos-repos:' + usuario;
  let guardado = null;
  try { guardado = JSON.parse(localStorage.getItem(clave)); } catch { /* caché dañada: se ignora */ }
  const hayCache = Array.isArray(guardado?.d);
  if (hayCache && !forzar && Date.now() - guardado.t < REPOS_TTL_MIN * 60000) {
    return { d: guardado.d, t: guardado.t, desactualizado: false, motivo: null };
  }
  let motivo;
  try {
    const r = await fetch(`${GH_API}/users/${encodeURIComponent(usuario)}/repos?sort=updated&per_page=100`, { headers: { Accept: 'application/vnd.github+json' } });
    if (r.ok) {
      const d = await r.json();
      if (Array.isArray(d)) {
        const t = Date.now();
        try { localStorage.setItem(clave, JSON.stringify({ t, d })); } catch { /* sin espacio: se usa sin caché */ }
        return { d, t, desactualizado: false, motivo: null };
      }
      motivo = tr('gh.inesperada');
    } else if (r.status === 403 || r.status === 429) {
      motivo = tr('gh.limite');
    } else {
      motivo = tr('gh.respondio', { c: r.status });
    }
  } catch {
    motivo = tr('gh.sin-red');
  }
  if (hayCache) return { d: guardado.d, t: guardado.t, desactualizado: true, motivo };
  throw new Error(motivo);
}
// Solo la lista de repos (escritorio y terminal).
const cargarRepos = async (usuario = GH_USER) => (await cargarReposInfo(usuario)).d;

// Día local en formato AAAA-MM-DD (los eventos vienen en UTC).
const diaLocal = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

// Un push = uno o más commits. payload.size es el número real de commits del push.
function pushInfo(ev) {
  const p = ev.payload || {};
  return {
    repo: ev.repo.name.split('/')[1] || ev.repo.name,
    fecha: new Date(ev.created_at),
    n: p.size ?? p.commits?.length ?? 0,
    rama: (p.ref || '').replace('refs/heads/', ''),
    mensajes: (p.commits || []).map(c => c.message.split('\n')[0]),
  };
}

// Longitud de la racha más larga de días seguidos (dias: lista de AAAA-MM-DD).
function rachaMax(dias) {
  const nums = [...new Set(dias)]
    .map(s => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d) / 864e5; })
    .sort((a, b) => a - b);
  let mejor = 0, actual = 0, prev = null;
  for (const n of nums) {
    actual = prev !== null && n === prev + 1 ? actual + 1 : 1;
    mejor = Math.max(mejor, actual);
    prev = n;
  }
  return mejor;
}

// Estado compartido por todo el escritorio. cargarGitHub() lo llena una sola vez.
const ESTADO_GH = { listo: false, error: null, perfil: null, repos: [], pushes: [], hoy: [], logros: [], promesa: null };

function calcularLogros() {
  const dias = ESTADO_GH.pushes.map(p => diaLocal(p.fecha));
  const reposActivos = new Set(ESTADO_GH.pushes.map(p => p.repo)).size;
  const estrellas = ESTADO_GH.repos.reduce((s, r) => s + r.stargazers_count, 0);
  const lenguajes = new Set(ESTADO_GH.repos.map(r => r.language).filter(Boolean)).size;
  return [
    { titulo: tr('logro.primer-push'), desc: tr('logro.primer-push.d'), valor: ESTADO_GH.pushes.length, meta: 1 },
    { titulo: tr('logro.constancia'), desc: tr('logro.constancia.d'), valor: new Set(dias).size, meta: 10 },
    { titulo: tr('logro.racha'), desc: tr('logro.racha.d'), valor: rachaMax(dias), meta: 5 },
    { titulo: tr('logro.multirepo'), desc: tr('logro.multirepo.d'), valor: reposActivos, meta: 5 },
    { titulo: tr('logro.publicador'), desc: tr('logro.publicador.d'), valor: ESTADO_GH.perfil?.public_repos ?? 0, meta: 10 },
    { titulo: tr('logro.estrella'), desc: tr('logro.estrella.d'), valor: estrellas, meta: 1 },
    { titulo: tr('logro.poliglota'), desc: tr('logro.poliglota.d'), valor: lenguajes, meta: 4 },
    { titulo: tr('logro.comunidad'), desc: tr('logro.comunidad.d'), valor: ESTADO_GH.perfil?.followers ?? 0, meta: 1 },
  ];
}

function cargarGitHub() {
  if (ESTADO_GH.promesa) return ESTADO_GH.promesa;
  ESTADO_GH.promesa = (async () => {
    try {
      const [perfil, repos] = await Promise.all([
        ghCache(`/users/${GH_USER}`),
        cargarRepos(GH_USER),
      ]);
      // Los eventos se piden en 3 páginas de 100. Si una falla, se usan las demás.
      const paginas = await Promise.allSettled([1, 2, 3].map(p => ghCache(`/users/${GH_USER}/events/public?per_page=100&page=${p}`)));
      const eventos = paginas.filter(p => p.status === 'fulfilled').flatMap(p => p.value);
      ESTADO_GH.perfil = perfil;
      ESTADO_GH.repos = repos;
      ESTADO_GH.pushes = eventos.filter(e => e.type === 'PushEvent').map(pushInfo).sort((a, b) => b.fecha - a.fecha);
      const hoy = diaLocal(new Date());
      ESTADO_GH.hoy = ESTADO_GH.pushes.filter(p => diaLocal(p.fecha) === hoy);
      ESTADO_GH.logros = calcularLogros();
      ESTADO_GH.listo = true;
    } catch (err) {
      ESTADO_GH.error = err.message;
    }
    actualizarPanelGitHub();
    return ESTADO_GH;
  })();
  return ESTADO_GH.promesa;
}

// Píldora del panel superior: commits de hoy.
function actualizarPanelGitHub() {
  const pill = document.getElementById('pill-commits');
  if (!pill) return;
  pill.hidden = false;
  if (ESTADO_GH.error) { pill.textContent = tr('gh.sin-datos'); pill.title = ESTADO_GH.error; return; }
  if (!ESTADO_GH.listo) { pill.textContent = 'github: …'; return; }
  const total = ESTADO_GH.hoy.reduce((s, p) => s + p.n, 0);
  pill.hidden = total === 0; // un cero en la barra parece inactividad: se oculta
  pill.textContent = tr('gh.commits-hoy', { n: total });
}
// Al cambiar de idioma, la píldora se vuelve a escribir en el idioma nuevo.
alCambiarIdioma(() => actualizarPanelGitHub());

// Ventana github.log: actividad de hoy, logros y repos recientes.
APPS.actividad = body => {
  body.innerHTML = '<div class="gh"></div>';
  const cont = body.querySelector('.gh');

  const seccion = (titulo, ...hijos) => h('section', { class: 'gh-sec' }, h('h3', { text: titulo }), ...hijos);

  function pintar() {
    if (ESTADO_GH.error) {
      cont.replaceChildren(h('div', { class: 'aviso' },
        h('p', { text: tr('gh.no-consulta', { e: ESTADO_GH.error }) }),
        h('p', {}, h('a', { href: `https://github.com/${GH_USER}`, target: '_blank', rel: 'noopener', text: tr('gh.ver-perfil') }))));
      return;
    }
    const total = ESTADO_GH.hoy.reduce((s, p) => s + p.n, 0);
    const hoy = total
      ? h('ul', { class: 'gh-lista' }, ...ESTADO_GH.hoy.map(p => h('li', {},
          h('span', { class: 'hora', text: p.fecha.toLocaleTimeString(LANG, { hour: '2-digit', minute: '2-digit' }) }),
          h('b', { text: p.repo }),
          h('span', { class: 'muted', text: ` · ${p.rama || 'main'} · ${p.n} ${p.n === 1 ? tr('gh.commit') : tr('gh.commits')}` }),
          p.mensajes[0] ? h('span', { class: 'msg', text: p.mensajes[0] }) : null)))
      : h('p', { class: 'muted', text: tr('term.sin-commits') });

    const logros = h('div', { class: 'logros' }, ...ESTADO_GH.logros.map(l => {
      const ok = l.valor >= l.meta;
      const pct = Math.min(100, Math.round(l.valor / l.meta * 100));
      return h('div', { class: 'logro' + (ok ? ' ok' : '') },
        h('div', { class: 'logro-top' }, h('b', { text: l.titulo }), h('span', { class: 'estado', text: ok ? tr('term.desbloqueado') : `${l.valor} / ${l.meta}` })),
        h('p', { class: 'muted', text: l.desc }),
        h('div', { class: 'barra' }, h('i', { style: `width:${pct}%` })));
    }));

    const recientes = h('ul', { class: 'gh-lista' }, ...ESTADO_GH.repos.slice(0, 5).map(r => h('li', {},
      h('a', { href: r.html_url, target: '_blank', rel: 'noopener', text: r.name }),
      h('span', { class: 'muted', text: [r.language, r.description].filter(Boolean).join(' · ') }))));

    cont.replaceChildren(
      seccion(tr('gh.hoy', { n: total, c: total === 1 ? tr('gh.commit') : tr('gh.commits') }), hoy),
      seccion(tr('gh.logros'), h('p', { class: 'muted', text: tr('gh.logros-nota') }), logros),
      seccion(tr('gh.recientes'), recientes),
      h('p', { class: 'muted pie' }, h('button', { class: 'btn', text: tr('gh.actualizar'), onclick: () => {
        Object.keys(sessionStorage).filter(k => k.startsWith('ghc:')).forEach(k => sessionStorage.removeItem(k));
        Object.assign(ESTADO_GH, { promesa: null, listo: false, error: null });
        cont.replaceChildren(h('p', { class: 'muted', text: tr('gh.consultando') }));
        cargarGitHub().then(pintar);
      } })));
  }

  if (ESTADO_GH.listo || ESTADO_GH.error) pintar();
  else { cont.replaceChildren(h('p', { class: 'muted', text: tr('gh.consultando') })); cargarGitHub().then(pintar); }
};

// Arranca la carga en segundo plano: el panel superior se actualiza solo.
cargarGitHub();

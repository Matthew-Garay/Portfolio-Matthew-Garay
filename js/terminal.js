// Terminal: consola de comandos que lee el contenido de las demás ventanas.
const sinAcentos = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

APPS.terminal = body => {
  body.innerHTML = '<pre class="term-out" aria-live="polite"></pre><form class="term-line"><label for="term-in">C:\\Usuarios\\Matthew&gt;</label><input id="term-in" autocomplete="off" spellcheck="false" autocapitalize="off"></form>';
  const out = body.querySelector('.term-out'), form = body.querySelector('form'), input = form.querySelector('input');
  const historial = [];
  let h = 0;

  const print = texto => { out.textContent += texto + '\n'; body.scrollTop = body.scrollHeight; };
  // Texto plano de una ventana, sin las líneas vacías que deja la indentación del HTML.
  const textoDe = id => document.getElementById(id).content.textContent
    .split('\n').map(l => l.trim()).filter(Boolean).join('\n');
  const visibles = () => [...templates].filter(t => !('hidden' in t.dataset));

  const CMDS = {
    ayuda: () => [
      'ayuda              muestra esta lista',
      'sobre              quién soy',
      'proyectos          mis proyectos',
      'habilidades        tecnologías que uso',
      'contacto           cómo escribirme',
      'dir                elementos del escritorio',
      'abrir <nombre>     abre una ventana (ej. abrir paint)',
      'fecha              fecha y hora',
      'ver                versión del sistema',
      'eco <texto>        repite el texto',
      'cls                limpia la pantalla',
      'salir              cierra la terminal',
    ].join('\n'),
    sobre: () => textoDe('sobre'),
    proyectos: () => [...document.getElementById('proyectos').content.querySelectorAll('h3')]
      .map(h3 => '  ' + h3.textContent).join('\n'),
    habilidades: () => textoDe('habilidades'),
    contacto: () => textoDe('contacto'),
    dir: () => visibles().map(t => '  ' + t.dataset.title).join('\n') + `\n  ${visibles().length} elementos`,
    abrir: arg => {
      if (!arg) return 'Uso: abrir <nombre>';
      const t = visibles().find(t => sinAcentos(t.dataset.title).startsWith(sinAcentos(arg)));
      if (!t) return `No se encontró "${arg}". Escribe dir para ver los nombres.`;
      openWin(t);
      return 'Abriendo ' + t.dataset.title + '...';
    },
    fecha: () => new Date().toLocaleString('es'),
    ver: () => 'Matthew OS [Versión 1.0]',
    eco: arg => arg,
    cls: () => { out.textContent = ''; },
    salir: () => { closeWin('terminal'); },
  };

  form.onsubmit = e => {
    e.preventDefault();
    const linea = input.value.trim();
    input.value = '';
    print('C:\\Usuarios\\Matthew>' + linea);
    if (!linea) return;
    historial.push(linea);
    h = historial.length;
    const [cmd, ...resto] = linea.split(/\s+/);
    const fn = CMDS[sinAcentos(cmd)];
    const res = fn ? fn(resto.join(' ')) : `"${cmd}" no se reconoce como un comando. Escribe ayuda.`;
    if (typeof res === 'string') print(res + '\n');
  };
  // Flechas arriba/abajo recorren los comandos anteriores.
  input.onkeydown = e => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    e.preventDefault();
    h = Math.min(historial.length, Math.max(0, h + (e.key === 'ArrowUp' ? -1 : 1)));
    input.value = historial[h] || '';
  };
  body.onclick = () => { if (!getSelection().toString()) input.focus(); };

  print('Matthew OS [Versión 1.0]\nEscribe ayuda para ver los comandos.\n');
};

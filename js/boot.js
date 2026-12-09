// Secuencia de arranque: BIOS → barra de carga → bienvenida.
// Se recuerda en localStorage para no repetirla en cada visita ("Reiniciar…" la vuelve a mostrar).
(() => {
  const KEY = 'mos-intro-vista';
  const boot = document.getElementById('boot');
  if (localStorage.getItem(KEY)) return boot.remove();

  // Mientras dura el arranque, el escritorio de detrás no recibe foco ni clics.
  const fondo = [...document.body.children].filter(el => el !== boot && el.tagName !== 'SCRIPT');
  fondo.forEach(el => el.inert = true);

  const bios = boot.querySelector('.bios');
  const loading = boot.querySelector('.loading');
  const progress = boot.querySelector('.progress');
  const login = boot.querySelector('.login');
  const timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));

  const LINEAS = [
    'Matthew BIOS v1.0  (C) 2026 Matthew Garay',
    '',
    'Iniciando Matthew OS...',
    'Comprobando memoria... 640K OK',
    'Detectando unidades... C:\\ OK',
    'Cargando habilidades... OK',
    'Cargando proyectos... OK',
    'Montando escritorio... OK',
  ];
  LINEAS.forEach((l, i) => later(() => { bios.textContent += l + '\n'; }, 250 * i));

  const T_CARGA = 250 * LINEAS.length + 400, BLOQUES = 20;
  later(() => { bios.hidden = true; loading.hidden = false; }, T_CARGA);
  for (let i = 1; i <= BLOQUES; i++) {
    later(() => {
      progress.append(document.createElement('span'));
      progress.setAttribute('aria-valuenow', i * 100 / BLOQUES);
    }, T_CARGA + 100 * i);
  }
  later(() => {
    loading.hidden = true;
    login.hidden = false;
    login.querySelector('.entrar').focus();
  }, T_CARGA + 100 * BLOQUES + 400);

  function terminar(conSonido) {
    timers.forEach(clearTimeout);
    localStorage.setItem(KEY, '1');
    if (conSonido) sonidoInicio();
    fondo.forEach(el => el.inert = false);
    boot.remove();
    document.querySelector('.win.active .x')?.focus();
  }
  login.querySelector('.entrar').onclick = () => terminar(true);
  boot.querySelector('.skip').onclick = () => terminar(false);
})();

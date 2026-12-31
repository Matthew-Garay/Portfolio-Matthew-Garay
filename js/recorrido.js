// Recorrido corto del escritorio: aparece una vez por navegador, unos segundos después del arranque.
(() => {
  const CLAVE = 'mos-recorrido';
  if (localStorage.getItem(CLAVE)) return;
  const claves = ['recorrido.1', 'recorrido.2', 'recorrido.3', 'recorrido.4'];
  let paso = 0, el = null;

  function cerrar() {
    localStorage.setItem(CLAVE, '1');
    el?.remove();
    el = null;
  }
  function pintar() {
    if (!el) return;
    el.replaceChildren();
    const texto = document.createElement('p');
    texto.textContent = tr(claves[paso]);
    const pie = document.createElement('div');
    pie.className = 'recorrido-pie';
    const cuenta = document.createElement('span');
    cuenta.className = 'recorrido-paso';
    cuenta.textContent = `${paso + 1} / ${claves.length}`;
    const acciones = document.createElement('div');
    acciones.className = 'recorrido-acc';
    const saltar = Object.assign(document.createElement('button'), { className: 'btn-texto', textContent: tr('recorrido.saltar') });
    saltar.onclick = cerrar;
    const siguiente = Object.assign(document.createElement('button'), { className: 'btn primario' });
    const ultimo = paso === claves.length - 1;
    siguiente.textContent = tr(ultimo ? 'recorrido.listo' : 'recorrido.siguiente');
    siguiente.onclick = () => { if (ultimo) cerrar(); else { paso++; pintar(); } };
    acciones.append(saltar, siguiente);
    pie.append(cuenta, acciones);
    el.append(texto, pie);
    siguiente.focus();
  }
  function mostrar() {
    if (localStorage.getItem(CLAVE) || el) return;
    el = document.createElement('div');
    el.id = 'recorrido';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-live', 'polite');
    document.body.append(el);
    pintar();
  }
  // Espera a que termine el arranque y da unos segundos antes de aparecer.
  const espera = setInterval(() => {
    if (document.getElementById('boot')) return;
    clearInterval(espera);
    setTimeout(mostrar, 6000);
  }, 500);
  alCambiarIdioma(() => { if (el) pintar(); });
})();

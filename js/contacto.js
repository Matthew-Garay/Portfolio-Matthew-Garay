// Formulario de contacto en tres pasos: nombre y correo, en qué ayudar, y el mensaje.
// No envía nada desde el sitio ni usa servicios de terceros: al enviar se abre la app de correo
// del visitante con el mensaje ya escrito (mailto:), así que no hay correos de activación ni claves.
// El mensaje se limita a 800 caracteres porque algunas apps de correo cortan los enlaces mailto: largos.

APPS.contacto = body => {
  const form = body.querySelector('form.form-contacto');
  if (!form) return;

  const TOTAL_PASOS = 3;
  const MAX_MENSAJE = 800;
  const campo = nombre => form.elements.namedItem(nombre);
  const pasos = [...form.querySelectorAll('.cc-paso')];
  const barra = form.querySelector('.cc-barra span');
  const etiquetaPaso = form.querySelector('.cc-paso-n');
  const btnAtras = form.querySelector('[data-atras]');
  const btnSig = form.querySelector('.cc-nav .primario');
  const nav = form.querySelector('.cc-nav');
  const estado = form.querySelector('.form-estado');
  const resumen = form.querySelector('.resumen');
  const contador = form.querySelector('.contador');
  let actual = 0;

  body.querySelector('[data-vcard]').onclick = () => descargarVcard();
  campo('message').maxLength = MAX_MENSAJE;

  const limpiarAviso = () => estado.replaceChildren();

  function avisar(texto) {
    const p = Object.assign(document.createElement('p'), { className: 'form-error', textContent: texto });
    p.setAttribute('role', 'alert');
    estado.replaceChildren(p);
  }

  // Valida los campos de un paso. Marca el primero que falle y lo enfoca.
  function validarPaso(i) {
    const entradas = [...pasos[i].querySelectorAll('input:not([type="radio"]), textarea')];
    pasos[i].querySelectorAll('.campo').forEach(c => c.classList.remove('error'));
    const malo = entradas.find(c => !c.checkValidity() || (c.required && !c.value.trim()));
    if (!malo) { limpiarAviso(); return true; }
    malo.closest('.campo').classList.add('error');
    avisar(malo.type === 'email' && malo.value ? tr('form.correo-invalido') : tr('form.aviso-paso'));
    malo.focus({ preventScroll: true });
    return false;
  }

  function actualizarResumen() {
    resumen.querySelector('[data-r="de"]').textContent = `${campo('name').value.trim()} <${campo('email').value.trim()}>`;
    resumen.querySelector('[data-r="tema"]').textContent = campo('tipo').value;
  }

  function mostrar(i) {
    actual = i;
    limpiarAviso();
    pasos.forEach((p, k) => { p.hidden = k !== i; });
    barra.style.width = `${((i + 1) / TOTAL_PASOS) * 100}%`;
    etiquetaPaso.textContent = tr('form.paso', { n: i + 1, t: TOTAL_PASOS });
    btnAtras.hidden = i === 0;
    btnSig.textContent = tr(i === TOTAL_PASOS - 1 ? 'form.enviar-correo' : 'form.siguiente');
    if (i === TOTAL_PASOS - 1) actualizarResumen();
    pasos[i].querySelector('input:not([type="radio"]), textarea, input[type="radio"]:checked')?.focus({ preventScroll: true });
  }

  function siguiente() {
    if (validarPaso(actual)) mostrar(actual + 1);
  }

  function actualizarContador() {
    contador.textContent = `${campo('message').value.length} / ${MAX_MENSAJE}`;
  }

  function enviar() {
    const cuerpo = [
      `${tr('form.nombre')}: ${campo('name').value.trim()}`,
      `${tr('form.correo-remitente')}: ${campo('email').value.trim()}`,
      `${tr('form.tipo')}: ${campo('tipo').value}`,
      '',
      campo('message').value.trim(),
    ].join('\n');
    const asunto = tr('form.asunto');
    location.href = `mailto:${correoDeContacto()}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
    mostrarListo();
  }

  function mostrarListo() {
    pasos.forEach(p => { p.hidden = true; });
    nav.hidden = true;
    form.querySelector('.cc-barra').hidden = true;
    etiquetaPaso.hidden = true;
    const check = Object.assign(document.createElement('span'), { className: 'check', 'aria-hidden': 'true' });
    const texto = Object.assign(document.createElement('p'), { textContent: tr('form.listo') });
    const otro = Object.assign(document.createElement('button'), { type: 'button', className: 'btn', textContent: tr('form.otro') });
    otro.onclick = reiniciar;
    estado.replaceChildren(Object.assign(document.createElement('div'), { className: 'listo' }));
    estado.firstChild.append(check, texto, otro);
    otro.focus({ preventScroll: true });
  }

  function reiniciar() {
    form.reset();
    actualizarContador();
    nav.hidden = false;
    form.querySelector('.cc-barra').hidden = false;
    etiquetaPaso.hidden = false;
    form.querySelectorAll('.campo.error').forEach(c => c.classList.remove('error'));
    mostrar(0);
  }

  // Enter en un campo, o el botón principal, pasan al siguiente paso o envían en el último.
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (actual < TOTAL_PASOS - 1) return siguiente();
    for (let i = 0; i < TOTAL_PASOS; i++) {
      if (!validarPaso(i)) return mostrar(i);
    }
    enviar();
  });

  btnAtras.addEventListener('click', () => mostrar(actual - 1));

  // Al elegir un tipo de consulta se pasa solo al siguiente paso.
  form.querySelectorAll('input[name="tipo"]').forEach(r => {
    r.addEventListener('change', () => {
      if (actual === 1) setTimeout(siguiente, 220);
    });
  });

  campo('message').addEventListener('input', actualizarContador);
  actualizarContador();
  mostrar(0);

  return { enfocar: () => campo('name').focus() };
};

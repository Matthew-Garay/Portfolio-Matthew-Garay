// Formulario de contacto: asistente de tres pasos (qué necesitas, cómo responderte y el mensaje).
// Envío:
//  - Con WEB3FORMS_KEY (clave pública gratuita de web3forms.com, asociada a tu correo), el mensaje llega
//    directamente a tu correo. Quien escribe no tiene que verificar nada.
//  - Sin clave (valor vacío), se abre la app de correo del visitante con el mensaje listo (mailto:).
// En ambos casos hay respaldo: copiar el correo y escribir por correo. El mensaje se limita a 800 caracteres.
// El campo _honey es una trampa para robots: va fuera de la vista; si alguien lo llena, no se envía nada.
const WEB3FORMS_KEY = '';
const WEB3FORMS_URL = 'https://api.web3forms.com/submit';
const MAX_MENSAJE = 800;

APPS.formulario = body => {
  const form = body.querySelector('form.form-contacto');
  if (!form) return;
  const campo = nombre => form.elements.namedItem(nombre);
  const pasos = [...form.querySelectorAll('.cc-paso')];
  const barra = form.querySelector('.cc-barra span');
  const etiqueta = form.querySelector('.cc-paso-n');
  const btnAtras = form.querySelector('[data-atras]');
  const btnSig = form.querySelector('.cc-nav .primario');
  const nav = form.querySelector('.cc-nav');
  const estado = form.querySelector('.form-estado');
  const resumen = form.querySelector('.resumen');
  const contador = form.querySelector('.contador');
  const TOTAL = pasos.length;
  // Textos de cada opción de "qué necesitas" y su plantilla de mensaje.
  const TITULO = { oferta: 'form.opt.oferta', freelance: 'form.opt.freelance', soporte: 'form.tipo.soporte', otro: 'form.opt.otro' };
  const PLANTILLA = { oferta: 'form.plantilla.oferta', freelance: 'form.plantilla.freelance', soporte: 'form.plantilla.soporte', otro: 'form.plantilla.otro' };
  let actual = 0, enviando = false;

  campo('message').maxLength = MAX_MENSAJE;

  const temaActual = () => form.querySelector('input[name="tema"]:checked')?.value || '';
  const viaActual = () => form.querySelector('input[name="via"]:checked')?.value || 'correo';
  const etiquetaTema = () => (temaActual() ? tr(TITULO[temaActual()]) : '');
  const etiquetaVia = () => tr('form.via.' + viaActual());
  const limpiarAviso = () => estado.replaceChildren();
  const boton = (clave, onclick, clase = 'btn') => Object.assign(document.createElement('button'), { type: 'button', className: clase, textContent: tr(clave), onclick });

  function avisar(texto) {
    const p = Object.assign(document.createElement('p'), { className: 'form-error', textContent: texto });
    p.setAttribute('role', 'alert');
    estado.replaceChildren(p);
  }

  // El campo de contacto cambia según la vía: correo, o texto para LinkedIn y WhatsApp.
  function ajustarCampoContacto() {
    const c = campo('contacto'), v = viaActual();
    c.type = v === 'correo' ? 'email' : 'text';
    c.autocomplete = v === 'correo' ? 'email' : 'off';
    c.placeholder = tr(v === 'correo' ? 'form.ph.correo' : v === 'linkedin' ? 'form.ph.linkedin' : 'form.ph.whatsapp');
    c.setAttribute('aria-label', tr(v === 'correo' ? 'form.correo-remitente' : 'form.via.' + v));
  }

  // Valida los campos de un paso. Marca el primero que falle, lo enfoca y devuelve false.
  function validarPaso(i) {
    pasos[i].querySelectorAll('.campo').forEach(c => c.classList.remove('error'));
    if (i === 0 && !temaActual()) { avisar(tr('form.aviso-paso')); return false; }
    const entradas = [...pasos[i].querySelectorAll('input:not([type="radio"]):not(.hp), textarea')];
    const malo = entradas.find(c => {
      const v = c.value.trim();
      if (c.required && !v) return true;
      if (c.name !== 'contacto') return !c.checkValidity();
      if (viaActual() === 'correo') return !c.checkValidity();
      if (viaActual() === 'whatsapp') return v.replace(/\D/g, '').length < 8;
      return v.length < 3;
    });
    if (!malo) { limpiarAviso(); return true; }
    malo.closest('.campo')?.classList.add('error');
    if (malo.name === 'contacto' && viaActual() === 'correo' && malo.value) avisar(tr('form.correo-invalido'));
    else if (malo.name === 'contacto' && viaActual() === 'whatsapp') avisar(tr('form.aviso-telefono'));
    else avisar(tr('form.aviso-paso'));
    malo.focus({ preventScroll: true });
    return false;
  }

  function actualizarResumen() {
    resumen.querySelector('[data-r="de"]').textContent = campo('name').value.trim();
    resumen.querySelector('[data-r="tema"]').textContent = etiquetaTema();
    resumen.querySelector('[data-r="via"]').textContent = etiquetaVia() + ' · ' + campo('contacto').value.trim();
  }

  // Al llegar al último paso se sugiere una plantilla según la opción elegida (solo si el mensaje está vacío o sin editar).
  function prellenar() {
    const m = campo('message');
    const plantillas = Object.values(PLANTILLA).map(k => tr(k));
    if (temaActual() && (!m.value.trim() || plantillas.includes(m.value))) {
      m.value = tr(PLANTILLA[temaActual()]);
      actualizarContador();
    }
  }

  function mostrar(i) {
    actual = i;
    limpiarAviso();
    pasos.forEach((p, k) => { p.hidden = k !== i; });
    barra.style.width = `${((i + 1) / TOTAL) * 100}%`;
    etiqueta.textContent = tr('form.paso', { n: i + 1, t: TOTAL });
    btnAtras.hidden = i === 0;
    btnSig.textContent = tr(i === TOTAL - 1 ? 'form.enviar-correo' : 'form.siguiente');
    if (i === 1) ajustarCampoContacto();
    if (i === TOTAL - 1) { prellenar(); actualizarResumen(); }
    pasos[i].querySelector('input:not([type="radio"]):not(.hp), textarea, input[type="radio"]:checked')?.focus({ preventScroll: true });
  }

  const siguiente = () => { if (validarPaso(actual)) mostrar(actual + 1); };

  const actualizarContador = () => { contador.textContent = `${campo('message').value.length} / ${MAX_MENSAJE}`; };

  function cuerpoMensaje() {
    return [
      `${tr('form.nombre')}: ${campo('name').value.trim()}`,
      `${tr('form.r.responder')}: ${etiquetaVia()} · ${campo('contacto').value.trim()}`,
      `${tr('form.tipo')}: ${etiquetaTema()}`,
      '',
      campo('message').value.trim(),
    ].join('\n');
  }

  const enlaceCorreo = () => `mailto:${correoDeContacto()}?subject=${encodeURIComponent(tr('form.asunto'))}&body=${encodeURIComponent(cuerpoMensaje())}`;

  async function copiarCorreo(btn) {
    const correo = correoDeContacto();
    try { await navigator.clipboard.writeText(correo); btn.textContent = tr('form.copiado'); }
    catch { btn.textContent = correo; }
  }

  function mostrarListo(clave) {
    pasos.forEach(p => { p.hidden = true; });
    nav.hidden = true;
    form.querySelector('.cc-barra').hidden = true;
    etiqueta.hidden = true;
    const check = Object.assign(document.createElement('span'), { className: 'check', 'aria-hidden': 'true' });
    const texto = Object.assign(document.createElement('p'), { textContent: tr(clave) });
    const acciones = Object.assign(document.createElement('div'), { className: 'acciones' });
    acciones.append(boton('form.copiar', ev => copiarCorreo(ev.currentTarget)), boton('form.otro', reiniciar));
    const wrap = Object.assign(document.createElement('div'), { className: 'listo' });
    wrap.append(check, texto, acciones);
    estado.replaceChildren(wrap);
    acciones.lastChild.focus({ preventScroll: true });
  }

  function mostrarError() {
    const p = Object.assign(document.createElement('p'), { className: 'form-error', textContent: tr('form.error-envio') });
    p.setAttribute('role', 'alert');
    const acciones = Object.assign(document.createElement('div'), { className: 'acciones' });
    acciones.append(
      boton('form.reintentar', () => form.requestSubmit()),
      boton('form.respaldo', () => { location.href = enlaceCorreo(); }),
      boton('form.copiar', ev => copiarCorreo(ev.currentTarget)));
    estado.replaceChildren(p, acciones);
  }

  // Envío directo con Web3Forms (solo si hay clave). Lanza un error si no se pudo entregar.
  async function enviarWeb3() {
    const datos = { access_key: WEB3FORMS_KEY, subject: tr('form.asunto'), from_name: campo('name').value.trim(), topic: etiquetaTema(), message: cuerpoMensaje() };
    if (viaActual() === 'correo') datos.email = campo('contacto').value.trim();
    const ctl = new AbortController();
    const corte = setTimeout(() => ctl.abort(), 20000);
    try {
      const r = await fetch(WEB3FORMS_URL, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(datos), signal: ctl.signal });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || j.success !== true) throw new Error('rechazado');
    } finally {
      clearTimeout(corte);
    }
  }

  async function enviar() {
    if (!WEB3FORMS_KEY) { location.href = enlaceCorreo(); return mostrarListo('form.listo'); }
    enviando = true;
    btnSig.disabled = true;
    btnSig.textContent = tr('form.enviando');
    form.setAttribute('aria-busy', 'true');
    try { await enviarWeb3(); mostrarListo('form.ok'); }
    catch { mostrarError(); }
    finally {
      enviando = false;
      btnSig.disabled = false;
      btnSig.textContent = tr('form.enviar-correo');
      form.removeAttribute('aria-busy');
    }
  }

  function reiniciar() {
    form.reset();
    actualizarContador();
    nav.hidden = false;
    form.querySelector('.cc-barra').hidden = false;
    etiqueta.hidden = false;
    form.querySelectorAll('.campo.error').forEach(c => c.classList.remove('error'));
    mostrar(0);
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (enviando) return;
    if (actual < TOTAL - 1) return siguiente();
    for (let i = 0; i < TOTAL; i++) if (!validarPaso(i)) return mostrar(i);
    if (campo('_honey').value) return mostrarListo('form.ok'); // robot: se finge el éxito y no se envía nada
    enviar();
  });

  btnAtras.addEventListener('click', () => mostrar(actual - 1));
  // Al elegir una opción en el primer paso se pasa solo al siguiente.
  form.querySelectorAll('input[name="tema"]').forEach(r => {
    r.addEventListener('change', () => setTimeout(() => { if (actual === 0) siguiente(); }, 220));
  });
  form.querySelectorAll('input[name="via"]').forEach(r => r.addEventListener('change', ajustarCampoContacto));
  campo('message').addEventListener('input', actualizarContador);
  actualizarContador();
  mostrar(0);

  return {
    enfocar: () => { mostrar(0); form.querySelector('.opcion input')?.focus(); },
    idioma: () => { if (actual === TOTAL - 1) mostrar(actual); else mostrar(actual); },
  };
};

// Ventana de contacto: datos, tarjeta (.vcf) y un botón que abre el formulario como otro programa.
APPS.contacto = body => {
  body.querySelector('[data-vcard]')?.addEventListener('click', () => descargarVcard());
  body.querySelector('[data-abrir-form]')?.addEventListener('click', () => openWin(T('formulario')).api?.enfocar());
};

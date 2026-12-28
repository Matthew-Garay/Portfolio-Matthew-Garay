// Formulario de contacto. El mensaje se envía a mi correo con FormSubmit (servicio gratuito, sin servidor propio ni clave).
// La primera vez, FormSubmit manda un correo de activación a 1911.garay.perez@gmail.com: hay que confirmarlo una sola vez.
// Si el envío falla, la ventana ofrece reintentar y abrir el correo con el mensaje ya escrito (mailto:).
// El campo _honey es una trampa para robots: va fuera de la vista; si alguien lo llena, el mensaje no se envía.

APPS.contacto = body => {
  const form = body.querySelector('form.form-contacto');
  if (!form) return;
  const estado = form.querySelector('.form-estado');
  const boton = form.querySelector('button[type="submit"]');
  const tiempoMax = 20000;

  body.querySelector('[data-vcard]').onclick = () => descargarVcard();

  // form.name sería el atributo del formulario: los campos se leen con form.elements.
  const campo = nombre => form.elements.namedItem(nombre);
  const limpiarEstado = () => estado.replaceChildren();

  function mensajeOk() {
    form.reset();
    estado.replaceChildren(Object.assign(document.createElement('p'), { className: 'form-ok', textContent: tr('form.ok') }));
  }

  function avisar(texto, extra = []) {
    const p = Object.assign(document.createElement('p'), { className: 'form-error', textContent: texto });
    p.setAttribute('role', 'alert');
    estado.replaceChildren(p, ...extra);
  }

  function mensajeError() {
    const correo = correoDeContacto();
    const asunto = tr('form.asunto');
    const cuerpo = [
      tr('form.nombre') + ': ' + campo('name').value,
      tr('form.correo-remitente') + ': ' + campo('email').value,
      tr('form.tipo') + ': ' + campo('tipo').value,
      '',
      campo('message').value,
    ].join('\n');
    const reintentar = Object.assign(document.createElement('button'), { type: 'button', className: 'btn', textContent: tr('form.reintentar') });
    reintentar.onclick = () => form.requestSubmit();
    const respaldo = Object.assign(document.createElement('a'), {
      className: 'btn',
      textContent: tr('form.respaldo'),
      href: `mailto:${correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`,
    });
    const acciones = Object.assign(document.createElement('p'), { className: 'acciones' });
    acciones.append(reintentar, document.createTextNode(' '), respaldo);
    avisar(tr('form.error'), [acciones]);
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();
    limpiarEstado();
    if (campo('_honey').value) return mensajeOk(); // robot: se finge el éxito y no se envía nada
    if (!form.checkValidity()) {
      const primero = [...form.querySelectorAll('input, textarea')].find(c => c.name !== '_honey' && !c.checkValidity());
      avisar(primero?.type === 'email' ? tr('form.correo-invalido') : tr('form.requerido'));
      primero?.focus();
      return;
    }

    form.elements.namedItem('_subject').value = tr('form.asunto');
    boton.disabled = true;
    boton.textContent = tr('form.enviando');
    form.setAttribute('aria-busy', 'true');
    const ctl = new AbortController();
    const corte = setTimeout(() => ctl.abort(), tiempoMax);
    try {
      const r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' }, signal: ctl.signal });
      const datos = await r.json().catch(() => ({}));
      if (!r.ok || !(datos.success === true || datos.success === 'true')) throw new Error('envío rechazado');
      mensajeOk();
    } catch {
      mensajeError();
    } finally {
      clearTimeout(corte);
      boton.disabled = false;
      boton.textContent = tr('form.enviar');
      form.removeAttribute('aria-busy');
    }
  });

  return { enfocar: () => form.elements.namedItem('name').focus() };
};

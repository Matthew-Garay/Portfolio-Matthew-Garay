// Nombre que se muestra de las carpetas del sistema (el nombre interno sigue en español para las rutas de la terminal).
const ETIQUETA_FS = { Documentos: 'exp.documentos', Proyectos: 'exp.proyectos', Programas: 'exp.programas', Papelera: 'exp.papelera' };
const etiquetaFs = n => (ETIQUETA_FS[n] ? tr(ETIQUETA_FS[n]) : n);
// Explorador de archivos: navega el sistema virtual y gestiona los archivos de Documentos y la papelera.
// Las operaciones (crear, renombrar, papelera, restaurar) están en gestion.js; aquí solo se dibuja y se pregunta.
APPS.explorador = body => {
  body.innerHTML = `<div class="exp">
      <div class="exp-barra">
        <button class="btn" data-act="atras" data-i18n-attr="aria-label:exp.atras;title:exp.atras" aria-label="Atrás">‹</button>
        <button class="btn" data-act="arriba" data-i18n-attr="aria-label:exp.arriba;title:exp.arriba" aria-label="Subir a la carpeta de arriba">↑</button>
        <div class="ruta" aria-live="polite"></div>
      </div>
      <div class="exp-herr" role="toolbar" data-i18n-attr="aria-label:exp.herramientas" aria-label="Acciones de archivos">
        <button class="btn" data-herr="nuevo-archivo" data-i18n="exp.nuevo-archivo">Nuevo archivo</button>
        <button class="btn" data-herr="nueva-carpeta" data-i18n="exp.nueva-carpeta">Nueva carpeta</button>
        <button class="btn" data-herr="renombrar" data-i18n="exp.renombrar">Renombrar</button>
        <button class="btn" data-herr="eliminar" data-i18n="exp.eliminar">Mover a la papelera</button>
        <button class="btn" data-herr="restaurar" data-i18n="exp.restaurar">Restaurar</button>
        <button class="btn" data-herr="eliminar-def" data-i18n="exp.eliminar-def">Eliminar para siempre</button>
        <button class="btn" data-herr="vaciar" data-i18n="exp.vaciar">Vaciar papelera</button>
      </div>
      <form class="exp-nombre" hidden>
        <label><span class="exp-nombre-etq"></span> <input autocomplete="off" spellcheck="false" maxlength="80"></label>
        <button class="btn primario" type="submit" data-i18n="exp.aceptar">Aceptar</button>
        <button class="btn" type="button" data-cancelar data-i18n="exp.cancelar">Cancelar</button>
      </form>
      <nav class="exp-acc" data-i18n-attr="aria-label:exp.acceso">
        <span class="muted" data-i18n="exp.acceso">Accesos rápidos</span>
        <button class="btn" data-rapido="cv.pdf">cv.pdf</button>
        <button class="btn" data-rapido="Documentos" data-i18n="exp.documentos">Documentos</button>
        <button class="btn" data-rapido="Proyectos" data-i18n="exp.proyectos">Proyectos</button>
        <button class="btn" data-rapido="contacto.vcf">contacto.vcf</button>
      </nav>
      <div class="exp-cuerpo">
        <div class="exp-grid" role="listbox" data-i18n-attr="aria-label:exp.contenido" aria-label="Contenido de la carpeta"></div>
        <aside class="exp-info" aria-live="polite"></aside>
      </div>
      <div class="exp-estado"><span class="exp-cuenta"></span> <span class="exp-aviso" role="status"></span></div>
    </div>`;
  const grid = body.querySelector('.exp-grid'), info = body.querySelector('.exp-info');
  const rutaEl = body.querySelector('.ruta'), cuenta = body.querySelector('.exp-cuenta'), aviso = body.querySelector('.exp-aviso');
  const formEl = body.querySelector('.exp-nombre'), inputEl = formEl.querySelector('input'), etiqEl = formEl.querySelector('.exp-nombre-etq');
  const herr = nombre => body.querySelector(`[data-herr="${nombre}"]`);
  let ruta = [], historial = [], sel = null, accionForm = null;

  const aTexto = r => '~' + r.map(n => '/' + n).join('');
  const avisar = texto => { aviso.textContent = texto || ''; };

  // Activa o desactiva cada herramienta según la carpeta actual y lo seleccionado.
  function actualizarHerr() {
    const nodo = nodoSeguro(ruta);
    const enDoc = escribible(ruta), enPapelera = ruta.length === 1 && ruta[0] === 'Papelera';
    const e = sel !== null && nodo?.hijos[sel];
    const editable = enDoc && !!e && !e.fijo;
    herr('nuevo-archivo').disabled = !enDoc;
    herr('nueva-carpeta').disabled = !enDoc;
    herr('renombrar').disabled = !editable;
    herr('eliminar').disabled = !editable;
    herr('restaurar').disabled = !(enPapelera && e);
    herr('eliminar-def').disabled = !(enPapelera && e);
    herr('vaciar').disabled = !(enPapelera && Object.keys(FS.Papelera.hijos).length);
  }

  function pintar() {
    let nodo = nodoSeguro(ruta);
    if (!nodo) { ruta = []; nodo = nodoEn(ruta); sel = null; } // la carpeta ya no existe
    if (sel !== null && !nodo.hijos[sel]) sel = null;
    rutaEl.textContent = aTexto(ruta);
    grid.replaceChildren();
    info.replaceChildren();
    const nombres = Object.keys(nodo.hijos);
    cuenta.textContent = nombres.length + ' ' + tr(nombres.length === 1 ? 'exp.elemento' : 'exp.elementos');
    if (!nombres.length) {
      const vacia = ruta.length === 1 && ruta[0] === 'Papelera' ? tr('exp.vacia-papelera') : tr('exp.vacia');
      grid.append(Object.assign(document.createElement('p'), { className: 'muted', textContent: vacia }));
    }
    for (const nombre of nombres) {
      const e = nodo.hijos[nombre];
      const b = document.createElement('button');
      b.className = 'exp-item' + (nombre === sel ? ' sel' : '');
      b.setAttribute('role', 'option');
      b.setAttribute('aria-selected', String(nombre === sel));
      b.innerHTML = ICONO(e.hijos ? 'folder' : e.icon) + '<span></span>';
      b.querySelector('span').textContent = etiquetaFs(nombre);
      b.addEventListener('click', () => seleccionar(nombre));
      b.addEventListener('dblclick', () => abrir(nombre, e));
      b.addEventListener('keydown', ev => { if (ev.key === 'Enter') abrir(nombre, e); });
      grid.append(b);
    }
    actualizarHerr();
    if (sel !== null) mostrarInfo(sel, nodo.hijos[sel]);
  }

  function seleccionar(nombre) {
    sel = nombre;
    grid.querySelectorAll('.exp-item').forEach(i => {
      const on = i.querySelector('span').textContent === nombre;
      i.classList.toggle('sel', on);
      i.setAttribute('aria-selected', String(on));
    });
    mostrarInfo(nombre, nodoEn(ruta).hijos[nombre]);
    actualizarHerr();
  }

  function mostrarInfo(nombre, e) {
    const filas = [[tr('exp.tipo'), tipoDe(e)]];
    if (e.hijos) filas.push([tr('exp.contiene'), Object.keys(e.hijos).length + ' ' + tr('exp.elementos')]);
    if (e.proyecto) filas.push([tr('exp.abre'), tr('exp.abre.ficha')]);
    if (e.usuario && !e.hijos) filas.push([tr('exp.abre'), tr('exp.abre.editor')]);
    else if (e.texto) filas.push([tr('exp.abre'), tr('exp.abre.cat')]);
    if (e.accion === 'vcard') filas.push([tr('atajos.accion'), tr('exp.accion.vcard')]);
    if (e.tpl) filas.push([tr('exp.abre'), tr('exp.abre.ventana')]);
    if (e.fijo) filas.push([tr('exp.sistema'), tr('exp.sistema.si')]);
    const h3 = document.createElement('h3');
    h3.textContent = etiquetaFs(nombre);
    const dl = document.createElement('dl');
    dl.className = 'ficha';
    for (const [k, v] of filas) {
      const dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = k; dd.textContent = v;
      dl.append(dt, dd);
    }
    info.replaceChildren(h3, dl, vistaPrevia(nombre, e), Object.assign(document.createElement('p'), { className: 'muted', textContent: tr('exp.doble') }));
  }

  // Vista previa de los documentos de texto (primeros 600 caracteres). Los PDF muestran un aviso, no se incrustan aquí.
  function vistaPrevia(nombre, e) {
    if (/\.pdf$/i.test(nombre)) return Object.assign(document.createElement('p'), { className: 'muted', textContent: tr('exp.vista-pdf') });
    if (e.hijos) return null;
    // Los documentos de texto dan su contenido con texto(); sobre-mi.md lo toma de su plantilla.
    const t = e.texto ? String(e.texto() || '')
      : (e.tpl && /\.md$/i.test(nombre) ? plantilla(e.tpl).textContent.split('\n').map(l => l.trim()).filter(Boolean).join('\n') : '');
    if (!t) return null;
    const bloque = document.createElement('div');
    bloque.append(
      Object.assign(document.createElement('p'), { className: 'muted', textContent: tr('exp.vista') }),
      Object.assign(document.createElement('pre'), { className: 'vista-previa', textContent: t.length > 600 ? t.slice(0, 600) + '…' : t }));
    return bloque;
  }

  function irA(nueva) {
    historial.push([...ruta]);
    ruta = nueva;
    sel = null;
    avisar('');
    pintar();
  }

  function abrir(nombre, e) {
    if (e.hijos) return irA([...ruta, nombre]);
    if (e.tpl) return openWin(T(e.tpl));
    if (e.accion === 'vcard') return descargarVcard();
    if (e.proyecto) return abrirProyecto(e.proyecto);
    if (e.usuario) return abrirEditor(nombre, e);
    if (e.texto) return openWin(T('terminal')).api?.run('cat ' + nombre);
  }
  // Un archivo de texto del usuario se abre en el editor; la ventana del editor se reutiliza.
  function abrirEditor(nombre, e) {
    openWin(T('editor')).api?.abrir(nombre, e, [...ruta]);
  }

  // Campo para escribir un nombre (crear o renombrar). Sustituye a un cuadro de diálogo.
  function pedirNombre(valor, alAceptar) {
    etiqEl.textContent = tr('exp.nombre-de');
    inputEl.value = valor;
    accionForm = alAceptar;
    formEl.hidden = false;
    inputEl.focus();
    inputEl.select();
  }
  function cerrarForm() {
    accionForm = null;
    formEl.hidden = true;
  }
  formEl.addEventListener('submit', e => {
    e.preventDefault();
    const f = accionForm;
    cerrarForm();
    if (f) f(inputEl.value);
  });
  formEl.querySelector('[data-cancelar]').onclick = () => { cerrarForm(); grid.focus(); };

  // Acciones de la barra y del menú contextual.
  function ejecutar(acc) {
    if (herr(acc)?.disabled) return;
    if (acc === 'nuevo-archivo') {
      return pedirNombre(tr('exp.nombre-archivo-def'), n => {
        const err = crearTexto(ruta, n);
        if (err) return avisar(tr(err));
        sel = n.trim();
        pintar();
        abrirEditor(sel, nodoEn(ruta).hijos[sel]);
      });
    }
    if (acc === 'nueva-carpeta') {
      return pedirNombre(tr('exp.nombre-carpeta-def'), n => {
        const err = crearCarpeta(ruta, n);
        if (err) return avisar(tr(err));
        sel = n.trim();
        avisar('');
        pintar();
      });
    }
    if (acc === 'renombrar') {
      const viejo = sel;
      return pedirNombre(viejo, n => {
        const err = renombrar(ruta, viejo, n);
        if (err) return avisar(tr(err));
        sel = n.trim();
        avisar('');
        pintar();
      });
    }
    if (acc === 'eliminar') {
      const nombre = sel;
      const err = enPapelera(ruta, nombre);
      if (err) return avisar(tr(err));
      sel = null;
      avisar(tr('exp.enviado-papelera', { n: nombre }));
      return pintar();
    }
    if (acc === 'restaurar') {
      const nombre = sel;
      const r = restaurar(nombre);
      if (r.error) return avisar(tr(r.error));
      sel = null;
      avisar(tr('exp.restaurado', { n: nombre, c: aTexto(r.destino) }));
      return pintar();
    }
    if (acc === 'eliminar-def') {
      const nombre = sel;
      if (!confirm(tr('exp.confirmar-def', { n: nombre }))) return;
      eliminarDefinitivo(nombre);
      sel = null;
      avisar(tr('exp.eliminado', { n: nombre }));
      return pintar();
    }
    if (acc === 'vaciar') {
      if (!confirm(tr('exp.confirmar-vaciar'))) return;
      vaciarPapelera();
      sel = null;
      avisar(tr('exp.vaciada'));
      return pintar();
    }
  }

  body.querySelector('.exp-herr').addEventListener('click', e => {
    const b = e.target.closest('[data-herr]');
    if (b) ejecutar(b.dataset.herr);
  });
  // Supr manda a la papelera (o elimina en la papelera) y F2 renombra, como en un escritorio real.
  body.addEventListener('keydown', e => {
    if (e.target.closest('.exp-nombre')) return;
    if (e.key === 'Delete') { e.preventDefault(); ejecutar(ruta.length === 1 && ruta[0] === 'Papelera' ? 'eliminar-def' : 'eliminar'); }
    else if (e.key === 'F2') { e.preventDefault(); ejecutar('renombrar'); }
  });
  // Clic derecho: el mismo menú de la barra, solo con las acciones que valen aquí.
  grid.addEventListener('contextmenu', e => {
    e.preventDefault();
    const opciones = [...body.querySelectorAll('[data-herr]:not([disabled])')].map(b => [b.textContent, () => ejecutar(b.dataset.herr)]);
    if (!opciones.length) return;
    abrirPanel(menu(tr('exp.menu'), opciones), { x: e.clientX, y: e.clientY }, null);
  });

  body.querySelector('[data-act="atras"]').onclick = () => {
    if (historial.length) { ruta = historial.pop(); sel = null; avisar(''); pintar(); }
  };
  body.querySelector('[data-act="arriba"]').onclick = () => {
    if (ruta.length) irA(ruta.slice(0, -1));
  };
  // Accesos rápidos: cv.pdf, las carpetas de Documentos y Proyectos, y la tarjeta de contacto.
  body.querySelector('.exp-acc').onclick = e => {
    const b = e.target.closest('[data-rapido]');
    if (!b) return;
    const nombre = b.dataset.rapido;
    if (FS[nombre]?.hijos) return irA([nombre]);
    abrir(nombre, FS[nombre]);
  };
  pintar();
  // Al cambiar de idioma se vuelve a dibujar la carpeta (las etiquetas fijas ya las traduce traducir()).
  return { idioma: () => { pintar(); info.replaceChildren(); } };
};

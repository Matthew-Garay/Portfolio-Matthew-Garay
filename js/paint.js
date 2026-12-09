// Paint: lápiz, borrador, grosor, 16 colores, limpiar y guardar como PNG.
APPS.paint = body => {
  const COLORES = ['#000000', '#808080', '#800000', '#808000', '#008000', '#008080', '#000080', '#800080',
                   '#ffffff', '#c0c0c0', '#ff0000', '#ffff00', '#00ff00', '#00ffff', '#0000ff', '#ff00ff'];
  body.innerHTML = `<div class="paint">
    <div class="paint-tools">
      <button class="btn raised on" data-tool="lapiz">✏️ Lápiz</button>
      <button class="btn raised" data-tool="borrador">🧽 Borrador</button>
      <label>Grosor <select><option>2</option><option selected>4</option><option>8</option><option>16</option></select></label>
      <button class="btn raised" data-act="limpiar">Limpiar</button>
      <button class="btn raised" data-act="guardar">Guardar PNG</button>
    </div>
    <canvas width="560" height="340" class="sunken" aria-label="Lienzo de dibujo"></canvas>
    <div class="palette" role="group" aria-label="Colores"></div>
  </div>`;
  const canvas = body.querySelector('canvas'), ctx = canvas.getContext('2d');
  const grosor = body.querySelector('select'), palette = body.querySelector('.palette');
  let color = COLORES[0], tool = 'lapiz';

  const limpiar = () => { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height); };
  limpiar();

  for (const c of COLORES) {
    const b = document.createElement('button');
    b.className = 'swatch';
    b.style.background = c;
    b.setAttribute('aria-label', 'Color ' + c);
    b.onclick = () => {
      color = c;
      palette.querySelectorAll('.swatch').forEach(s => s.classList.toggle('on', s === b));
    };
    palette.append(b);
  }
  palette.firstChild.classList.add('on');

  body.querySelector('.paint-tools').onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.tool) {
      tool = b.dataset.tool;
      body.querySelectorAll('[data-tool]').forEach(t => t.classList.toggle('on', t === b));
    }
    if (b.dataset.act === 'limpiar') limpiar();
    if (b.dataset.act === 'guardar') {
      const a = document.createElement('a');
      a.href = canvas.toDataURL('image/png');
      a.download = 'dibujo.png';
      a.click();
    }
  };

  // El lienzo se escala con CSS: hay que pasar las coordenadas del puntero a píxeles del canvas.
  const punto = e => {
    const r = canvas.getBoundingClientRect();
    return [(e.clientX - r.left) * canvas.width / r.width, (e.clientY - r.top) * canvas.height / r.height];
  };
  canvas.addEventListener('pointerdown', e => {
    canvas.setPointerCapture(e.pointerId);
    let [x, y] = punto(e);
    ctx.strokeStyle = tool === 'borrador' ? '#fff' : color;
    ctx.lineWidth = +grosor.value * (tool === 'borrador' ? 3 : 1);
    ctx.lineCap = ctx.lineJoin = 'round';
    const trazo = ev => {
      const [nx, ny] = punto(ev);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(nx, ny); ctx.stroke();
      [x, y] = [nx, ny];
    };
    trazo(e);
    canvas.addEventListener('pointermove', trazo);
    canvas.addEventListener('pointerup', () => canvas.removeEventListener('pointermove', trazo), { once: true });
  });
};

// Fondo de escritorio: un amanecer en pixel art con dithering ordenado (matriz Bayer 4×4).
// Se dibuja en un canvas a 1/4 de resolución y se escala con pixelado, así que se ve retro.
// Se regenera al cambiar el tamaño de la ventana. No usa imágenes.
const BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]].map(f => f.map(v => (v + .5) / 16));
const aRgb = hex => { const n = parseInt(hex.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const RAMPA = {
  cielo: ['#0A1A1F', '#0F2A30', '#17414A', '#21606A', '#2E7F7A', '#5E9E86', '#A8B77A', '#E7B45E', '#F08A4B', '#E0583F'].map(aRgb),
  sol: ['#FFF3C4', '#FFD77A', '#F7A24B', '#E0583F'].map(aRgb),
  monteLejos: ['#1D4B52', '#173E45'].map(aRgb),
  monteCerca: ['#0C1F25', '#071419'].map(aRgb),
  suelo: ['#2A1C2C', '#171520', '#0E1116'].map(aRgb),
};
const LINEA = aRgb('#F08A4B');
const ESTRELLA = aRgb('#FFF3C4');

// Elige un color de la rampa según v (0–1). El dithering decide, por píxel, si toma el siguiente tono.
function mezclar(rampa, v, x, y) {
  const f = Math.min(0.9999, Math.max(0, v)) * (rampa.length - 1);
  const i = Math.floor(f);
  return rampa[f - i > BAYER[y & 3][x & 3] && i + 1 < rampa.length ? i + 1 : i];
}

function pintarAmanecer(W, H) {
  const cv = document.getElementById('wallpaper');
  cv.width = W; cv.height = H;
  const g = cv.getContext('2d');
  const img = g.createImageData(W, H);
  const d = img.data;
  const hz = Math.round(H * 0.64);
  const R = H * 0.15;                      // radio del sol
  const lejos = x => hz - H * (0.075 + 0.045 * Math.sin(x * 0.05) + 0.02 * Math.sin(x * 0.17 + 2));
  const cerca = x => hz - H * (0.03 + 0.03 * Math.sin(x * 0.035 + 1) + 0.012 * Math.sin(x * 0.21));

  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      let c;
      if (y < hz) {
        c = mezclar(RAMPA.cielo, (y / hz) * 0.95, x, y);
        // Sol a medio hundir, con franjas horizontales en la parte baja (estilo retro).
        const dist = Math.hypot(x - W / 2, y - hz);
        if (dist < R && !(y > hz - R * 0.45 && y % 2 === 0)) c = mezclar(RAMPA.sol, 1 - dist / R * 0.85, x, y);
        else if (y < hz * 0.5 && ((x * 7919 + y * 104729) % 997) < 2) c = ESTRELLA;
        if (y >= lejos(x)) c = mezclar(RAMPA.monteLejos, (y - lejos(x)) / (H * 0.08), x, y);
        if (y >= cerca(x)) c = mezclar(RAMPA.monteCerca, (y - cerca(x)) / (H * 0.1), x, y);
      } else {
        const gy = y - hz;
        c = mezclar(RAMPA.suelo, gy / (H - hz), x, y);
        // Cuadrícula en perspectiva: líneas horizontales que se separan y verticales que convergen.
        const f = Math.pow(gy / (H - hz), 2) * 14;
        const vx = (x - W / 2) / (gy + 2) * 8;
        if (gy > 2 && (Math.abs(f - Math.round(f)) < 0.07 || Math.abs(vx - Math.round(vx)) < 0.05)) c = LINEA;
      }
      const k = (y * W + x) * 4;
      d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2]; d[k + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
}

let fondoTimer;
function regenerarFondo() {
  clearTimeout(fondoTimer);
  fondoTimer = setTimeout(() => {
    pintarAmanecer(Math.ceil(innerWidth / 4), Math.ceil(innerHeight / 4));
  }, 120);
}
regenerarFondo();
addEventListener('resize', regenerarFondo);

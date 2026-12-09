// Sonido de inicio sintetizado con Web Audio (no hace falta ningún archivo).
// Solo suena tras un clic del usuario, así respeta la política de autoplay del navegador.
const SONIDO_KEY = 'mos-sonido';
const muteBtn = document.getElementById('mute');
let sonidoOn = localStorage.getItem(SONIDO_KEY) !== 'off';

function pintarMute() {
  muteBtn.textContent = sonidoOn ? '🔊' : '🔇';
  muteBtn.setAttribute('aria-pressed', !sonidoOn);
}

function sonidoInicio() {
  if (!sonidoOn || !window.AudioContext) return;
  const ctx = new AudioContext();
  // Acorde arpegiado do-mi-sol-do.
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + i * 0.15;
    o.type = 'triangle';
    o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.15, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
    o.connect(g).connect(ctx.destination);
    o.start(t);
    o.stop(t + 0.9);
  });
  setTimeout(() => ctx.close(), 1800);
}

muteBtn.onclick = () => {
  sonidoOn = !sonidoOn;
  localStorage.setItem(SONIDO_KEY, sonidoOn ? 'on' : 'off');
  pintarMute();
};
pintarMute();

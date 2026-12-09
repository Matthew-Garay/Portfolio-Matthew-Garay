// Fondo de escritorio: se elige en Propiedades del sistema y se guarda en localStorage.
const FONDOS = ['teal', 'cielo', 'cuadricula', 'puntos'];
const FONDO_KEY = 'mos-fondo';

function setFondo(nombre) {
  if (!FONDOS.includes(nombre)) nombre = 'teal';
  document.body.dataset.fondo = nombre;
  localStorage.setItem(FONDO_KEY, nombre);
}

setFondo(localStorage.getItem(FONDO_KEY));
document.addEventListener('change', e => {
  if (e.target.name === 'fondo') setFondo(e.target.value);
});

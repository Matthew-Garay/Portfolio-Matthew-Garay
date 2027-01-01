// Iconos de las apps: tiles redondeados de color con un glifo blanco, al estilo de las apps de Ubuntu.
// Todos se dibujan en un viewBox de 48×48. ICONO(nombre) devuelve el SVG como texto.
const COLOR_ICONO = {
  sobre: '#3584E4', code: '#0E7C7B', doc: '#3584E4', nota: '#F6D32D', folder: '#E66100', pulse: '#E95420',
  chip: '#7A5FD0', pdf: '#E01B24', mail: '#1C71D8', mensaje: '#1B8A7A', terminal: '#2E2E33', globe: '#26A269',
  calc: '#4C9A2A', snake: '#2EC27E', mine: '#5E5C64', paint: '#C061CB', monitor: '#1C71D8',
  settings: '#77767B', keyboard: '#3D3D42', tetris: '#2D6CDF', tile: '#C27C0E', pong: '#9A6A2A',
};

const GLIFO = {
  tetris: '<g fill="#fff"><rect x="12" y="13" width="8" height="8" rx="1.5"/><rect x="20" y="13" width="8" height="8" rx="1.5"/><rect x="20" y="21" width="8" height="8" rx="1.5"/><rect x="28" y="21" width="8" height="8" rx="1.5"/><rect x="12" y="29" width="8" height="8" rx="1.5" opacity=".6"/></g>',
  tile: '<g fill="#fff"><rect x="11" y="11" width="13" height="13" rx="3"/><rect x="24" y="11" width="13" height="13" rx="3" opacity=".55"/><rect x="11" y="24" width="13" height="13" rx="3" opacity=".55"/><rect x="24" y="24" width="13" height="13" rx="3"/></g>',
  pong: '<rect x="10" y="15" width="4" height="18" rx="2" fill="#fff"/><rect x="34" y="15" width="4" height="18" rx="2" fill="#fff"/><circle cx="24" cy="24" r="3.6" fill="#fff"/>',
  code: '<path d="M18 16l-7 8 7 8M30 16l7 8-7 8M26.5 13l-5 22" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>',
  sobre: '<circle cx="24" cy="18" r="6.5" fill="#fff"/><path d="M12.5 37c1.2-6.2 5.8-9 11.5-9s10.3 2.8 11.5 9z" fill="#fff"/>',
  doc: '<path d="M16 11h11l6 6v20H16z" fill="#fff"/><path d="M27 11v6h6" fill="#D0E4FB"/><g fill="#3584E4"><rect x="20" y="23" width="12" height="2" rx="1"/><rect x="20" y="28" width="12" height="2" rx="1"/><rect x="20" y="33" width="8" height="2" rx="1"/></g>',
  nota: '<rect x="13" y="12" width="22" height="24" rx="2.5" fill="#fff"/><g fill="#C7A500"><rect x="17" y="18" width="14" height="2" rx="1"/><rect x="17" y="23" width="14" height="2" rx="1"/><rect x="17" y="28" width="9" height="2" rx="1"/></g>',
  folder: '<path d="M10 17a3 3 0 0 1 3-3h7l3 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3z" fill="#fff"/>',
  pulse: '<path d="M10 25h6l3-8 5 15 3-7h11" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  chip: '<rect x="15" y="15" width="18" height="18" rx="3" fill="#fff"/><g stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M20 9v5M28 9v5M20 34v5M28 34v5M9 20h5M9 28h5M34 20h5M34 28h5"/></g>',
  pdf: '<path d="M16 11h11l6 6v20H16z" fill="#fff"/><path d="M27 11v6h6" fill="#FFCDD2"/><rect x="13" y="26" width="22" height="7" rx="2" fill="#E01B24"/><rect x="17" y="28.5" width="14" height="2" rx="1" fill="#fff"/>',
  mensaje: '<path d="M11 23.5L37 13l-7 23-6-6.5-5 4.5 1-7.5z" fill="#fff"/><path d="M17 30.5l12-9.5-8.5 11.5z" fill="#1B8A7A" opacity=".35"/>',
  mail: '<rect x="10" y="14" width="28" height="20" rx="3" fill="#fff"/><path d="M11 16l13 9 13-9" fill="none" stroke="#1C71D8" stroke-width="2.4" stroke-linejoin="round"/>',
  terminal: '<path d="M14 18l6 6-6 6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="24" y="28" width="10" height="3" rx="1.5" fill="#fff"/>',
  globe: '<circle cx="24" cy="24" r="13" fill="none" stroke="#fff" stroke-width="2.6"/><ellipse cx="24" cy="24" rx="5.5" ry="13" fill="none" stroke="#fff" stroke-width="2.2"/><path d="M11 24h26M13.5 18h21M13.5 30h21" stroke="#fff" stroke-width="2"/>',
  calc: '<rect x="13" y="11" width="22" height="26" rx="3" fill="#fff"/><rect x="16" y="14" width="16" height="6" rx="1.5" fill="#4C9A2A"/><g fill="#4C9A2A"><circle cx="18.5" cy="26" r="1.8"/><circle cx="24" cy="26" r="1.8"/><circle cx="29.5" cy="26" r="1.8"/><circle cx="18.5" cy="32" r="1.8"/><circle cx="24" cy="32" r="1.8"/><circle cx="29.5" cy="32" r="1.8"/></g>',
  snake: '<path d="M12 34V26a6 6 0 0 1 6-6h4a6 6 0 0 0 6-6v-2" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="34" cy="12" r="2.6" fill="#FFD54A"/>',
  mine: '<circle cx="24" cy="24" r="7" fill="#fff"/><g stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M24 10v5M24 33v5M10 24h5M33 24h5M14.6 14.6l3.5 3.5M29.9 29.9l3.5 3.5M14.6 33.4l3.5-3.5M29.9 18.1l3.5-3.5"/></g>',
  paint: '<path d="M24 11c-8 0-13 5.4-13 12.2 0 5.2 3.9 9.3 8.6 9.3h2.2c1.7 0 2.6 1.2 2.2 2.7-.5 1.8.5 3.8 3 3.8 6.6 0 10-5.6 10-11.3C37 17 31.8 11 24 11z" fill="#fff"/><g fill="#C061CB"><circle cx="18" cy="20" r="2.4"/><circle cx="24" cy="16.5" r="2.4"/><circle cx="30" cy="20" r="2.4"/></g>',
  monitor: '<rect x="10" y="12" width="28" height="19" rx="3" fill="#fff"/><rect x="13" y="15" width="22" height="13" rx="1.5" fill="#1C71D8"/><path d="M21 34h6l1.5 4h-9z" fill="#fff"/><rect x="17" y="37" width="14" height="2.5" rx="1.2" fill="#fff"/>',
  settings: '<circle cx="24" cy="24" r="9" fill="none" stroke="#fff" stroke-width="4"/><g fill="#fff"><rect x="22" y="9" width="4" height="6" rx="1"/><rect x="22" y="33" width="4" height="6" rx="1"/><rect x="9" y="22" width="6" height="4" rx="1"/><rect x="33" y="22" width="6" height="4" rx="1"/></g>',
  keyboard: '<rect x="9" y="15" width="30" height="18" rx="3.5" fill="none" stroke="#fff" stroke-width="2.4"/><g fill="#fff"><rect x="13" y="20" width="4" height="3" rx="1"/><rect x="19" y="20" width="4" height="3" rx="1"/><rect x="25" y="20" width="4" height="3" rx="1"/><rect x="31" y="20" width="4" height="3" rx="1"/><rect x="15" y="26" width="18" height="3" rx="1.2"/></g>',
};

// Devuelve el SVG de un icono. Tamaño se fija con CSS (.ico); nunca se recibe texto del usuario.
function ICONO(nombre) {
  const color = COLOR_ICONO[nombre] || '#77767B';
  const glifo = GLIFO[nombre] || GLIFO.doc;
  return `<svg class="ico" viewBox="0 0 48 48" aria-hidden="true"><rect x="1" y="1" width="46" height="46" rx="12" fill="${color}"/><rect x="1.5" y="1.5" width="45" height="45" rx="11.5" fill="none" stroke="rgba(255,255,255,.16)"/>${glifo}</svg>`;
}

// Iconos pequeños de la interfaz (controles de ventana). Trazo, currentColor.
const SVG = {
  min: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 11.5h8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
  max: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="4" y="4" width="8" height="8" rx="1" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
  x: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 4.5l7 7m0-7l-7 7" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
};

// Marca de Matthew Garay OS: el mismo dibujo que favicon.svg, en línea para que el arranque y el apagado animen cada pieza.
const MARCA = '<svg class="marca" viewBox="212 212 600 600" aria-hidden="true"><rect class="marca-fondo" x="212" y="212" width="600" height="600" rx="138" fill="#fff"/><path class="marca-m" d="M275 287h71l166 168 165-168h72v31L512 557 346 391v346h-71z" fill="#2D6DB2"/><path class="marca-pico" d="M749 380v104h-88q9-17 23-32z" fill="#2D6DB2"/><path class="marca-g" d="M602 530h147v207H563A159 159 0 0 1 411 528l60 44A92 92 0 0 0 563 669h114v-73H554z" fill="#1F2A3D"/></svg>';

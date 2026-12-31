// Registra el service worker (solo para instalar la app; no intercepta ni guarda nada).
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

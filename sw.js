// Permite instalar Matthew Garay OS como app. No guarda nada en caché: todo sale de la red,
// así que las versiones de js/ y css/ siguen siendo las de index.html.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
// Sin respondWith: el navegador pide cada archivo normalmente.
self.addEventListener('fetch', () => {});

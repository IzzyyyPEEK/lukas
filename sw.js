// Lukas — Copyright (c) 2026 Izzy. Todos los derechos reservados. Ver LICENSE.
// Service worker: permite usar la app sin conexión.
// Al cambiar archivos de la app, sube el número de versión.
const CACHE = 'lukas-1.16.1';
const ASSETS = [
  './', './index.html', './styles.css', './app.js', './manifest.webmanifest',
  './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png',
];

self.addEventListener('install', e => {
  // cache: 'reload' → guarda copias recién descargadas, no las que el navegador tenía guardadas
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      // Solo borra versiones viejas de Lukas (en GitHub Pages el dominio se comparte con otros proyectos)
      .then(keys => Promise.all(keys.filter(k => k.startsWith('lukas-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const isLib = ['cdn.jsdelivr.net', 'cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com'].includes(url.hostname);
  if (!sameOrigin && !isLib) return;

  // Archivos de la app: siempre pregunta al servidor si hay algo nuevo ('no-cache'),
  // para no quedar con una versión vieja guardada por el navegador.
  let network;
  if (!sameOrigin) network = fetch(req);
  else if (req.mode === 'navigate') network = fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' });
  else network = fetch(req, { cache: 'no-cache' });

  // Red primero; si no hay conexión, usa la copia guardada.
  e.respondWith(
    network
      .then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});

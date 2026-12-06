// Lukas — Copyright (c) 2026 Izzy. Todos los derechos reservados. Ver LICENSE.
// Service worker: permite usar la app sin conexión.
// Al cambiar archivos de la app, sube el número de versión.
const CACHE = 'lukas-1.25.0';
const CONFIG = 'lukasconfig';   // opciones que guarda la app (no empieza con "lukas-" para no borrarse)
const ASSETS = [
  './', './index.html', './styles.css', './app.js', './manifest.webmanifest',
  './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png',
];

async function getConfig() {
  try {
    const r = await (await caches.open(CONFIG)).match('config');
    return r ? await r.json() : {};
  } catch { return {}; }
}
async function setConfig(patch) {
  try {
    const c = await caches.open(CONFIG);
    const cur = await getConfig();
    await c.put('config', new Response(JSON.stringify({ ...cur, ...patch }), { headers: { 'Content-Type': 'application/json' } }));
  } catch {}
}

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    // Actualizaciones automáticas apagadas: no instalar la versión nueva por su cuenta,
    // salvo que la persona haya tocado "Actualizar" (allowUpdate) o sea la primera instalación.
    const cfg = await getConfig();
    if (cfg.autoUpdate === false && !cfg.allowUpdate && self.registration.active) {
      throw new Error('Actualizaciones automáticas desactivadas');
    }
    // cache: 'reload' → guarda copias recién descargadas, no las que el navegador tenía guardadas
    const c = await caches.open(CACHE);
    await c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    // Solo borra versiones viejas de Lukas (en GitHub Pages el dominio se comparte con otros proyectos)
    await Promise.all(keys.filter(k => k.startsWith('lukas-') && k !== CACHE).map(k => caches.delete(k)));
    await setConfig({ allowUpdate: false });
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const isLib = ['cdn.jsdelivr.net', 'cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com'].includes(url.hostname);
  if (!sameOrigin && !isLib) return;

  e.respondWith((async () => {
    // Actualizaciones automáticas apagadas: usar siempre los archivos instalados de esta versión.
    // (Las consultas de "Buscar actualizaciones" / "Actualizar" piden 'no-store' o 'reload' y sí van a internet.)
    if (sameOrigin && req.cache !== 'reload' && req.cache !== 'no-store') {
      const cfg = await getConfig();
      if (cfg.autoUpdate === false) {
        const hit = await (await caches.open(CACHE)).match(req, { ignoreSearch: true });
        if (hit) return hit;
      }
    }

    // Archivos de la app: siempre pregunta al servidor si hay algo nuevo ('no-cache'),
    // para no quedar con una versión vieja guardada por el navegador.
    let network;
    if (!sameOrigin) network = fetch(req);
    else if (req.mode === 'navigate') network = fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' });
    else network = fetch(req, { cache: 'no-cache' });

    // Red primero; si no hay conexión, usa la copia guardada.
    try {
      const res = await network;
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    } catch {
      return (await caches.match(req, { ignoreSearch: true })) || (await caches.match('./index.html'));
    }
  })());
});

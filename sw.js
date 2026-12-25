// Guarda la app en el teléfono para que abra sin internet.
const CACHE = 'truco-v1';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png', 'slab.woff2', 'rubik400.woff2', 'rubik600.woff2'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
// Responde con la copia guardada y la actualiza de fondo si hay conexión.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const old = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(async r => { if (r.ok) await c.put(e.request, r.clone()); return r; });
    if (!old) return net;
    e.waitUntil(net.catch(() => {}));
    return old;
  }));
});

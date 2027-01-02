/* My Library : fonctionne hors connexion.
   - L'appli (page, icônes) est mise en cache et se met à jour toute seule.
   - Les affiches déjà vues sont gardées.
   - Les recherches (TMDB, Google Books, Open Library) ne sont jamais mises en cache. */
const VERSION = 'v15';
const SHELL = 'ml-shell-' + VERSION;
const IMGS = 'ml-img-' + VERSION;
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
const IMG_HOSTS = ['image.tmdb.org', 'books.google.com', 'books.googleusercontent.com', 'covers.openlibrary.org', 'm.media-amazon.com', 'media.rawg.io'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.filter((k) => ![SHELL, IMGS].includes(k)).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});
async function trim(cache, max) {
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i]);
}
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    // page + fichiers de l'appli : cache d'abord, mise à jour en arrière-plan
    const key = url.pathname.endsWith('/') ? './' : req;
    e.respondWith(
      caches.open(SHELL).then(async (c) => {
        const hit = await c.match(key, { ignoreSearch: true });
        const net = fetch(req).then((r) => { if (r.ok) c.put(key, r.clone()); return r; }).catch(() => hit);
        return hit || net;
      })
    );
    return;
  }
  if (IMG_HOSTS.includes(url.hostname)) {
    e.respondWith(
      caches.open(IMGS).then(async (c) => {
        const hit = await c.match(req);
        if (hit) return hit;
        try { const r = await fetch(req); if (r.ok || r.type === 'opaque') { c.put(req, r.clone()); trim(c, 300); } return r; } catch (err) { return hit || Response.error(); }
      })
    );
  }
});

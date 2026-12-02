/* Dekrou Cash — service worker.
   À CHAQUE nouvelle version de l'appli : changer VERSION ci-dessous (sinon les téléphones ne voient pas la mise à jour). */
const VERSION = '2.0.2';
const CACHE = 'dekrou-cash-' + VERSION;
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'admin-licences/index.html',
  'admin-licences/manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png'
];

self.addEventListener('install', (event) => {
  // Pas de skipWaiting automatique : l'appli propose « Actualiser » pour ne pas couper une saisie en cours.
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('dekrou-cash-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // rien d'externe n'est mis en cache

  // Pages : on sert la copie locale (rapide, hors-ligne). L'atelier de licences a sa propre page, il ne doit pas être remplacé par l'appli.
  if (req.mode === 'navigate') {
    const adminPath = new URL('admin-licences/', self.registration.scope).pathname;
    const target = url.pathname.startsWith(adminPath) ? 'admin-licences/index.html' : 'index.html';
    event.respondWith(
      caches.match(target).then((hit) => hit || fetch(req))
    );
    return;
  }

  // Autres fichiers de l'appli : cache d'abord, sinon réseau puis mise en cache.
  event.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      });
    })
  );
});

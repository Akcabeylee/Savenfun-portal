// VidDrop Service Worker v1.0
const CACHE_NAME = 'viddrop-v1';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/editor.html',
  '/rehberler.html',
  '/bagis.html',
  '/hakkinda.html',
  '/iletisim.html',
  '/gizlilik.html',
  '/kullanim-sartlari.html',
  '/404.html',
  '/css/shared.css',
  '/js/shared.js',
  '/assets/icon-192.png',
  '/assets/icon-512.png',
  '/assets/favicon.ico',
  '/manifest.json'
];

// Install: cache static assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

// Activate: clean up old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch: cache-first for static, network-first for API
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  // API calls: always network, never cache
  if (url.pathname.includes('/v1/') || url.hostname.includes('cobalt')) {
    return; // let browser handle normally
  }

  // Static assets: cache-first
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(response => {
        // Cache successful GET requests for static files
        if (response.ok && event.request.method === 'GET') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => {
        // Offline fallback
        if (event.request.destination === 'document') {
          return caches.match('/index.html');
        }
      });
    })
  );
});

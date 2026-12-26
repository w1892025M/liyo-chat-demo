const CACHE_NAME = 'liyo-chat-v4';
const ASSETS = [
  '/liyo-chat-demo/',
  '/liyo-chat-demo/index.html',
  '/liyo-chat-demo/manifest.json',
  '/liyo-chat-demo/icon-192.png',
  '/liyo-chat-demo/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});

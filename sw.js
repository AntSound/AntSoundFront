const CACHE_NAME = 'antsound-v3.0';
const IS_LOCAL_DEV = self.location.hostname === 'localhost' || self.location.hostname === '127.0.0.1';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './src/core/core.css',
  './src/core/state.js',
  './src/core/audio-ui.js',
  './src/core/ui-helpers.js',
  './src/core/toolbar.js',
  './src/core/main.js',
  './src/auth/auth.html',
  './src/auth/auth.css',
  './src/auth/auth.js',
  './src/home/home.html',
  './src/home/home.css',
  './src/home/device-connection.js',
  './src/home/damping-visualizer.js',
  './src/home/preset-modes.js',
  './src/home/selective-filters.js',
  './src/status/status.html',
  './src/status/status.css',
  './src/status/status.js',
  './src/ajustes/ajustes.html',
  './src/ajustes/ajustes.css',
  './src/ajustes/ajustes.js',
  './src/perfil/perfil.html',
  './src/perfil/perfil.css',
  './src/perfil/perfil.js',
  './src/modais/radar-modal.html',
  './src/modais/add-sound-modal.html',
  './src/modais/install-guide-modal.html',
  './src/modais/modais.css',
  './src/modais/radar-modal.js',
  './src/modais/add-sound-modal.js',
  './src/modais/pwa-install.js',
  './src/responsive/mobile.css',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/apple-touch-icon.png',
  './assets/favicon.png',
  './assets/antsound_headband.jpg',
  './assets/antsound_device.jpg'
];

// Instalação do Service Worker e cache inicial (ignorado em desenvolvimento local)
self.addEventListener('install', (event) => {
  if (IS_LOCAL_DEV) {
    event.waitUntil(self.skipWaiting());
    return;
  }
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    }).then(() => self.skipWaiting())
  );
});

// Ativação e limpeza de caches antigos
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (IS_LOCAL_DEV || key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Interceptação de requisições: ignora cache em localhost para permitir Live Reload
self.addEventListener('fetch', (event) => {
  if (!event.request.url.startsWith('http')) return;
  if (IS_LOCAL_DEV || event.request.url.includes('/__dev_version')) return;

  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
        }
        return networkResponse;
      })
      .catch(() => {
        return caches.match(event.request).then((cachedResponse) => {
          if (cachedResponse) return cachedResponse;
          if (event.request.destination === 'document') {
            return caches.match('./index.html');
          }
        });
      })
  );
});

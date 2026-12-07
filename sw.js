const CACHE_NAME = 'lastwar-hq-s1821-v6';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css',
  './js/icons.js',
  './js/exporter.js',
  './js/data/heroes.js',
  './js/data/heroExtras.js',
  './js/data/gorilla.js',
  './js/data/tacticsCards.js',
  './js/data/decorations.js',
  './js/data/formations.js',
  './js/data/powerups.js',
  './js/data/desertStorm.js',
  './js/data/seasons.js',
  './js/data/guides.js',
  './js/engine/advisor.js',
  './js/engine/simulator.js',
  './js/views/home.js',
  './js/views/heroes.js',
  './js/views/gorilla.js',
  './js/views/tacticsDeco.js',
  './js/views/calculators.js',
  './js/views/formations.js',
  './js/views/advisor.js',
  './js/views/battle.js',
  './js/views/powerups.js',
  './js/views/infographics.js',
  './js/views/desertStorm.js',
  './js/views/events.js',
  './js/views/professions.js',
  './js/views/survivors.js',
  './js/views/droneTactics.js',
  './js/views/seasons.js',
  './js/views/levelup.js',
  './js/app.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  if (event.request.url.includes('live-official.json')) {
    event.respondWith(fetch(event.request).catch(() => caches.match(event.request)));
    return;
  }
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});

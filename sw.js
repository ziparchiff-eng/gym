const CACHE_NAME = 'gym-pro-cache-v1';
const ASSETS = [
  '/',
  '/index.html',
];

// Установка сервис-воркера и кеширование файлов
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

// Перехват запросов для работы оффлайн
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});

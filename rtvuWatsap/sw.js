// Guarda la app en el celular para que abra sin internet.
// Si cambias algún archivo, sube el número de VERSION para que se actualice.
var VERSION = 'rtvuwatsap-v5';
var ARCHIVOS = [
  './',
  'index.html',
  'style.css',
  'app.js',
  'manifest.json',
  'icons/logo.png',
  'icons/icon-192.png',
  'icons/icon-512.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(ARCHIVOS); }));
  self.skipWaiting();
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (nombres) {
      return Promise.all(nombres.filter(function (n) { return n !== VERSION; })
        .map(function (n) { return caches.delete(n); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(function (guardado) { return guardado || fetch(e.request); })
  );
});

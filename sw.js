/*
 * Cinejoy — Werbe-Worker Neutralisierer
 * Ersetzt den alten Fremd-Worker (5gvci.com / zoneId 10842580) auf /sw.js.
 * Bei bestehenden Besuchern lädt der Browser dieses Skript als Update,
 * entfernt die Registrierung und räumt zugehörige Caches auf.
 */
self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    try {
      var keys = await caches.keys();
      await Promise.all(keys
        .filter(function (k) { return /5gvci|ad|lary|zone/i.test(k); })
        .map(function (k) { return caches.delete(k); }));
    } catch (e) {}
    var clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    clients.forEach(function (c) { c.navigate(c.url); });
    await self.registration.unregister();
  })());
});

self.addEventListener('fetch', function () {});

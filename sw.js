const CACHE_NAME = "pediatria-app-v1";
const FILES_TO_CACHE = [
  "./index.html",
  "./styles.css",
  "./script.js",
  "./manifest.json",
  "./modulo1.html",
  "./modulo2.html",
  "./modulo3.html",
  "./modulo4.html",
  "./modulo5.html",
  "./modulo6.html",
  "./modulo7.html",
  "./modulo8.html"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES_TO_CACHE))
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => response || fetch(event.request))
  );
});
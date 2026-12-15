const CACHE = "super-men-v8";
const FILES = ["./", "index.html", "books.js", "tasks.js", "app.js", "rev.js", "tkd.js", "manifest.webmanifest",
  "fonts/nunito-600.ttf", "fonts/nunito-700.ttf", "fonts/nunito-800.ttf", "fonts/nunito-900.ttf",
  "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
/* Желі бірінші: жаңа нұсқа бірден келеді, интернет жоқ болса — кэштен */
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(res => {
    const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res;
  }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match("index.html"))));
});

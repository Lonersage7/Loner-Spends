const CACHE_NAME = "loner-spends-single-v1.0.0";
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(["./", "./index.html"])).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((c) => c || fetch(e.request).then((r) => {
    if (r && r.ok) caches.open(CACHE_NAME).then((cache) => cache.put(e.request, r.clone()));
    return r;
  }).catch(() => caches.match("./index.html"))));
});

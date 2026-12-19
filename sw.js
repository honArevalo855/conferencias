// Guarda la "cáscara" de la app para que abra rápido. Los audios NO se guardan aquí.
const VERSION = "v11";
const SHELL = ["./", "./index.html", "./config.js?v=11", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return; // GitHub va directo
  // Primero la red (para ver siempre la última versión); si no hay red, lo guardado.
  e.respondWith(
    fetch(e.request, { cache: "no-cache" }).then(r => {   // siempre pregunta si hay versión nueva
      const copy = r.clone();
      caches.open(VERSION).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match("./index.html")))
  );
});

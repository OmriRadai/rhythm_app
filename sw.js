/* Service worker del Método De Ritmo.
   Guarda la app en el dispositivo para que funcione sin conexión.
   Al publicar una versión nueva, sube el número de VERSION para que los teléfonos la actualicen. */
const VERSION = "deritmo-clay-v4";
const FILES = [
  "./",
  "./index.html",
  "./clay.css",
  "./img/inst-clave.webp",
  "./img/inst-guiro.webp",
  "./img/inst-maracas.webp",
  "./img/inst-shekere.webp",
  "./img/inst-bongos.webp",
  "./img/inst-conga.webp",
  "./img/inst-campana.webp",
  "./img/inst-timbales.webp",
  "./img/inst-bombo.webp",
  "./img/inst-bass.webp",
  "./img/inst-caja.webp",
  "./img/inst-bata.webp",
  "./fonts/nunito-latin-400-normal.woff2", "./fonts/nunito-latin-600-normal.woff2", "./fonts/nunito-latin-700-normal.woff2", "./fonts/nunito-latin-800-normal.woff2",
  "./fonts/outfit-latin-400-normal.woff2", "./fonts/outfit-latin-500-normal.woff2", "./fonts/outfit-latin-600-normal.woff2", "./fonts/outfit-latin-700-normal.woff2",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(VERSION).then(cache => cache.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
  );
  self.clients.claim();
});

// La página: primero la red (para recibir actualizaciones), y si no hay conexión, la copia guardada.
// El resto de archivos: primero la copia guardada.
self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(VERSION).then(c => c.put("./index.html", copy));
        return res;
      }).catch(() => caches.match("./index.html"))
    );
    return;
  }
  // CSS: red primero (así los cambios de diseño llegan enseguida); imágenes y fuentes: copia guardada primero.
  if (/\.css(\?|$)/.test(req.url)) {
    event.respondWith(fetch(req).then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return res; }).catch(() => caches.match(req)));
    return;
  }
  event.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});

const CACHE = "monsteria-offline-v051";
const APP_FILES = ["./", "./index.html", "./styles.css", "./app.js", "./manifest.json", "./assets/icon-192.png", "./assets/icon-512.png", "./assets/characters/freina.webp", "./assets/characters/freina-battle.svg", "./assets/characters/無題541_20261220184259.png", "./assets/characters/milfi.webp", "./assets/characters/milfi-transparent.PNG", "./assets/characters/sylphy.webp", "./assets/characters/sylphy-transparent.png", "./assets/characters/gaia.webp", "./assets/characters/gaia-transparent.png", "./assets/characters/lumie.webp", "./assets/characters/lumie-transparent.png", "./assets/characters/noctia.webp"];
self.addEventListener("install", event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(APP_FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(caches.match(event.request).then(cached => {
    if (cached) return cached;
    return fetch(event.request).then(response => {
      if (response && response.ok) { const copy=response.clone(); caches.open(CACHE).then(cache=>cache.put(event.request,copy)); }
      return response;
    }).catch(() => event.request.mode === "navigate" ? caches.match("./index.html") : new Response("",{status:503,statusText:"Offline"}));
  }));
});

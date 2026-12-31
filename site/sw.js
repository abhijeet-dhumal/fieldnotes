// Keeps the planner usable offline. Everything is fetched from the network first, so a
// connected device always shows the latest plan; the saved copy is used only when the
// network fails. Map tiles are kept as they are viewed, up to a limit.
const CACHE = "fieldnotes-v1";
const TILES = "fieldnotes-tiles-v1";
const TILE_LIMIT = 400;
const SHELL = ["./", "./index.html", "./styles.css", "./app.js", "./data/trips.json", "./manifest.webmanifest", "./icons/icon-192.png",
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css", "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE)
    .then((cache) => Promise.allSettled(SHELL.map((url) => cache.add(url))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((key) => ![CACHE, TILES].includes(key)).map((key) => caches.delete(key))))
    .then(() => self.clients.claim()));
});

async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    const response = await fetch(request);
    if (response.ok) cache.put(request, response.clone());
    return response;
  } catch (error) {
    // Scripts and styles are requested with a version query; the saved copy answers any of them.
    const saved = await cache.match(request, { ignoreSearch: true })
      || (request.mode === "navigate" ? await cache.match("./index.html") : null);
    if (saved) return saved;
    throw error;
  }
}

async function tile(request) {
  const cache = await caches.open(TILES);
  const saved = await cache.match(request);
  if (saved) return saved;
  const response = await fetch(request);
  if (response.ok || response.type === "opaque") {
    cache.put(request, response.clone());
    cache.keys().then((keys) => { if (keys.length > TILE_LIMIT) cache.delete(keys[0]); });
  }
  return response;
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (/tile|basemaps|openstreetmap/.test(url.hostname)) { event.respondWith(tile(request)); return; }
  if (url.origin === self.location.origin || url.hostname === "unpkg.com") event.respondWith(networkFirst(request));
});

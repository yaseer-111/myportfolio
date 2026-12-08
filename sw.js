const CACHE_NAME = "yaseer-offline-v1";
const OFFLINE_URL = "./slow-network.html";
const PRECACHE_ASSETS = [
    OFFLINE_URL,
    "./assets/favicon.svg"
];

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS))
    );
    self.skipWaiting();
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
        )
    );
    self.clients.claim();
});

self.addEventListener("fetch", (event) => {
    const req = event.request;
    if (req.method !== "GET") return;

    if (req.mode === "navigate") {
        event.respondWith(
            fetch(req).catch(() => caches.match(OFFLINE_URL))
        );
        return;
    }

    const url = new URL(req.url);
    if (url.origin === self.location.origin && (url.pathname.endsWith("/slow-network.html") || url.pathname.endsWith("/assets/favicon.svg"))) {
        event.respondWith(
            caches.match(req).then((cached) => cached || fetch(req))
        );
    }
});

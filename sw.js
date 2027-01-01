self.options = {
    "domain": "5gvci.com",
    "zoneId": 12619126
}
self.lary = ""
importScripts('https://5gvci.com/act/files/service-worker.min.js?r=sw')
* ==========================================================================
   VelaPicks — Smart Auto-Updating Service Worker (sw.js)
   Network-First for Live Code & Deals + Instant Offline PWA Fallback
   ========================================================================== */
const CACHE_NAME = "velapicks-pwa-v103";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./games.js",
  "./manifest.json",
  "./offline.html"
];

// 1. Install & Pre-Cache Core App Shell
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(
        CORE_ASSETS.map((url) => cache.add(new Request(url, { cache: "reload" })))
      );
    })
  );
  self.skipWaiting();
});

// 2. Activate & Purge All Old Caches Immediately
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// 3. Smart Fetch Strategy (Live Network First, Offline Cache Fallback)
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = req.url;

  // Bypass cache for GitHub API, Telegram API & external ad networks
  if (
    url.includes("github.com") ||
    url.includes("githubusercontent.com") ||
    url.includes("telegram.org") ||
    !url.startsWith(self.location.origin)
  ) {
    event.respondWith(
      fetch(req).catch(() => caches.match(req))
    );
    return;
  }

  // Network-First for HTML, JS, CSS & data.json so updates appear instantly
  event.respondWith(
    fetch(req)
      .then((networkRes) => {
        if (networkRes && networkRes.status === 200 && networkRes.type === "basic") {
          const copy = networkRes.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return networkRes;
      })
      .catch(() => {
        return caches.match(req).then((cached) => {
          if (cached) return cached;
          if (req.mode === "navigate") {
            return caches.match("./offline.html");
          }
        });
      })
  );
});

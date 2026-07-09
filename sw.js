const CACHE_VERSION = "xinbo-simple-studio-mobile-v1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./mobile-install.html",
  "./output.html",
  "./preferences.html",
  "./splash.html",
  "./video-final.css",
  "./video-final.js",
  "./manifest.webmanifest",
  "./pwa-register.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png"
];

self.addEventListener("install", function(event){
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then(function(cache){ return cache.addAll(APP_SHELL); })
      .then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function(event){
  event.waitUntil(
    caches.keys()
      .then(function(keys){
        return Promise.all(keys.filter(function(key){ return key !== CACHE_VERSION; }).map(function(key){ return caches.delete(key); }));
      })
      .then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener("message", function(event){
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", function(event){
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(function(response){
          const copy = response.clone();
          caches.open(CACHE_VERSION).then(function(cache){ cache.put("./index.html", copy); });
          return response;
        })
        .catch(function(){ return caches.match("./index.html"); })
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(function(cached){
      if (cached) return cached;
      return fetch(request).then(function(response){
        if (!response || response.status !== 200 || response.type !== "basic") return response;
        const copy = response.clone();
        caches.open(CACHE_VERSION).then(function(cache){ cache.put(request, copy); });
        return response;
      });
    })
  );
});

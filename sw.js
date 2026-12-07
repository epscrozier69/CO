const CACHE_PREFIX = "co-cache-";
const CACHE_NAME = CACHE_PREFIX + "v4";
const APP_SHELL = ["./", "index.html", "CO.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png"];

/* Pré-cache complet : si un fichier manque, l'installation échoue (et sera retentée) au lieu de laisser un cache vide.
   cache:"reload" évite de recopier une ancienne version gardée par le navigateur. */
self.addEventListener("install", function(event){
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache){
      return cache.addAll(APP_SHELL.map(function(u){ return new Request(u, {cache:"reload"}); }));
    }).then(function(){ return self.skipWaiting(); })
  );
});

/* Ne supprimer que les anciens caches de CO : l'origine github.io est partagée avec les autres applications. */
self.addEventListener("activate", function(event){
  event.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.filter(function(k){ return k.indexOf(CACHE_PREFIX)===0 && k!==CACHE_NAME; }).map(function(k){ return caches.delete(k); }));
    }).then(function(){ return self.clients.claim(); })
  );
});

/* Stale-while-revalidate : répond depuis le cache immédiatement si possible (rapide + hors ligne),
   tout en rafraîchissant le cache en arrière-plan dès que le réseau est disponible.
   Les requêtes vers d'autres origines (ex: Google Sheets) ne sont pas interceptées. */
self.addEventListener("fetch", function(event){
  const req = event.request;
  if(req.method !== "GET") return;
  const url = new URL(req.url);
  if(url.origin !== self.location.origin) return;

  const opened = caches.open(CACHE_NAME);
  const cachedP = opened.then(function(cache){ return cache.match(req, {ignoreSearch: req.mode==="navigate"}); });
  const networkP = fetch(req).then(function(res){
    if(res.status!==200) return res;
    const copy = res.clone();
    return opened.then(function(cache){ return cache.put(req, copy); }).then(function(){ return res; }, function(){ return res; });
  });

  event.waitUntil(networkP.catch(function(){}));
  event.respondWith(
    cachedP.then(function(cached){
      return cached || networkP.catch(function(err){
        if(req.mode!=="navigate") throw err;
        return opened.then(function(cache){ return cache.match("CO.html"); });
      });
    })
  );
});

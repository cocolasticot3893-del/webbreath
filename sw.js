/**
 * Service Worker offline-first pour WebBreath.
 * StratÃ©gie Cache-First sur les assets statiques versionnÃ©s de mÃªme origine
 * pour un fonctionnement instantanÃ© et 100 % autonome hors-ligne.
 * Network-Only strict sur Intervals.icu, Gemini API et Google Apps Script.
 */

const CACHE_NAME = "webbreath-v2.3";

const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./ecosystemLedger.js",
  "./catalog.js",
  "./directoryBuilder.js",
  "./driveSync.js",
  "./engine.js",
  "./errorGuard.js",
  "./fallbackGenerator.js",
  "./geminiClient.js",
  "./gemini-help-widget.js",
  "./gemini-help-widget-init.js",
  "./intervalsClient.js",
  "./k5Parser.js",
  "./mdParser.js",
  "./outbox.js",
  "./pacer.js",
  "./svgHelper.js",
  "./telemetryFusion.js",
  "./vault.js",
  "./icon.svg",
  "./manifest.webmanifest",
];

/**
 * PrÃ©-cache tous les assets applicatifs locaux lors de l'installation
 * en contournant le cache HTTP navigateur.
 */
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.all(
          PRECACHE_ASSETS.map(async (assetUrl) => {
            const response = await fetch(assetUrl, { cache: "no-cache" });
            if (!response.ok) {
              throw new Error(
                `Ã‰chec du prÃ©-cache (${response.status}) : ${assetUrl}`
              );
            }
            return cache.put(assetUrl, response);
          })
        )
      )
      .then(() => self.skipWaiting())
  );
});

/**
 * Purge les anciens caches lors de l'activation et prend le contrÃ´le des clients.
 */
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((oldKey) => caches.delete(oldKey))
        )
      )
      .then(() => self.clients.claim())
  );
});

/**
 * VÃ©rifie si la requÃªte cible un hÃ´te API externe Ã  traiter en Network-Only strict.
 * @param {URL} url
 * @returns {boolean}
 */
function isNetworkOnlyHost(url) {
  const host = url.hostname.toLowerCase();
  return (
    host === "intervals.icu" ||
    host.endsWith(".intervals.icu") ||
    host === "generativelanguage.googleapis.com" ||
    host === "script.google.com" ||
    host === "script.googleusercontent.com"
  );
}

/**
 * StratÃ©gie Cache-First pour les assets statiques de mÃªme origine,
 * avec repli rÃ©seau et mise en cache opportuniste des ressources valides.
 * Network-Only pour les API externes exclues.
 */
self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") {
    return;
  }

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }

  // Network-Only strict sur les API externes ou requÃªtes cross-origin
  if (isNetworkOnlyHost(url) || url.origin !== self.location.origin) {
    return;
  }

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }

      return fetch(request)
        .then((networkResponse) => {
          if (
            networkResponse &&
            networkResponse.ok &&
            networkResponse.type === "basic"
          ) {
            const copy = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, copy).catch(() => {});
            });
          }
          return networkResponse;
        })
        .catch(async () => {
          if (request.mode === "navigate") {
            const shell = await caches.match("./index.html");
            if (shell) {
              return shell;
            }
          }
          return new Response("Ressource indisponible hors-ligne.", {
            status: 503,
            statusText: "Service Unavailable",
            headers: { "Content-Type": "text/plain; charset=utf-8" },
          });
        });
    })
  );
});

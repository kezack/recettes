// Hors ligne : le réseau d'abord, et la dernière version enregistrée si le réseau manque ou tarde.
// Le préfixe « recettes- » évite de toucher au cache des autres sites de la même adresse (Catalogue).
const CACHE = "recettes-aedb9e459a";
const FICHIERS = ["./", "recettes.js", "dessins.js", "ajout.js", "manifest.webmanifest", "icons/apple-touch-icon.png", "icons/icon-192.png",
  "fonts/fonts.css", "fonts/cairo-latin.woff2", "fonts/cairo-arabic.woff2", "fonts/baloo-latin.woff2", "fonts/baloo-arabic.woff2"];

self.addEventListener("install", e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FICHIERS.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));

self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("recettes-") && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(repondre(e.request, e));
});

async function repondre(req, e) {
  const cache = await caches.open(CACHE);
  const reseau = fetch(req.url, { cache: "no-cache" }).then(async r => { if (r.ok) await cache.put(req.url, r.clone()); return r; });
  e.waitUntil(reseau.catch(() => {}));
  try {
    return await Promise.race([reseau, new Promise((_, non) => setTimeout(() => non(new Error("lent")), 4000))]);
  } catch {
    return await cache.match(req, { ignoreSearch: true }) || (req.mode === "navigate" && await cache.match("./")) || reseau;
  }
}

// Offline support. Everything stored here is the same encrypted/public files the site serves; nothing is decrypted.
// Bump SHELL to ship a new app version (users get an "Update ready" button). DATA is kept across versions so
// downloaded chapters survive updates.
const SHELL = "shell-v1", DATA = "data-v1";
const SHELL_FILES = ["index.html", "keys.json", "manifest.json", "icon-192.png", "icon-512.png",
  "icon-maskable-512.png", "apple-touch-icon.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(SHELL).then((c) =>
    Promise.all(SHELL_FILES.map((f) => c.add(new Request(f, { cache: "reload" }))))));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) =>
    Promise.all(ks.filter((k) => k.startsWith("shell-") && k !== SHELL).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("message", (e) => { if (e.data === "skip") self.skipWaiting(); });

// keys.json: network first (so a changed password is picked up), but fall back to the saved copy quickly.
function networkFirst(req) {
  return new Promise((resolve) => {
    const fallback = () => caches.match("keys.json", { cacheName: SHELL }).then((r) => resolve(r || Response.error()));
    const t = setTimeout(fallback, 3000);
    fetch(req).then((r) => {
      clearTimeout(t);
      if (r.ok) caches.open(SHELL).then((c) => c.put("keys.json", r.clone()));
      resolve(r);
    }, () => { clearTimeout(t); fallback(); });
  });
}

self.addEventListener("fetch", (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  const rel = url.pathname.slice(new URL("./", location.href).pathname.length);
  if (rel === "keys.json") { e.respondWith(networkFirst(req)); return; }
  if (req.mode === "navigate") {
    e.respondWith(caches.match("index.html", { cacheName: SHELL }).then((r) => r || fetch(req)));
  } else if (SHELL_FILES.includes(rel)) {
    e.respondWith(caches.match(rel, { cacheName: SHELL }).then((r) => r || fetch(req)));
  } else if (/^(pages\/.+\.jpg|(audio|music)\/.+\.enc)$/.test(rel)) {
    // Downloaded files come from the cache; anything not downloaded goes to the network as before.
    e.respondWith(caches.match(rel, { cacheName: DATA }).then((r) => r || fetch(req)));
  }
});

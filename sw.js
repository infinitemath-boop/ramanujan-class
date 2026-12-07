// Keeps the app shell available offline. Class data always comes live from Firebase.
const CACHE = "rc-shell-v115";
const SHELL = ["./", "index.html", "firebase-config.js","weekly.js","testbatch.js","tbpapers.js","tbkeys.js","dtests.js","notes.js","sheets.js","papers.js","practice.js", "logo.png", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Network first for our own files, so a new version shows up straight away; the cache is the offline fallback.
// "no-cache" revalidates with the server, so the browser's 10-minute HTTP cache cannot hold back new tests and notes.
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, { cache: "no-cache" }).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match("index.html")))
  );
});

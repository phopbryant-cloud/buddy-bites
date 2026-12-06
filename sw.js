// sw.js — saves the app and its fonts on the device so it opens offline.
// RELEASES: bump the number in CACHE every time you ship a change, or the
// home-screen app keeps showing the old saved copy.
const CACHE = 'buddy-bites-v1';
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

self.addEventListener('install', (e) => {
  // cache: 'reload' skips the browser's own short-term copy (GitHub Pages lets
  // browsers keep files for 10 minutes), so a new cache never fills with old files.
  e.waitUntil(caches.open(CACHE)
    .then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Saved copy first; anything not saved yet comes from the network and is kept for next time.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const fonts = url.host === 'fonts.googleapis.com' || url.host === 'fonts.gstatic.com';
  if (url.origin !== location.origin && !fonts) return; // leave everything else alone
  e.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => offlineResponse(req));
    })
  );
});

// Offline and not saved: opening the app falls back to the saved page; anything
// else fails loudly instead of silently.
function offlineResponse(req) {
  const err = () => new Response('Buddy Bites is offline and this file is not saved: ' + req.url,
    { status: 503, statusText: 'Offline', headers: { 'Content-Type': 'text/plain' } });
  if (req.mode === 'navigate') return caches.match('./index.html').then((page) => page || err());
  return err();
}

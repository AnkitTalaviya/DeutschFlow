const CACHE = 'deutschflow-v2';

// Cache only versioned static assets (they have content hashes in filenames)
const ASSET_RE = /\/assets\/.+\.(js|css|png|jpg|woff2?)$/;

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const { request } = e;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Never intercept cross-origin requests (Appwrite API, Google OAuth, etc.)
  if (url.origin !== location.origin) return;

  // Never intercept HTML navigation — always go to network so auth redirects work
  if (request.mode === 'navigate') return;

  // Cache-first for hashed static assets
  if (ASSET_RE.test(url.pathname)) {
    e.respondWith(
      caches.match(request).then(cached => {
        if (cached) return cached;
        return fetch(request).then(res => {
          const clone = res.clone();
          caches.open(CACHE).then(c => c.put(request, clone));
          return res;
        });
      })
    );
  }
});

/**
 * MURCIA RESIDENCES — SERVICE WORKER (sw.js)
 *
 * HOW TO PUSH UPDATES TO EXISTING STAFF HOME SCREEN SHORTCUTS:
 * 1. Upload or commit your updated index.html to GitHub (sarazin-murcia/inspections).
 * 2. Bump APP_VERSION below (e.g. 'v4.1.0' -> 'v4.1.1') and commit sw.js.
 * 3. When staff open or switch back to the Murcia Home Screen app, it checks sw.js,
 *    detects the new APP_VERSION, purges older caches, fetches the fresh index.html
 *    bypassing browser HTTP cache, and reloads while keeping staff signed in.
 */

const APP_VERSION = 'v4.1.2';
const CACHE_NAME = 'murcia-portal-' + APP_VERSION;

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './murcia-icon-small.png?v=5'
];

// Install: fetch core shell files fresh from network and activate immediately
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      for (const url of CORE_ASSETS) {
        try {
          const freshReq = new Request(url, { cache: 'reload' });
          const resp = await fetch(freshReq);
          if (resp && resp.ok) {
            await cache.put(url, resp);
          }
        } catch (err) {
          // Ignore optional missing icon files so SW installation still succeeds
        }
      }
    })
  );
});

// Activate: remove older murcia-portal-* caches and take control of open clients
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith('murcia-portal-') && key !== CACHE_NAME)
          .map((oldKey) => caches.delete(oldKey))
      )
    ).then(() => self.clients.claim())
  );
});

// Respond to version badge queries and skipWaiting triggers from index.html
self.addEventListener('message', (event) => {
  if (!event.data) return;
  if (event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  if (event.data.type === 'GET_VERSION' && event.ports && event.ports[0]) {
    event.ports[0].postMessage({ version: APP_VERSION });
  }
});

// Fetch strategy:
// - Live Google Apps Script & Google Drive requests bypass Service Worker caching.
// - HTML navigation / index.html uses Network-First with offline cache fallback.
// - Same-origin static assets & Google Fonts use Cache with background refresh.
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Leave live Google Apps Script API and Google Drive floor plan calls untouched
  if (
    url.hostname.includes('script.google.com') ||
    url.hostname.includes('googleusercontent.com') ||
    url.hostname.includes('googleapis.com') ||
    url.hostname.includes('drive.google.com')
  ) {
    return;
  }

  // Network-First for HTML app shell
  const acceptHeader = req.headers.get('accept') || '';
  const isHtmlNav =
    req.mode === 'navigate' ||
    acceptHeader.includes('text/html') ||
    url.pathname.endsWith('/index.html') ||
    url.pathname.endsWith('/');

  if (isHtmlNav && url.origin === self.location.origin) {
    event.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then((networkResp) => {
          if (networkResp && networkResp.ok) {
            const copy = networkResp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return networkResp;
        })
        .catch(async () => {
          const cached = await caches.match(req);
          return cached || caches.match('./index.html') || caches.match('./');
        })
    );
    return;
  }

  // Static assets (manifest, icons) & Google Fonts -> Stale-While-Revalidate
  if (
    url.origin === self.location.origin ||
    url.hostname.includes('fonts.googleapis.com') ||
    url.hostname.includes('fonts.gstatic.com')
  ) {
    event.respondWith(
      caches.match(req).then((cachedResp) => {
        const networkFetch = fetch(req)
          .then((networkResp) => {
            if (networkResp && networkResp.ok) {
              const copy = networkResp.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
            }
            return networkResp;
          })
          .catch(() => cachedResp);
        return cachedResp || networkFetch;
      })
    );
  }
});

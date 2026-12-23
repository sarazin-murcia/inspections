const APP_VERSION = 'v4.1.0';
const CACHE_NAME = 'murcia-portal-' + APP_VERSION;

const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css?v=4.1.0',
  './app.js?v=4.1.0',
  './lots.js?v=4.1.0',
  './admin.js?v=4.1.0',
  './book.js?v=4.1.0',
  './inspect.js?v=4.1.0',
  './manifest.json',
  './murcia-icon-small.png?v=5'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      for (const url of CORE_ASSETS) {
        try {
          const resp = await fetch(new Request(url, { cache: 'reload' }));
          if (resp && resp.ok) await cache.put(url, resp);
        } catch (err) {}
      }
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('murcia-portal-') && k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (!event.data) return;
  if (event.data.type === 'SKIP_WAITING') self.skipWaiting();
  if (event.data.type === 'GET_VERSION' && event.ports && event.ports[0]) {
    event.ports[0].postMessage({ version: APP_VERSION });
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (
    url.hostname.includes('script.google.com') ||
    url.hostname.includes('googleusercontent.com') ||
    url.hostname.includes('googleapis.com') ||
    url.hostname.includes('drive.google.com')
  ) return;

  const acceptHeader = req.headers.get('accept') || '';
  const isHtmlNav = req.mode === 'navigate' || acceptHeader.includes('text/html') || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/');

  if (isHtmlNav && url.origin === self.location.origin) {
    event.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then((resp) => {
          if (resp && resp.ok) { const copy = resp.clone(); caches.open(CACHE_NAME).then((c) => c.put(req, copy)); }
          return resp;
        })
        .catch(async () => (await caches.match(req)) || (await caches.match('./index.html')) || (await caches.match('./')))
    );
    return;
  }

  if (url.origin === self.location.origin || url.hostname.includes('fonts.googleapis.com') || url.hostname.includes('fonts.gstatic.com')) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const net = fetch(req).then((resp) => {
          if (resp && resp.ok) { const copy = resp.clone(); caches.open(CACHE_NAME).then((c) => c.put(req, copy)); }
          return resp;
        }).catch(() => cached);
        return cached || net;
      })
    );
  }
});

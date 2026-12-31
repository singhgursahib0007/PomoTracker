// Offline support. Pages load from the network first so updates arrive, and fall back to the cache.
// Other projects can share this github.io origin, so only caches named "pomo-" are ever removed.
const CACHE = 'pomo-v1';
const FILES = ['./', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png'];

const FONT = 'https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wdth,wght,ROND@75..100,400..800,100&display=swap';

// Save the Latin font files too, so the app looks the same offline. If this fails, a system font is used.
async function saveFont(cache) {
  const res = await fetch(FONT);
  const css = await res.clone().text();
  await cache.put(FONT, res);
  await cache.addAll([...css.matchAll(/url\((https:[^)]+)\)/g)].map(m => m[1]).slice(-2));
}
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(FILES);
    await saveFont(c).catch(() => {});
    await self.skipWaiting();
  }));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('pomo-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const {request} = e;
  if (request.method !== 'GET') return;
  if (/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(request.url)) {
    e.respondWith(caches.open(CACHE).then(c => c.match(request.url)).then(hit => hit || fetch(request)));
    return;
  }
  if (!request.url.startsWith(self.registration.scope)) return;
  const key = request.mode === 'navigate' ? './' : request;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(request, {signal: AbortSignal.timeout(4000)});
      if (res.ok) await cache.put(key, res.clone());
      return res;
    } catch (err) {
      const hit = await cache.match(key);
      if (hit) return hit;
      throw err;
    }
  })());
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(all => {
    const open = all.find(c => c.url.startsWith(self.registration.scope));
    return open ? open.focus() : self.clients.openWindow('./');
  }));
});

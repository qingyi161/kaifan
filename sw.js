// 第一次打開時把整個程式存進手機或電腦，之後沒有網路也能開。
// 有新版本時先在背後抓好，下次打開就換上，所以網路再慢也不用等。
const NAME = 'kaifan-838e918ae2';
const FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-mask.png', 'icon-apple.png'];

addEventListener('install', e => e.waitUntil(
  caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => skipWaiting())));

addEventListener('activate', e => e.waitUntil(
  caches.keys().then(all => Promise.all(all.filter(n => n.startsWith('kaifan-') && n !== NAME).map(n => caches.delete(n)))).then(() => clients.claim())));

addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.open(NAME).then(c => c.match(r.mode === 'navigate' ? './' : r, { ignoreSearch: true })).then(hit => hit || fetch(r)));
});

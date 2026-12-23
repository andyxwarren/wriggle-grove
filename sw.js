// keeps a copy of the game on the device so it opens without the internet
const NAME = 'wriggle-grove-3ad5a038', FILES = ["./", "props.json", "props-worlds.json", "lib/three.module.js", "lib/three.core.js", "fonts/fonts.css", "manifest.json", "icon-180.png", "icon-192.png", "fonts/f0.woff2", "fonts/f1.woff2", "fonts/f2.woff2", "worlds/beach.jpg", "worlds/grove.jpg", "worlds/snow.jpg", "worlds/space.jpg", "worlds/sweets.jpg"];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil((async () => {
  const old = (await caches.keys()).filter(n => n.startsWith('wriggle-grove-') && n !== NAME);
  await Promise.all(old.map(n => caches.delete(n))); await self.clients.claim();
  if (old.includes('wriggle-grove-7086020c')) for (const c of await self.clients.matchAll({type: 'window'})) c.navigate(c.url).catch(() => {}); // the first release cannot refresh itself
})()));
self.addEventListener('fetch', e => { if (e.request.method === 'GET') e.respondWith(caches.open(NAME).then(c => c.match(e.request, {ignoreSearch: true})).then(r => r || fetch(e.request))); });

// keeps a copy of the game on the device so it opens without the internet
const NAME = 'wriggle-grove-7086020c', FILES = ["./", "props.json", "lib/three.module.js", "lib/three.core.js", "fonts/fonts.css", "manifest.json", "icon-180.png", "icon-192.png", "fonts/f0.woff2", "fonts/f1.woff2", "fonts/f2.woff2"];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('wriggle-grove-') && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method === 'GET') e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request))); });

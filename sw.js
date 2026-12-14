const CACHE = 'vmp-control-2026-12-14-visual-22';
const FITXERS = [
  './', './index.html', './estils.css?v=22', './infraccions.js', './app.js?v=22',
  './Guia_VMP_visual_v6.pdf', './Guia_operativa_VMP_SCT_2026.pdf',
  './escut-vmp.png', './icona-32.png', './icona-180.png', './icona-192.png',
  './icona-512.png', './manifest.webmanifest', './certificats-dgt.js', './cercador-dgt.js', './consulta-operativa.js?v=22'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FITXERS.map(fitxer => new Request(new URL(fitxer, self.registration.scope), { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('vmp-control-') && key !== CACHE).map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  const resource = new URL(request.url);
  if (request.mode === 'navigate') resource.search = '';
  event.respondWith(caches.open(CACHE).then(async cache => {
    if (request.mode === 'navigate' || /\.(js|css|html)$/.test(resource.pathname)) {
      try { const fresh = await fetch(request, {cache:'no-cache'}); if (fresh.ok) { try { await cache.put(resource.href, fresh.clone()); } catch (_) {} return fresh; } } catch (_) {}
    }
    const saved = await cache.match(resource.href);
    return saved || fetch(request);
  }));
});

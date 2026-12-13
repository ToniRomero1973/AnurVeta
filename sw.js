/* AnurVeta · treballador fora de línia (0.13).
   La pàgina es demana primer a la xarxa (perquè sempre tinguis la versió nova) i, si no hi ha connexió, es fa servir la desada.
   Les icones i el manifest es serveixen des de la memòria i s'actualitzen al darrere. */
const CACHE = 'anurveta-v1';
const FILES = ['./', './index.html', './manifest.webmanifest', './icona/icon-192.png', './icona/icon-512.png', './icona/apple-touch-icon.png', './icona/favicon-32.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const page = req.mode === 'navigate' || req.destination === 'document';
  if (page) {
    // la pàgina: xarxa primer; sense xarxa, la desada (sense el ?r= del repte, que la pàgina llegeix sola)
    e.respondWith(fetch(req).then(res => { const cp = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', cp)); return res; })
      .catch(() => caches.match('./index.html').then(r => r || caches.match('./'))));
    return;
  }
  // la resta: la desada, i s'actualitza al darrere
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(req, cp)); } return res; }).catch(() => hit);
    return hit || net;
  }));
});

// Menyimpan tampilan supaya aplikasi cepat terbuka. Versi terbaru selalu diutamakan. Data transaksi tidak pernah disimpan di sini.
const RUANG = 'jual', SIMPANAN = 'emangseger-' + RUANG + '-b8e425707083', BERKAS = ['./', 'manifest.webmanifest', 'ikon-192.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(SIMPANAN).then(c => c.addAll(BERKAS))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(k => Promise.all(k.filter(n => n.startsWith('emangseger-') && n !== SIMPANAN && n.startsWith('emangseger-uji-') === (RUANG === 'uji')).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => {
    if (r.ok) { const salin = r.clone(); e.waitUntil(caches.open(SIMPANAN).then(c => c.put(e.request, salin))); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || Response.error())));
});

/* Çevrimdışı çalışma: önce ağ (her zaman güncel sürüm), ağ yoksa önbellek. Sürüm ve dosya listesi derlemede doldurulur. */
const V = 'mektup-202612021117';
const FILES = ["./","app.js","apple-touch-icon.png","config.js","export.js","extra.js","fonts/amatic-sc-latin-400-normal.woff2","fonts/amatic-sc-latin-700-normal.woff2","fonts/amatic-sc-latin-ext-400-normal.woff2","fonts/amatic-sc-latin-ext-700-normal.woff2","fonts/caveat-latin-500-normal.woff2","fonts/caveat-latin-700-normal.woff2","fonts/caveat-latin-ext-500-normal.woff2","fonts/caveat-latin-ext-700-normal.woff2","fonts/comfortaa-latin-400-normal.woff2","fonts/comfortaa-latin-700-normal.woff2","fonts/comfortaa-latin-ext-400-normal.woff2","fonts/comfortaa-latin-ext-700-normal.woff2","fonts/cormorant-garamond-latin-400-normal.woff2","fonts/cormorant-garamond-latin-700-normal.woff2","fonts/cormorant-garamond-latin-ext-400-normal.woff2","fonts/cormorant-garamond-latin-ext-700-normal.woff2","fonts/courier-prime-latin-400-normal.woff2","fonts/courier-prime-latin-700-normal.woff2","fonts/courier-prime-latin-ext-400-normal.woff2","fonts/courier-prime-latin-ext-700-normal.woff2","fonts/dancing-script-latin-400-normal.woff2","fonts/dancing-script-latin-700-normal.woff2","fonts/dancing-script-latin-ext-400-normal.woff2","fonts/dancing-script-latin-ext-700-normal.woff2","fonts/great-vibes-latin-400-normal.woff2","fonts/great-vibes-latin-ext-400-normal.woff2","fonts/indie-flower-latin-400-normal.woff2","fonts/indie-flower-latin-ext-400-normal.woff2","fonts/kalam-latin-400-normal.woff2","fonts/kalam-latin-700-normal.woff2","fonts/kalam-latin-ext-400-normal.woff2","fonts/kalam-latin-ext-700-normal.woff2","fonts/lobster-latin-400-normal.woff2","fonts/lobster-latin-ext-400-normal.woff2","fonts/lora-latin-400-normal.woff2","fonts/lora-latin-700-normal.woff2","fonts/lora-latin-ext-400-normal.woff2","fonts/lora-latin-ext-700-normal.woff2","fonts/nunito-latin-400-normal.woff2","fonts/nunito-latin-700-normal.woff2","fonts/nunito-latin-ext-400-normal.woff2","fonts/nunito-latin-ext-700-normal.woff2","fonts/pacifico-latin-400-normal.woff2","fonts/pacifico-latin-ext-400-normal.woff2","fonts/parisienne-latin-400-normal.woff2","fonts/parisienne-latin-ext-400-normal.woff2","fonts/patrick-hand-latin-400-normal.woff2","fonts/patrick-hand-latin-ext-400-normal.woff2","fonts/playfair-display-latin-600-normal.woff2","fonts/playfair-display-latin-700-normal.woff2","fonts/playfair-display-latin-ext-600-normal.woff2","fonts/playfair-display-latin-ext-700-normal.woff2","fonts/shadows-into-light-latin-400-normal.woff2","fonts/shadows-into-light-latin-ext-400-normal.woff2","gifenc.js","gmail.js","gonder.css","html2canvas.min.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest","style.css","theme.js","ui.js"];
self.addEventListener('install', (e) => {
  // tek tek önbelleğe al: GitHub'a bir dosya eksik yüklenmişse (404) hepsi başarısız olmasın
  e.waitUntil(caches.open(V).then((c) => Promise.all(FILES.map((f) => c.add(new Request(f, { cache: 'reload' })).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(r, { cache: 'no-cache' }).then((res) => {
      if (res.ok) { const cp = res.clone(); caches.open(V).then((c) => c.put(r, cp)); }
      return res;
    }).catch(() => caches.match(r, { ignoreSearch: true }).then((m) => m || caches.match('./index.html', { ignoreSearch: true }) || caches.match('./')))
  );
});

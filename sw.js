// Immer zuerst aus dem Netz laden, der Speicher ist nur die Reserve ohne Verbindung
const CACHE = 'ctrl-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;   // Geräte-Befehle nie anfassen
  const key = url.origin + url.pathname;                                      // ohne ?p= speichern
  e.respondWith(fetch(e.request)
    .then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(key, copy)); } return r; })
    .catch(() => caches.match(key).then(r => r || Response.error())));
});

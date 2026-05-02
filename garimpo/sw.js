/* ============================================
   GARIMPO — Service Worker
   Habilita: cache offline + notificações push
   ============================================ */

const CACHE_NAME = 'garimpo-v1';
const ASSETS = ['/', '/index.html', '/src/styles.css', '/src/app.js', '/manifest.json'];

// Instala e faz cache dos arquivos principais
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

// Limpa caches antigos
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Serve do cache quando offline
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request))
  );
});

// ── Notificações Push ──────────────────────
self.addEventListener('push', (e) => {
  let data = { title: 'Garimpo', body: 'Nova promoção para você!', url: '/' };

  try { data = { ...data, ...e.data.json() }; } catch (_) {}

  e.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: '/public/icon-192.png',
      badge: '/public/badge-72.png',
      tag: 'garimpo-deal',
      renotify: true,
      data: { url: data.url },
      actions: [
        { action: 'view',    title: 'Ver oferta →' },
        { action: 'dismiss', title: 'Dispensar' },
      ],
    })
  );
});

// Ao clicar na notificação, abre o app
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  if (e.action === 'dismiss') return;

  const url = e.notification.data?.url || '/';
  e.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(windowClients => {
      const existing = windowClients.find(c => c.url === url && 'focus' in c);
      if (existing) return existing.focus();
      return clients.openWindow(url);
    })
  );
});

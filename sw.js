/* هتاف service worker: network-first, so the page is never stale; cache only for offline.
   v19: also receives goal alerts (web push) and shows them as notifications. */
const V = 'hatef-v104'; /* squad-bumped */; /* clean-bumped */; /* favnews-bumped */; /* watch-bumped */; /* favst-bumped */; /* mx-bumped */; /* fast-bumped */; /* espnnote-bumped */; /* rmscroll-bumped */; /* home-bumped */; /* scrollfx-bumped */; /* perf-bumped */; /* motion-bumped */; /* pred-bumped */;
const META = 'hf-meta';
const NTFY = 'https://ntfy.sh';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== V && k !== META).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(r => {
      const copy = r.clone();
      caches.open(V).then(c => c.put(req, copy)).catch(() => {});
      return r;
    }).catch(() => caches.match(req).then(m => m || caches.match('./')))
  );
});

/* re-register this phone with ntfy (keeps the subscription alive) */
async function refreshSub() {
  try {
    const sub = await self.registration.pushManager.getSubscription();
    if (!sub) return;
    const c = await caches.open(META);
    const r = await c.match('topics');
    const topics = r ? await r.json() : [];
    const j = sub.toJSON();
    await fetch(NTFY + '/v1/webpush', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ endpoint: j.endpoint, auth: j.keys.auth, p256dh: j.keys.p256dh, topics })
    });
  } catch (e) {}
}

self.addEventListener('push', e => {
  let d = null;
  try { d = e.data.json(); } catch (x) {}
  if (!d) return;
  if (d.event === 'subscription_expiring') { e.waitUntil(refreshSub()); return; }
  const m = d.message;
  if (d.event !== 'message' || !m || (m.event && m.event !== 'message')) return;
  e.waitUntil(self.registration.showNotification(m.title || 'هتاف', {
    body: m.message || '',
    tag: (m.tags && m.tags[0]) || m.id,
    icon: 'icon-192.png',
    badge: 'icon-192.png',
    lang: 'ar',
    dir: 'rtl',
    vibrate: [200, 100, 200],
    renotify: true,
    silent: false,
    data: { url: './' }
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) { if ('focus' in c) return c.focus(); }
    return self.clients.openWindow('./');
  }));
});

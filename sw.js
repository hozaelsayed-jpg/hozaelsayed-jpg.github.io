const CACHE_NAME = 'anwar-v40';
const CORE_ASSETS = [
    'index.html',
    'assets/css/style.css?v=40',
    'assets/js/cloud-config.js?v=40',
    'assets/js/data.js?v=40',
    'assets/js/i18n.js?v=40',
    'assets/js/cloud-sync.js?v=40',
    'assets/js/app.js?v=40',
    'assets/js/prayer-map.js?v=40',
    'assets/js/quran-reader.js?v=40',
    'assets/js/pdf-library.js?v=40',
    'assets/js/azkar-worship.js?v=40',
    'assets/js/learning-media.js?v=40',
    'assets/js/profiles-calendar.js?v=40',
    'assets/js/studio-share.js?v=40',
    'assets/js/tafsir-compare.js?v=40',
    'assets/fonts/Amiri-400.woff2',
    'assets/fonts/Amiri-700.woff2',
    'assets/fonts/Cairo-400.woff2',
    'assets/fonts/Cairo-700.woff2',
    'assets/fonts/ScheherazadeNew-400.woff2',
    'assets/fonts/ScheherazadeNew-700.woff2',
    'assets/fonts/ArefRuqaa-400.woff2',
    'assets/fonts/ReemKufi-600.woff2',
    'assets/data/shammarli-index.json',
    'assets/data/hisn-azkar.json',
    'assets/data/azkar-meanings.json',
    'assets/data/quran-uthmani.json',
    'assets/data/tafsir-muyassar.json',
    'assets/data/jalalayn.json',
    'assets/images/pattern.svg',
    'assets/images/logo.png',
    'assets/images/icon-192.png',
    'assets/images/icon-512.png',
    'assets/images/icon-maskable-512.png'
];

self.addEventListener('install', (e) => {
    self.skipWaiting();
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) =>
            Promise.allSettled(CORE_ASSETS.map((url) => cache.add(url)))
        )
    );
});

self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (e) => {
    if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin) || e.request.url.includes('.pdf') || e.request.headers.has('range')) return;
    // Network-first for app shell & JSON assets so updates apply immediately, falling back to cache offline
    e.respondWith(
        fetch(e.request)
            .then((networkRes) => {
                if (networkRes && networkRes.status === 200 && e.request.url.startsWith(self.location.origin) && !e.request.url.endsWith('.pdf')) {
                    const copy = networkRes.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
                }
                return networkRes;
            })
            .catch(() => caches.match(e.request, { ignoreSearch: true }))
    );
});

self.addEventListener('push', (event) => {
    let payload = {};
    try {
        payload = event.data ? event.data.json() : {};
    } catch {
        payload = { notification: { title: 'أنوار الفرقان', body: event.data ? event.data.text() : '' } };
    }
    const notif = payload.notification || payload.data || {};
    const title = notif.title || 'أنوار الفرقان';
    event.waitUntil(
        self.registration.showNotification(title, {
            body: notif.body || 'تذكير بالصلاة والأذكار اليومية',
            icon: notif.icon || 'assets/images/logo.png',
            badge: 'assets/images/logo.png',
            dir: 'rtl',
            lang: 'ar',
            data: { url: (payload.data && payload.data.url) || './#home' }
        })
    );
});

self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    const targetUrl = (event.notification.data && event.notification.data.url) || './#home';
    event.waitUntil(
        clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
            for (const c of list) {
                if ('focus' in c) {
                    c.focus();
                    if ('navigate' in c) c.navigate(targetUrl).catch(() => {});
                    return;
                }
            }
            return clients.openWindow(targetUrl);
        })
    );
});

/* Anwar Al-Furqan — Background Web Push Handler (Firebase FCM + Standard Web Push) */
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');

if (typeof firebase !== 'undefined' && !firebase.apps.length) {
    firebase.initializeApp({
        apiKey: 'AIzaSyAXTXrRj19kDvG9f5l0Zy90CyykUGkjgWw',
        authDomain: 'anwaralfurqan-b86d5.firebaseapp.com',
        projectId: 'anwaralfurqan-b86d5',
        storageBucket: 'anwaralfurqan-b86d5.firebasestorage.app',
        messagingSenderId: '401218776174',
        appId: '1:401218776174:web:99addf32acc453c0b94a7f'
    });
}

try {
    if (typeof firebase !== 'undefined' && firebase.messaging) {
        const messaging = firebase.messaging();
        messaging.onBackgroundMessage((payload) => {
            const notif = (payload && (payload.notification || payload.data)) || {};
            const title = notif.title || 'أنوار الفرقان';
            return self.registration.showNotification(title, {
                body: notif.body || 'تذكير بالصلاة والأذكار اليومية',
                icon: notif.icon || 'assets/images/logo.png',
                badge: 'assets/images/logo.png',
                dir: 'rtl',
                lang: 'ar',
                data: { url: (payload && payload.data && payload.data.url) || './#home' }
            });
        });
    }
} catch {
    // Generic push fallback below handles payloads cleanly
}

self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    const targetUrl = (event.notification.data && event.notification.data.url) || './#home';
    event.waitUntil(
        clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windowClients) => {
            for (const client of windowClients) {
                if ('focus' in client) {
                    client.focus();
                    if ('navigate' in client) client.navigate(targetUrl).catch(() => {});
                    return;
                }
            }
            return clients.openWindow(targetUrl);
        })
    );
});

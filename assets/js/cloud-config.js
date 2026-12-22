/* ============================================================
   Anwar Al-Furqan — Cloud & CDN Configuration
   يمكنك وضع مفاتيح مشروع Firebase ورابط Cloudflare R2 هنا مباشرة
   أو إدخالها وحفظها من داخل نافذة "الحساب والسحابة" في الموقع.
   ============================================================ */
(function () {
    const DEFAULT_CLOUD_CONFIG = {
        firebase: {
            apiKey: 'AIzaSyAXTXrRj19kDvG9f5l0Zy90CyykUGkjgWw',
            authDomain: 'anwaralfurqan-b86d5.firebaseapp.com',
            projectId: 'anwaralfurqan-b86d5',
            storageBucket: 'anwaralfurqan-b86d5.firebasestorage.app',
            messagingSenderId: '401218776174',
            appId: '1:401218776174:web:99addf32acc453c0b94a7f',
            vapidKey: 'BIK97FQLYb3bgC1LNXvMr_np2ZEo89eppLYtSkreOdHUpEEVSJDp0cktARwP7kDdZntMeUpIU3H8b0jcKqwpb60'
        },
        r2BaseUrl: 'https://hozaelsayed-jpg.github.io/anwar-books'
    };

    let savedOverride = null;
    try {
        const raw = localStorage.getItem('anwar_cloud_config_v1');
        if (raw) savedOverride = JSON.parse(raw);
    } catch {
        savedOverride = null;
    }

    const fb = Object.assign({}, DEFAULT_CLOUD_CONFIG.firebase);
    if (savedOverride && savedOverride.firebase && typeof savedOverride.firebase === 'object') {
        Object.entries(savedOverride.firebase).forEach(([k, v]) => {
            if (typeof v === 'string' && v.trim()) fb[k] = v.trim();
        });
    }
    const r2BaseUrl = String((savedOverride && savedOverride.r2BaseUrl) || DEFAULT_CLOUD_CONFIG.r2BaseUrl || '').replace(/\/+$/, '');

    window.ANWAR_CLOUD_CONFIG = {
        firebase: fb,
        r2BaseUrl
    };
})();

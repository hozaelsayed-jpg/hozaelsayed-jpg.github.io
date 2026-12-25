/* ============================================================
   Anwar Al-Furqan — Offline Engine, Firebase Cloud Sync,
   Background Web Push (FCM), and Cloudflare R2 CDN Routing
   ============================================================ */

/* ---------- 1. Offline Complete Quran & Tafsir Engine ---------- */
const OfflineQuran = (() => {
    let quranCache = null;
    let quranPromise = null;
    let muyassarCache = null;
    let muyassarPromise = null;

    function normalizeArabicForSearch(str) {
        return String(str || '')
            .replace(/[\u0640\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
            .replace(/[أإآٱ]/g, 'ا')
            .replace(/ى/g, 'ي')
            .replace(/ة/g, 'ه')
            .replace(/[^\u0621-\u064A0-9\s]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    async function getQuranData() {
        if (quranCache) return quranCache;
        if (!quranPromise) {
            quranPromise = fetch('assets/data/quran-uthmani.json')
                .then(r => (r.ok ? r.json() : null))
                .then(data => {
                    if (Array.isArray(data) && data.length === 114) {
                        quranCache = data;
                        return data;
                    }
                    return null;
                })
                .catch(() => null)
                .finally(() => { quranPromise = null; });
        }
        return quranPromise;
    }

    async function getMuyassarData() {
        if (muyassarCache) return muyassarCache;
        if (!muyassarPromise) {
            muyassarPromise = fetch('assets/data/tafsir-muyassar.json')
                .then(r => (r.ok ? r.json() : null))
                .then(data => {
                    if (Array.isArray(data) && data.length === 114) {
                        muyassarCache = data;
                        return data;
                    }
                    return null;
                })
                .catch(() => null)
                .finally(() => { muyassarPromise = null; });
        }
        return muyassarPromise;
    }

    function mapAyahRecord(s, a) {
        return {
            number: a.n,
            numberInSurah: a.i,
            text: a.t,
            juz: a.j,
            page: a.p,
            hizbQuarter: a.h,
            sajda: a.s,
            surah: { number: s.n, name: s.name, englishName: s.en, revelationType: s.rev }
        };
    }

    async function getReaderSlice(mode, param, includeSpreadNextPage = false) {
        const quran = await getQuranData();
        if (!quran) return null;
        const p = Number(param) || 1;
        const out = [];

        if (mode === 'surah') {
            const s = quran[p - 1];
            if (!s) return null;
            for (const a of s.ayahs) out.push(mapAyahRecord(s, a));
            return out;
        }

        if (mode === 'juz') {
            for (const s of quran) {
                for (const a of s.ayahs) {
                    if (a.j === p) out.push(mapAyahRecord(s, a));
                }
            }
            return out;
        }

        if (mode === 'page') {
            const targetPages = includeSpreadNextPage && p < 604 ? [p, p + 1] : [p];
            for (const pg of targetPages) {
                for (const s of quran) {
                    for (const a of s.ayahs) {
                        if (a.p === pg) out.push(mapAyahRecord(s, a));
                    }
                }
            }
            return out;
        }

        return null;
    }

    async function getRandomAyah(minLength = 48) {
        const quran = await getQuranData();
        if (!quran) return null;
        const flat = [];
        for (const s of quran) {
            for (const a of s.ayahs) {
                if (a.t.length >= minLength) flat.push(mapAyahRecord(s, a));
            }
        }
        if (!flat.length) return null;
        return flat[Math.floor(Math.random() * flat.length)];
    }

    async function getMuyassarText(surahNum, ayahNum) {
        const data = await getMuyassarData();
        if (!data || !data[surahNum - 1]) return null;
        return data[surahNum - 1][ayahNum - 1] || null;
    }

    async function search(query) {
        const quran = await getQuranData();
        if (!quran) return null;
        const normQ = normalizeArabicForSearch(query);
        if (!normQ) return { count: 0, matches: [] };
        const matches = [];
        for (const s of quran) {
            for (const a of s.ayahs) {
                if (normalizeArabicForSearch(a.t).includes(normQ)) {
                    matches.push({
                        number: a.n,
                        numberInSurah: a.i,
                        text: a.t,
                        surah: { number: s.n, name: s.name }
                    });
                }
            }
        }
        return { count: matches.length, matches };
    }

    return {
        getQuranData,
        getMuyassarData,
        getReaderSlice,
        getRandomAyah,
        getMuyassarText,
        search
    };
})();

const OFFLINE_DATA_ASSETS = [
    'index.html',
    'assets/data/quran-uthmani.json',
    'assets/data/tafsir-muyassar.json',
    'assets/data/jalalayn.json',
    'assets/data/hisn-azkar.json',
    'assets/data/azkar-meanings.json'
];

async function checkOfflineBundleStatus() {
    if (!('caches' in window)) return { supported: false, cached: 0, total: OFFLINE_DATA_ASSETS.length };
    try {
        const keys = await caches.keys();
        const activeName = keys.find(k => k.startsWith('anwar-')) || 'anwar-v43';
        const cache = await caches.open(activeName);
        let cached = 0;
        for (const url of OFFLINE_DATA_ASSETS) {
            const match = await cache.match(url, { ignoreSearch: true });
            if (match) cached++;
        }
        return { supported: true, cached, total: OFFLINE_DATA_ASSETS.length, ready: cached >= OFFLINE_DATA_ASSETS.length };
    } catch {
        return { supported: false, cached: 0, total: OFFLINE_DATA_ASSETS.length };
    }
}

async function installOfflineBundle() {
    const statusEl = document.getElementById('offlineInstallStatus');
    const badgeEl = document.getElementById('offlineHeaderBadge');
    if (statusEl) statusEl.textContent = '⏳ جاري تنزيل وحفظ المصحف والتفاسير والأذكار للعمل بدون إنترنت...';

    try {
        await Promise.all([OfflineQuran.getQuranData(), OfflineQuran.getMuyassarData()]);
        if ('caches' in window) {
            const keys = await caches.keys();
            const targetCache = keys.find(k => k.startsWith('anwar-')) || 'anwar-v43';
            const cache = await caches.open(targetCache);
            let done = 0;
            for (const asset of OFFLINE_DATA_ASSETS) {
                const res = await fetch(asset);
                if (res && res.ok) {
                    await cache.put(asset, res.clone());
                    done++;
                    if (statusEl) statusEl.textContent = `📥 تم حفظ ${done} / ${OFFLINE_DATA_ASSETS.length} حزم بيانات للعمل بدون إنترنت...`;
                }
            }
        }
        if (statusEl) statusEl.textContent = '✅ اكتمل الحفظ! القرآن كاملاً (6,236 آية) والتفسير الميسر والجلالين والأذكار تعمل الآن بدون إنترنت.';
        if (badgeEl) {
            badgeEl.textContent = '🟢 جاهز بدون نت';
            badgeEl.style.color = '#4ade80';
        }
        refreshOfflineStatusUI();
    } catch {
        if (statusEl) statusEl.textContent = '⚠️ حدث خطأ أثناء تنزيل بعض الملفات. تأكد من الاتصال ثم أعد المحاولة.';
    }
}

async function refreshOfflineStatusUI() {
    const st = await checkOfflineBundleStatus();
    const label = document.getElementById('offlineStatusSummary');
    const badgeEl = document.getElementById('offlineHeaderBadge');
    if (label) {
        if (!st.supported) label.textContent = 'المتصفح لا يدعم التخزين المتقدم (Cache API).';
        else if (st.ready) label.textContent = `🟢 جاهز 100% بدون إنترنت (${st.cached}/${st.total} حزم: القرآن، الميسر، الجلالين، الأذكار).`;
        else label.textContent = `🟡 محفوظ ${st.cached} من ${st.total} حزم — اضغط زر التثبيت أدناه لإكمال العمل بدون نت.`;
    }
    if (badgeEl && st.supported) {
        badgeEl.textContent = st.ready ? '🟢 وضع الأوفلاين جاهز' : `🟡 أوفلاين (${st.cached}/${st.total})`;
    }
}

/* ---------- 2. Cloudflare R2 CDN Resolver for Large PDFs ---------- */
function getR2BaseUrl() {
    const cfg = window.ANWAR_CLOUD_CONFIG || {};
    return String(cfg.r2BaseUrl || '').replace(/\/+$/, '');
}

function resolveBookPdfUrl(bookId, vol = 1) {
    const base = getR2BaseUrl();
    if (!base) return null;
    if (bookId === 'tabari') return `${base}/tabari/tabari-${String(vol).padStart(2, '0')}.pdf`;
    const fileMap = {
        saudi: `${base}/saudi-mushaf.pdf`,
        shammarli: `${base}/shammarli.pdf`,
        jalalayn: `${base}/jalalayn.pdf`,
        'ibn-kathir': `${base}/ibn-kathir.pdf`,
        'hisn-muslim': `${base}/hisn-muslim.pdf`,
        bukhari: `${base}/hadith/bukhari.pdf`,
        muslim: `${base}/hadith/muslim.pdf`,
        abudawud: `${base}/hadith/abudawud.pdf`,
        tirmidhi: `${base}/hadith/tirmidhi.pdf`,
        nasai: `${base}/hadith/nasai.pdf`,
        ibnmajah: `${base}/hadith/ibnmajah.pdf`
    };
    return fileMap[bookId] || null;
}

/* ---------- 3. Firebase Auth + Firestore Sync + FCM Background Push ---------- */
const CloudSync = (() => {
    let sdkPromise = null;
    let initialized = false;
    let auth = null;
    let db = null;
    let messaging = null;
    let currentUser = null;
    let unsubscribeSnapshot = null;
    let syncDebounceId = null;
    let suppressNextPush = false;
    let lastPushedHash = '';
    let hasPendingDirtyPush = false;

    function simpleHash(str) {
        let h = 5381;
        for (let i = 0; i < str.length; i++) {
            h = ((h << 5) + h) ^ str.charCodeAt(i);
        }
        return String(h >>> 0);
    }

    function mergeJsonObjectKey(localRaw, remoteRaw) {
        try {
            const l = localRaw ? JSON.parse(localRaw) : {};
            const r = remoteRaw ? JSON.parse(remoteRaw) : {};
            if (Array.isArray(l) || Array.isArray(r)) {
                const la = Array.isArray(l) ? l : [];
                const ra = Array.isArray(r) ? r : [];
                return JSON.stringify([...new Set([...la, ...ra])]);
            }
            if (l && typeof l === 'object' && r && typeof r === 'object') {
                return JSON.stringify(Object.assign({}, r, l));
            }
        } catch { /* fall back to remote */ }
        return remoteRaw || localRaw;
    }

    function mergeLocalWithRemoteSnapshot(remoteSnap) {
        if (!remoteSnap || typeof remoteSnap !== 'object') return remoteSnap;
        const merged = Object.assign({}, remoteSnap);
        const unionMapKeys = ['anwar_habitLogs', 'anwar_azkarLogs', 'anwar_accHistory', 'anwar_hifzMemorized'];
        unionMapKeys.forEach(k => {
            const localVal = localStorage.getItem(k);
            if (localVal && remoteSnap[k]) merged[k] = mergeJsonObjectKey(localVal, remoteSnap[k]);
        });
        try {
            const lk = JSON.parse(localStorage.getItem('anwar_khatma') || '{}');
            const rk = JSON.parse(remoteSnap.anwar_khatma || '{}');
            if ((lk.pagesRead || 0) > (rk.pagesRead || 0)) merged.anwar_khatma = JSON.stringify(lk);
        } catch { /* ignore */ }
        return merged;
    }

    function getFirebaseConfig() {
        return (window.ANWAR_CLOUD_CONFIG && window.ANWAR_CLOUD_CONFIG.firebase) || {};
    }

    function isFirebaseConfigured() {
        const c = getFirebaseConfig();
        return Boolean(c && c.apiKey && c.projectId && c.appId);
    }

    function loadScript(src) {
        return new Promise((resolve, reject) => {
            if (document.querySelector(`script[src="${src}"]`)) return resolve();
            const s = document.createElement('script');
            s.src = src;
            s.async = true;
            s.onload = resolve;
            s.onerror = () => reject(new Error('Failed to load ' + src));
            document.head.appendChild(s);
        });
    }

    async function ensureSDK() {
        if (!isFirebaseConfigured()) return false;
        if (initialized) return true;
        if (!sdkPromise) {
            sdkPromise = (async () => {
                const ver = '10.14.1';
                await loadScript(`https://www.gstatic.com/firebasejs/${ver}/firebase-app-compat.js`);
                await loadScript(`https://www.gstatic.com/firebasejs/${ver}/firebase-auth-compat.js`);
                await loadScript(`https://www.gstatic.com/firebasejs/${ver}/firebase-firestore-compat.js`);
                await loadScript(`https://www.gstatic.com/firebasejs/${ver}/firebase-messaging-compat.js`).catch(() => {});

                const cfg = getFirebaseConfig();
                if (!firebase.apps.length) {
                    firebase.initializeApp({
                        apiKey: cfg.apiKey,
                        authDomain: cfg.authDomain || `${cfg.projectId}.firebaseapp.com`,
                        projectId: cfg.projectId,
                        storageBucket: cfg.storageBucket || `${cfg.projectId}.appspot.com`,
                        messagingSenderId: cfg.messagingSenderId || '',
                        appId: cfg.appId
                    });
                }
                auth = firebase.auth();
                db = firebase.firestore();
                try {
                    if (firebase.messaging && firebase.messaging.isSupported && firebase.messaging.isSupported()) {
                        messaging = firebase.messaging();
                    }
                } catch {
                    messaging = null;
                }
                initialized = true;

                auth.onAuthStateChanged((user) => {
                    currentUser = user || null;
                    if (unsubscribeSnapshot) { unsubscribeSnapshot(); unsubscribeSnapshot = null; }
                    if (currentUser) {
                        attachRealtimeSync(currentUser.uid);
                    }
                    refreshCloudUI();
                });
                return true;
            })();
        }
        return sdkPromise;
    }

    function buildSyncPayload() {
        const snap = typeof collectCurrentAnwarSnapshot === 'function' ? collectCurrentAnwarSnapshot() : {};
        return {
            snapshot: snap,
            snapHash: simpleHash(JSON.stringify(snap)),
            meta: {
                clientUpdatedAt: Date.now(),
                location: (typeof State !== 'undefined' && State.location) ? State.location : null
            },
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        };
    }

    function applyCloudSnapshot(snap, shouldUnionMerge = false) {
        if (!snap || typeof snap !== 'object') return;
        const finalSnap = shouldUnionMerge ? mergeLocalWithRemoteSnapshot(snap) : snap;
        suppressNextPush = true;
        try {
            Object.entries(finalSnap).forEach(([k, v]) => {
                if (typeof k === 'string' && k.startsWith('anwar_') && k !== 'anwar_cloud_config_v1') {
                    localStorage.setItem(k, String(v));
                }
            });
            lastPushedHash = simpleHash(JSON.stringify(finalSnap));
            if (typeof hydrateStateFromStorage === 'function') hydrateStateFromStorage();
            if (typeof renderAll === 'function') renderAll();
            if (typeof startPrayerCountdown === 'function') startPrayerCountdown();
        } finally {
            setTimeout(() => { suppressNextPush = false; }, 1200);
        }
    }

    function attachRealtimeSync(uid) {
        if (!db || !uid) return;
        const docRef = db.collection('users').doc(uid).collection('anwar_sync').doc('state');
        unsubscribeSnapshot = docRef.onSnapshot((doc) => {
            if (!doc.exists) {
                pushNow(true).catch(() => {});
                return;
            }
            const data = doc.data();
            const localSyncTs = parseInt(localStorage.getItem('anwar_last_cloud_ts') || '0', 10);
            const remoteTs = data?.meta?.clientUpdatedAt || 0;
            if (data && data.snapshot && remoteTs > localSyncTs) {
                const isFirstDeviceSync = localSyncTs === 0;
                localStorage.setItem('anwar_last_cloud_ts', String(remoteTs));
                applyCloudSnapshot(data.snapshot, isFirstDeviceSync);
                if (isFirstDeviceSync) pushNow(true).catch(() => {});
                setCloudMsg('☁️ تم جلب ومزامنة أحدث التقدم من السحابة بنجاح.');
            }
            refreshCloudUI();
        }, () => {});
    }

    async function pushNow(force = false) {
        if (!currentUser || !db) return false;
        const payload = buildSyncPayload();
        if (!force && payload.snapHash && payload.snapHash === lastPushedHash) {
            hasPendingDirtyPush = false;
            return true;
        }
        hasPendingDirtyPush = false;
        lastPushedHash = payload.snapHash;
        localStorage.setItem('anwar_last_cloud_ts', String(payload.meta.clientUpdatedAt));
        await db.collection('users').doc(currentUser.uid).collection('anwar_sync').doc('state').set(payload, { merge: true });
        await syncPushPrefsIfActive();
        setCloudMsg('☁️ تم حفظ التقدم على السحابة بنجاح.');
        refreshCloudUI();
        return true;
    }

    async function syncPushPrefsIfActive() {
        const token = localStorage.getItem('anwar_fcm_token');
        if (!token || !db) return;
        const subId = currentUser ? currentUser.uid : token.slice(0, 24);
        await db.collection('push_subscribers').doc(subId).set({
            token,
            uid: currentUser ? currentUser.uid : null,
            location: (typeof State !== 'undefined' && State.location) ? State.location : null,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Africa/Cairo',
            adhanEnabled: Boolean(State?.adhanEnabled),
            azkarAlertsEnabled: Boolean(State?.azkarAlertsEnabled),
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true }).catch(() => {});
    }

    function scheduleAutoPush() {
        if (suppressNextPush || !currentUser || !db) return;
        hasPendingDirtyPush = true;
        clearTimeout(syncDebounceId);
        // 5-second debounce + content hash prevents burning Spark's 20k daily writes limit
        syncDebounceId = setTimeout(() => {
            pushNow(false).catch(() => {});
        }, 5000);
    }

    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden' && hasPendingDirtyPush && currentUser && db) {
            pushNow(false).catch(() => {});
        }
    });

    async function pullNow() {
        if (!currentUser || !db) return false;
        const doc = await db.collection('users').doc(currentUser.uid).collection('anwar_sync').doc('state').get();
        if (doc.exists && doc.data()?.snapshot) {
            const data = doc.data();
            if (data.meta?.clientUpdatedAt) localStorage.setItem('anwar_last_cloud_ts', String(data.meta.clientUpdatedAt));
            applyCloudSnapshot(data.snapshot);
            setCloudMsg('✅ تمت المزامنة واسترجاع بياناتك من السحابة.');
            return true;
        }
        setCloudMsg('لا توجد نسخة سحابية سابقة بعد — سيتم رفع تقدمك الحالي.');
        await pushNow();
        return true;
    }

    async function signInGoogle() {
        if (!await ensureSDK()) {
            openCloudSetupModal();
            setCloudMsg('يرجى إضافة بيانات مشروع Firebase أولاً لتفعيل تسجيل الدخول بـ Google.', true);
            return;
        }
        try {
            const provider = new firebase.auth.GoogleAuthProvider();
            await auth.signInWithPopup(provider);
            setCloudMsg('✅ تم تسجيل الدخول بحساب Google بنجاح.');
        } catch (err) {
            if (err && (err.code === 'auth/popup-blocked' || err.code === 'auth/operation-not-supported-in-this-browser')) {
                try {
                    await auth.signInWithRedirect(new firebase.auth.GoogleAuthProvider());
                    return;
                } catch (redirectErr) {
                    console.warn('Redirect sign-in unavailable:', redirectErr && redirectErr.message);
                }
            }
            setCloudMsg(`تعذر تسجيل الدخول: ${err.message || err.code || ''}`, true);
        }
    }

    async function signInEmail(email, pass, isRegister = false) {
        if (!await ensureSDK()) {
            openCloudSetupModal();
            setCloudMsg('يرجى إضافة بيانات مشروع Firebase أولاً.', true);
            return;
        }
        try {
            if (isRegister) await auth.createUserWithEmailAndPassword(email, pass);
            else await auth.signInWithEmailAndPassword(email, pass);
            setCloudMsg('✅ تم تسجيل الدخول وتفعيل المزامنة السحابية.');
        } catch (err) {
            setCloudMsg(`تعذر الدخول: ${err.message || err.code || ''}`, true);
        }
    }

    async function signOut() {
        if (!auth) return;
        await auth.signOut();
        setCloudMsg('تم تسجيل الخروج من السحابة (تقدمك محفوظ محلياً).');
        refreshCloudUI();
    }

    async function enableWebPush() {
        if (!('Notification' in window)) {
            setCloudMsg('المتصفح لا يدعم إشعارات الدفع (Notifications API).', true);
            return;
        }
        const perm = await Notification.requestPermission();
        if (perm !== 'granted') {
            setCloudMsg('تم رفض إذن الإشعارات من المتصفح.', true);
            refreshCloudUI();
            return;
        }

        if (!isFirebaseConfigured()) {
            setCloudMsg('✅ تم تفعيل الإشعارات المحلية في المتصفح. لإرسال تنبيهات عند إغلاق الموقع (FCM)، أضف مفاتيح Firebase + VAPID Key.', false);
            refreshCloudUI();
            return;
        }

        try {
            await ensureSDK();
            const cfg = getFirebaseConfig();
            const swReg = await navigator.serviceWorker.register('firebase-messaging-sw.js');
            if (!messaging) {
                setCloudMsg('⚠️ المتصفح لا يدعم FCM Push حالياً، وسيعمل التنبيه عند فتح التطبيق.', true);
                return;
            }
            const tokenOpts = { serviceWorkerRegistration: swReg };
            if (cfg.vapidKey) tokenOpts.vapidKey = cfg.vapidKey;
            const token = await messaging.getToken(tokenOpts);
            if (token && db) {
                localStorage.setItem('anwar_fcm_token', token);
                const subId = currentUser ? currentUser.uid : token.slice(0, 24);
                await db.collection('push_subscribers').doc(subId).set({
                    token,
                    uid: currentUser ? currentUser.uid : null,
                    location: (typeof State !== 'undefined' && State.location) ? State.location : null,
                    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Africa/Cairo',
                    adhanEnabled: Boolean(State?.adhanEnabled),
                    azkarAlertsEnabled: Boolean(State?.azkarAlertsEnabled),
                    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                }, { merge: true });
                setCloudMsg('🔔 تم تفعيل إشعارات الخلفية (Web Push FCM) بنجاح حتى عند إغلاق الموقع!');
            } else {
                setCloudMsg('⚠️ أدخل VAPID Key في إعدادات Firebase لاستخراج توكن الإشعارات.', true);
            }
        } catch (err) {
            setCloudMsg(`⚠️ تعذر استخراج توكن FCM: ${err.message || err.code || ''}`, true);
        }
        refreshCloudUI();
    }

    function setCloudMsg(text, isErr = false) {
        const els = ['cloudAuthStatusMsg', 'cloudSetupSaveMsg'];
        els.forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                el.textContent = text || '';
                el.style.color = isErr ? '#f87171' : 'var(--text-dim)';
            }
        });
    }

    function refreshCloudUI() {
        const box = document.getElementById('cloudAccountCard');
        const badge = document.getElementById('cloudHeaderBadge');
        if (badge) {
            if (currentUser) badge.textContent = `☁️ متصل: ${currentUser.displayName || currentUser.email}`;
            else if (isFirebaseConfigured()) badge.textContent = '☁️ Firebase جاهز (غير مسجّل)';
            else badge.textContent = '☁️ بانتظار ربط Firebase';
        }
        if (box) {
            if (!isFirebaseConfigured()) {
                box.innerHTML = `
                    <p class="dim" style="font-size:0.84rem; margin:0 0 10px;">لتفعيل تسجيل الدخول بـ Google أو البريد والمزامنة اللحظية بين الهاتف والكمبيوتر وإشعارات الخلفية FCM، اربط مشروع Firebase المجاني:</p>
                    <button type="button" class="btn-gold" style="width:100%;" onclick="openCloudSetupModal()">⚙️ ربط إعدادات Firebase واستضافة الكتب</button>
                `;
            } else if (!currentUser) {
                box.innerHTML = `
                    <div style="display:flex; flex-direction:column; gap:8px;">
                        <button type="button" class="btn-gold" onclick="CloudSync.signInGoogle()">🔵 تسجيل الدخول بحساب Google</button>
                        <div style="display:flex; flex-wrap:wrap; gap:6px;">
                            <input type="email" id="cloudEmailInput" class="form-input" style="flex:1; min-width:150px;" placeholder="البريد الإلكتروني">
                            <input type="password" id="cloudPassInput" class="form-input" style="flex:1; min-width:120px;" placeholder="كلمة المرور">
                        </div>
                        <div style="display:flex; gap:8px; flex-wrap:wrap;">
                            <button type="button" class="btn-ghost" style="flex:1;" onclick="submitCloudEmailAuth(false)">دخول بالبريد</button>
                            <button type="button" class="btn-ghost" style="flex:1;" onclick="submitCloudEmailAuth(true)">إنشاء حساب سحابي</button>
                        </div>
                    </div>
                `;
            } else {
                box.innerHTML = `
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
                        <div>
                            <div class="gold-text" style="font-weight:800;">✅ متصل: ${escapeHtml(currentUser.displayName || currentUser.email || '')}</div>
                            <div class="dim" style="font-size:0.76rem;">تتم المزامنة التلقائية عبر الأجهزة</div>
                        </div>
                        <button type="button" class="btn-ghost" style="padding:6px 12px; font-size:0.8rem;" onclick="CloudSync.signOut()">تسجيل الخروج</button>
                    </div>
                    <div style="display:flex; gap:8px; flex-wrap:wrap;">
                        <button type="button" class="btn-gold" style="flex:1; font-size:0.84rem;" onclick="CloudSync.pushNow()">☁️ رفع التقدم الآن</button>
                        <button type="button" class="btn-ghost" style="flex:1; font-size:0.84rem;" onclick="CloudSync.pullNow()">⬇️ استرجاع من السحابة</button>
                    </div>
                `;
            }
        }

        const pushBtn = document.getElementById('webPushStatusLabel');
        if (pushBtn) {
            const perm = ('Notification' in window) ? Notification.permission : 'unsupported';
            const hasFcm = Boolean(localStorage.getItem('anwar_fcm_token'));
            if (hasFcm && perm === 'granted') pushBtn.textContent = '🔔 إشعارات الخلفية (FCM): مفعّلة بالكامل';
            else if (perm === 'granted') pushBtn.textContent = '🔔 الإذن ممنوح (اضغط لربط توكن FCM)';
            else if (perm === 'denied') pushBtn.textContent = '🚫 تم حظر الإشعارات من إعدادات المتصفح';
            else pushBtn.textContent = '🔕 إشعارات الخلفية عند إغلاق الموقع: غير مفعّلة';
        }

        const r2Lbl = document.getElementById('r2CdnStatusLabel');
        if (r2Lbl) {
            const r2 = getR2BaseUrl();
            r2Lbl.textContent = r2 ? `🟢 متصل بخادم الكتب السريع: ${r2}` : '🟡 غير مربوط باستضافة خارجية بعد (يعمل عبر الملفات المحلية و Archive.org)';
        }
    }

    async function init() {
        refreshOfflineStatusUI();
        refreshCloudUI();
        if (isFirebaseConfigured()) {
            await ensureSDK();
        }
    }

    return {
        init,
        ensureSDK,
        isFirebaseConfigured,
        signInGoogle,
        signInEmail,
        signOut,
        pushNow,
        pullNow,
        scheduleAutoPush,
        enableWebPush,
        refreshCloudUI,
        getCurrentUser: () => currentUser
    };
})();

function submitCloudEmailAuth(isRegister) {
    const email = (document.getElementById('cloudEmailInput')?.value || '').trim();
    const pass = (document.getElementById('cloudPassInput')?.value || '').trim();
    if (!email || pass.length < 6) {
        const msg = document.getElementById('cloudAuthStatusMsg');
        if (msg) {
            msg.textContent = 'يرجى إدخال بريد إلكتروني صحيح وكلمة مرور لا تقل عن 6 أحرف.';
            msg.style.color = '#f87171';
        }
        return;
    }
    CloudSync.signInEmail(email, pass, isRegister);
}

function openCloudSetupModal() {
    const cfg = window.ANWAR_CLOUD_CONFIG || { firebase: {}, r2BaseUrl: '' };
    const fbJsonEl = document.getElementById('cloudFirebaseJsonInput');
    const vapidEl = document.getElementById('cloudVapidKeyInput');
    const r2El = document.getElementById('cloudR2UrlInput');
    if (fbJsonEl) {
        const { apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId } = cfg.firebase || {};
        fbJsonEl.value = projectId ? JSON.stringify({ apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId }, null, 2) : '';
    }
    if (vapidEl) vapidEl.value = cfg.firebase?.vapidKey || '';
    if (r2El) r2El.value = cfg.r2BaseUrl || '';
    refreshOfflineStatusUI();
    CloudSync.refreshCloudUI();
    if (typeof openModal === 'function') openModal('cloudSetupModal');
}

async function saveCloudConfigFromUI() {
    const msgEl = document.getElementById('cloudSetupSaveMsg');
    const rawFb = (document.getElementById('cloudFirebaseJsonInput')?.value || '').trim();
    const vapidKey = (document.getElementById('cloudVapidKeyInput')?.value || '').trim();
    const r2BaseUrl = (document.getElementById('cloudR2UrlInput')?.value || '').trim().replace(/\/+$/, '');

    let fbObj = Object.assign({}, (window.ANWAR_CLOUD_CONFIG && window.ANWAR_CLOUD_CONFIG.firebase) || {});
    if (rawFb) {
        try {
            const parsed = JSON.parse(rawFb);
            fbObj = Object.assign(fbObj, parsed);
        } catch {
            if (msgEl) {
                msgEl.textContent = '⚠️ صيغة Firebase Config JSON غير صحيحة — يرجى لصق الكائن {...} كما هو من لوحة Firebase.';
                msgEl.style.color = '#f87171';
            }
            return;
        }
    } else {
        fbObj = { apiKey: '', authDomain: '', projectId: '', storageBucket: '', messagingSenderId: '', appId: '', vapidKey: '' };
    }
    fbObj.vapidKey = vapidKey;

    const nextCfg = { firebase: fbObj, r2BaseUrl };
    localStorage.setItem('anwar_cloud_config_v1', JSON.stringify(nextCfg));
    window.ANWAR_CLOUD_CONFIG = nextCfg;

    if (typeof PDF_BOOKS !== 'undefined') {
        Object.keys(PDF_BOOKS).forEach(id => {
            const r2Url = resolveBookPdfUrl(id, 1);
            if (r2Url && id !== 'tabari') {
                PDF_BOOKS[id].r2Url = r2Url;
            }
        });
    }

    if (CloudSync.isFirebaseConfigured()) {
        await CloudSync.ensureSDK();
    }
    CloudSync.refreshCloudUI();
    if (msgEl) {
        msgEl.textContent = '✅ تم حفظ إعدادات السحابة والـ CDN بنجاح وتفعيلها فوراً.';
        msgEl.style.color = '#4ade80';
    }
}

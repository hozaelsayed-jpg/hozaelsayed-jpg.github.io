/* Anwar Al-Furqan — Per-User Profiles, Sync, Hijri Calendar & Seasonal Alerts */

/* ---------- Per-User Profiles, Progress Persistence & Cross-Device Sync ---------- */
const PROFILES_STORAGE_KEY = 'anwar_profiles_v1';
let _profileSyncing = false;
let _pendingSwitchProfileId = null;

function isProfileDataKey(key) {
    return typeof key === 'string'
        && key.startsWith('anwar_')
        && key !== PROFILES_STORAGE_KEY
        && key !== 'anwar_prayerCache';
}

function collectCurrentAnwarSnapshot() {
    const snap = {};
    for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (isProfileDataKey(k)) {
            snap[k] = localStorage.getItem(k);
        }
    }
    return snap;
}

function applyAnwarSnapshot(snapshot) {
    _profileSyncing = true;
    try {
        const keysToRemove = [];
        for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (isProfileDataKey(k)) keysToRemove.push(k);
        }
        keysToRemove.forEach(k => localStorage.removeItem(k));
        if (snapshot && typeof snapshot === 'object') {
            Object.entries(snapshot).forEach(([k, v]) => {
                if (isProfileDataKey(k) && v !== null && v !== undefined) {
                    localStorage.setItem(k, String(v));
                }
            });
        }
    } finally {
        _profileSyncing = false;
    }
}

function loadProfilesStore() {
    const store = safeParse(PROFILES_STORAGE_KEY, null);
    if (store && store.profiles && typeof store.profiles === 'object' && Object.keys(store.profiles).length > 0) {
        if (!store.activeId || !store.profiles[store.activeId]) {
            store.activeId = Object.keys(store.profiles)[0];
        }
        return store;
    }
    const defaultProfile = {
        id: 'p_default',
        name: 'المستخدم الأساسي',
        avatar: '🌙',
        pin: '',
        createdAt: getTodayKey(),
        updatedAt: new Date().toISOString(),
        snapshot: collectCurrentAnwarSnapshot()
    };
    const initial = { activeId: 'p_default', profiles: { p_default: defaultProfile } };
    saveProfilesStore(initial);
    return initial;
}

function saveProfilesStore(store) {
    _profileSyncing = true;
    try {
        localStorage.setItem(PROFILES_STORAGE_KEY, JSON.stringify(store));
    } finally {
        _profileSyncing = false;
    }
}

function syncActiveProfileSnapshot() {
    if (_profileSyncing) return;
    const store = loadProfilesStore();
    const active = store.profiles[store.activeId];
    if (!active) return;
    active.snapshot = collectCurrentAnwarSnapshot();
    active.updatedAt = new Date().toISOString();
    saveProfilesStore(store);
    if (typeof CloudSync !== 'undefined') CloudSync.scheduleAutoPush();
}

function initProfilesSystem() {
    loadProfilesStore();

    if (!Storage.prototype._anwarPatched) {
        const origSet = Storage.prototype.setItem;
        const origRemove = Storage.prototype.removeItem;
        Storage.prototype.setItem = function (k, v) {
            origSet.call(this, k, v);
            if (this === localStorage && !_profileSyncing && isProfileDataKey(k)) {
                syncActiveProfileSnapshot();
            }
        };
        Storage.prototype.removeItem = function (k) {
            origRemove.call(this, k);
            if (this === localStorage && !_profileSyncing && isProfileDataKey(k)) {
                syncActiveProfileSnapshot();
            }
        };
        Storage.prototype._anwarPatched = true;
    }

    hydrateStateFromStorage();
}

function hydrateStateFromStorage() {
    State.theme = localStorage.getItem('anwar_theme') || 'dark';
    State.palette = localStorage.getItem('anwar_palette') || 'gold';
    State.khatma = safeParse('anwar_khatma', { pagesRead: 0, total: 604 });
    State.tasbih = safeParse('anwar_tasbih', { count: 0, total: 0, phrase: 'سُبْحَانَ اللَّهِ', target: 33 });
    State.habitLogs = safeParse('anwar_habitLogs', {});
    State.habits = safeParse('anwar_habits', DEFAULT_HABITS.map(h => ({ ...h })));
    State.azkarLogs = safeParse('anwar_azkarLogs', {});
    State.accHistory = safeParse('anwar_accHistory', {});
    State.location = safeParse('anwar_location', { name: 'القاهرة، مصر', lat: 30.0444, lng: 31.2357, method: 5, source: 'default' });
    State.bookmarks = safeParse('anwar_bookmarks', []);
    State.lastRead = safeParse('anwar_lastRead', null);
    State.hifzMemorized = safeParse('anwar_hifzMemorized', []);
    State.quizBest = parseInt(localStorage.getItem('anwar_quizBest') || '0', 10);
    State.reciter = localStorage.getItem('anwar_reciter') || 'ar.alafasy';
    State.tafsir = localStorage.getItem('anwar_tafsir') || 'ar.muyassar';
    State.edition = localStorage.getItem('anwar_edition') || 'quran-uthmani';
    State.fontSize = parseFloat(localStorage.getItem('anwar_fontSize') || '1.85');
    State.adhanEnabled = localStorage.getItem('anwar_adhanEnabled') === 'true';
    State.adhanVoice = localStorage.getItem('anwar_adhanVoice') || 'makkah';
    State.selectedSheikhId = localStorage.getItem('anwar_selectedSheikhId') || '';
    State.selectedMoshafIdx = parseInt(localStorage.getItem('anwar_selectedMoshafIdx') || '0', 10);
    State.tabariVol = parseInt(localStorage.getItem('anwar_tabari_vol') || '1', 10);
    State.readerViewMode = localStorage.getItem('anwar_readerViewMode') || 'list';
    State.thematicColoring = localStorage.getItem('anwar_thematicColoring') === 'true';
    State.hijriOffset = parseInt(localStorage.getItem('anwar_hijriOffset') || '0', 10);
    azkarFontScale = parseFloat(localStorage.getItem('anwar_azkarFontScale') || '1') || 1;
    azkarHideDone = localStorage.getItem('anwar_azkarHideDone') === 'true';
    azkarCountDir = localStorage.getItem('anwar_azkarCountDir') || 'down';
    azkarCompactMode = localStorage.getItem('anwar_azkarCompactMode') === 'true';
    azkarShowTrans = localStorage.getItem('anwar_azkarShowTrans') === 'true';
    azkarDigitsMode = localStorage.getItem('anwar_azkarDigits') || 'ar';
    State.azkarAlertsEnabled = localStorage.getItem('anwar_azkarAlertsEnabled') === 'true';
    State.lastAzkarAlertTriggered = localStorage.getItem('anwar_lastAzkarAlert') || '';
    azkarFavs = safeParse('anwar_azkarFavs', ['sq_27_75', 'sq_27_79', 'sq_27_86', 'sq_27_88', 'sq_27_98']);
    customAzkar = safeParse('anwar_customAzkar', []);
}

function summarizeSnapshot(snapshot) {
    const snap = snapshot || {};
    const parseVal = (k, fb) => {
        try { return snap[k] ? JSON.parse(snap[k]) : fb; } catch { return fb; }
    };
    const khatma = parseVal('anwar_khatma', { pagesRead: 0, total: 604 });
    const hifz = parseVal('anwar_hifzMemorized', []);
    const bookmarks = parseVal('anwar_bookmarks', []);
    const tasbih = parseVal('anwar_tasbih', { total: 0 });
    const lastRead = parseVal('anwar_lastRead', null);
    const quizBest = parseInt(snap.anwar_quizBest || '0', 10) || 0;
    const saudiPdfPage = parseInt(snap.anwar_pdfPage_saudi || '1', 10) || 1;
    const khatmaPct = Math.min(100, Math.round(((khatma.pagesRead || 0) / (khatma.total || 604)) * 100));
    return {
        khatmaPages: khatma.pagesRead || 0,
        khatmaTotal: khatma.total || 604,
        khatmaPct,
        hifzCount: Array.isArray(hifz) ? hifz.length : 0,
        bookmarksCount: Array.isArray(bookmarks) ? bookmarks.length : 0,
        tasbihTotal: tasbih.total || 0,
        quizBest,
        saudiPdfPage,
        lastReadLabel: lastRead ? `${lastRead.name} (آية ${lastRead.ayah || 1})` : 'لم يبدأ بعد'
    };
}

function renderProfileUI() {
    const store = loadProfilesStore();
    const active = store.profiles[store.activeId];
    if (!active) return;

    const avEl = document.getElementById('headerProfileAvatar');
    const nameEl = document.getElementById('headerProfileName');
    if (avEl) avEl.textContent = active.avatar || '👤';
    if (nameEl) nameEl.textContent = active.name;

    const card = document.getElementById('homeProfileCard');
    if (card) {
        const stats = calculateRealStats();
        const summary = summarizeSnapshot(collectCurrentAnwarSnapshot());
        const profileCount = Object.keys(store.profiles).length;
        card.innerHTML = `
            <div class="panel" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; border-color:var(--gold-dim); background:linear-gradient(135deg, rgba(212,162,76,0.08), rgba(16,185,129,0.04));">
                <div style="display:flex; align-items:center; gap:12px;">
                    <div style="width:46px; height:46px; border-radius:14px; background:rgba(212,162,76,0.16); border:1px solid var(--gold-dim); display:flex; align-items:center; justify-content:center; font-size:1.5rem;">${escapeHtml(active.avatar || '🌙')}</div>
                    <div>
                        <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                            <strong class="gold-text" style="font-size:1.05rem;">ملف المتابعة: ${escapeHtml(active.name)}</strong>
                            ${active.pin ? `<span class="chip-btn" style="font-size:0.7rem;">🔒 محمي برمز</span>` : ''}
                        </div>
                        <div class="dim" style="font-size:0.8rem; margin-top:3px;">
                            📖 الختمة: ${summary.khatmaPages}/604 (${summary.khatmaPct}%) • 🔥 ${stats.streak} يوم • 🧠 حفظ: ${summary.hifzCount} • 📿 تسبيح: ${summary.tasbihTotal}
                        </div>
                    </div>
                </div>
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <button class="btn-gold" style="padding:8px 14px; font-size:0.82rem;" onclick="openProfileModal()">👤 تبديل / متابعة التطور (${profileCount})</button>
                </div>
            </div>
        `;
    }
}

function openProfileModal(statusMsg) {
    syncActiveProfileSnapshot();
    _pendingSwitchProfileId = null;
    const pinBox = document.getElementById('profilePinBox');
    if (pinBox) pinBox.style.display = 'none';
    const addForm = document.getElementById('addProfileForm');
    if (addForm) addForm.style.display = 'none';
    const statusEl = document.getElementById('profileSyncStatus');
    if (statusEl) statusEl.textContent = statusMsg || '';
    renderProfileModalContents();
    if (typeof refreshOfflineStatusUI === 'function') refreshOfflineStatusUI();
    if (typeof CloudSync !== 'undefined') CloudSync.refreshCloudUI();
    openModal('profileModal');
}

function renderProfileModalContents() {
    const store = loadProfilesStore();
    const active = store.profiles[store.activeId];
    const sumEl = document.getElementById('profileCurrentSummary');
    if (sumEl && active) {
        const cur = summarizeSnapshot(collectCurrentAnwarSnapshot());
        const stats = calculateRealStats();
        sumEl.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
                <div style="display:flex; align-items:center; gap:8px;">
                    <span style="font-size:1.5rem;">${escapeHtml(active.avatar || '🌙')}</span>
                    <div>
                        <strong class="gold-text" style="font-size:1.05rem;">الحساب النشط: ${escapeHtml(active.name)}</strong>
                        <div class="dim" style="font-size:0.76rem;">كل بياناتك وتقدمك محفوظة تلقائياً لهذا الحساب</div>
                    </div>
                </div>
                <button class="chip-btn" onclick="renameActiveProfile()">✏️ تعديل الاسم</button>
            </div>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(125px, 1fr)); gap:8px; font-size:0.82rem;">
                <div class="chip-btn" style="border-radius:12px; padding:8px;">📖 الختمة: <b>${cur.khatmaPages}/604</b></div>
                <div class="chip-btn" style="border-radius:12px; padding:8px;">🔥 التتابع: <b>${stats.streak} يوم</b></div>
                <div class="chip-btn" style="border-radius:12px; padding:8px;">🧠 الحفظ: <b>${cur.hifzCount} سورة</b></div>
                <div class="chip-btn" style="border-radius:12px; padding:8px;">📝 أعلى اختبار: <b>${cur.quizBest}</b></div>
                <div class="chip-btn" style="border-radius:12px; padding:8px;">🔖 العلامات: <b>${cur.bookmarksCount}</b></div>
                <div class="chip-btn" style="border-radius:12px; padding:8px;">📿 التسبيح: <b>${cur.tasbihTotal}</b></div>
            </div>
            <div class="dim" style="font-size:0.78rem; margin-top:8px;">
                🔖 آخر قراءة: <span style="color:var(--gold);">${escapeHtml(cur.lastReadLabel)}</span> • 📗 المصحف PDF: صفحة ${cur.saudiPdfPage}
            </div>
        `;
    }

    const listEl = document.getElementById('profilesList');
    if (listEl) {
        const all = Object.values(store.profiles);
        listEl.innerHTML = all.map(p => {
            const isActive = p.id === store.activeId;
            const snap = isActive ? collectCurrentAnwarSnapshot() : p.snapshot;
            const s = summarizeSnapshot(snap);
            return `
                <div style="background:rgba(128,128,128,0.06); border:1px solid ${isActive ? 'var(--gold)' : 'var(--border-color)'}; border-radius:14px; padding:12px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
                    <div style="display:flex; align-items:center; gap:10px;">
                        <span style="font-size:1.35rem;">${escapeHtml(p.avatar || '🌙')}</span>
                        <div>
                            <div style="font-weight:700;">
                                ${escapeHtml(p.name)}
                                ${isActive ? `<span class="chip-btn" style="background:rgba(212,162,76,0.2); color:var(--gold); font-size:0.7rem;">نشط الآن</span>` : ''}
                                ${p.pin ? `<span style="font-size:0.75rem;">🔒</span>` : ''}
                            </div>
                            <div class="dim" style="font-size:0.76rem;">الختمة: ${s.khatmaPages}/604 • الحفظ: ${s.hifzCount} • التسبيح: ${s.tasbihTotal}</div>
                        </div>
                    </div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                        ${!isActive ? `<button class="btn-gold" style="padding:6px 12px; font-size:0.8rem;" onclick="requestSwitchProfile('${p.id}')">متابعة بهذا الحساب</button>` : ''}
                        ${all.length > 1 ? `<button class="btn-ghost" style="padding:6px 10px; font-size:0.78rem;" onclick="deleteUserProfile('${p.id}')" title="حذف الحساب">🗑️</button>` : ''}
                    </div>
                </div>
            `;
        }).join('');
    }
}

function toggleAddProfileForm(forceState) {
    const form = document.getElementById('addProfileForm');
    if (!form) return;
    const show = typeof forceState === 'boolean' ? forceState : form.style.display === 'none';
    form.style.display = show ? 'block' : 'none';
    if (show) document.getElementById('newProfileName')?.focus();
}

function createUserProfile() {
    const name = (document.getElementById('newProfileName')?.value || '').trim();
    const avatar = document.getElementById('newProfileAvatar')?.value || '🌙';
    const pin = (document.getElementById('newProfilePin')?.value || '').trim();
    if (!name) {
        showToast('اكتب اسم الشخص أولاً.', 'warn');
        return;
    }

    syncActiveProfileSnapshot();
    const store = loadProfilesStore();
    const newId = 'p_' + Date.now();
    store.profiles[newId] = {
        id: newId,
        name,
        avatar,
        pin,
        createdAt: getTodayKey(),
        updatedAt: new Date().toISOString(),
        snapshot: {
            anwar_theme: State.theme,
            anwar_palette: State.palette,
            anwar_location: JSON.stringify(State.location)
        }
    };
    saveProfilesStore(store);

    if (document.getElementById('newProfileName')) document.getElementById('newProfileName').value = '';
    if (document.getElementById('newProfilePin')) document.getElementById('newProfilePin').value = '';
    toggleAddProfileForm(false);
    performSwitchProfile(newId);
}

function requestSwitchProfile(profileId) {
    const store = loadProfilesStore();
    const target = store.profiles[profileId];
    if (!target || profileId === store.activeId) return;

    if (target.pin) {
        _pendingSwitchProfileId = profileId;
        const pinBox = document.getElementById('profilePinBox');
        const pinLabel = document.getElementById('profilePinLabel');
        const pinErr = document.getElementById('profilePinError');
        const pinInp = document.getElementById('profilePinVerifyInput');
        if (pinLabel) pinLabel.textContent = `أدخل الرمز السري (PIN) لحساب «${target.name}»:`;
        if (pinErr) pinErr.style.display = 'none';
        if (pinInp) pinInp.value = '';
        if (pinBox) pinBox.style.display = 'block';
        pinInp?.focus();
        return;
    }
    performSwitchProfile(profileId);
}

function confirmProfilePinSwitch() {
    if (!_pendingSwitchProfileId) return;
    const store = loadProfilesStore();
    const target = store.profiles[_pendingSwitchProfileId];
    const entered = (document.getElementById('profilePinVerifyInput')?.value || '').trim();
    const pinErr = document.getElementById('profilePinError');
    if (!target || entered !== target.pin) {
        if (pinErr) {
            pinErr.textContent = 'الرمز السري غير صحيح.';
            pinErr.style.display = 'block';
        }
        return;
    }
    const id = _pendingSwitchProfileId;
    cancelProfilePinSwitch();
    performSwitchProfile(id);
}

function cancelProfilePinSwitch() {
    _pendingSwitchProfileId = null;
    const pinBox = document.getElementById('profilePinBox');
    if (pinBox) pinBox.style.display = 'none';
}

function performSwitchProfile(profileId) {
    syncActiveProfileSnapshot();
    const store = loadProfilesStore();
    const target = store.profiles[profileId];
    if (!target) return;

    store.activeId = profileId;
    saveProfilesStore(store);
    applyAnwarSnapshot(target.snapshot || {});
    hydrateStateFromStorage();

    initTheme();
    initAdhanControls();
    startPrayerCountdown();
    renderAll();
    renderPageData(State.activePage);
    renderProfileModalContents();

    const statusEl = document.getElementById('profileSyncStatus');
    if (statusEl) statusEl.textContent = `✅ تم التبديل إلى حساب «${target.name}».`;
}

function renameActiveProfile() {
    const store = loadProfilesStore();
    const active = store.profiles[store.activeId];
    if (!active) return;
    const nextName = (prompt('اكتب الاسم الجديد للحساب:', active.name) || '').trim();
    if (!nextName) return;
    active.name = nextName.slice(0, 32);
    active.updatedAt = new Date().toISOString();
    saveProfilesStore(store);
    renderProfileUI();
    renderProfileModalContents();
}

async function deleteUserProfile(profileId) {
    const store = loadProfilesStore();
    const ids = Object.keys(store.profiles);
    if (ids.length <= 1) {
        showToast('يجب بقاء حساب واحد على الأقل.', 'warn');
        return;
    }
    const target = store.profiles[profileId];
    if (!target) return;
    const ok = typeof showConfirmDialog === 'function'
        ? await showConfirmDialog(`هل تريد حذف حساب «${target.name}» وبياناته من هذا الجهاز؟`, { title: 'حذف الحساب', okText: 'حذف', cancelText: 'تراجع' })
        : false;
    if (!ok) return;

    delete store.profiles[profileId];
    if (store.activeId === profileId) {
        const nextId = Object.keys(store.profiles)[0];
        store.activeId = nextId;
        saveProfilesStore(store);
        applyAnwarSnapshot(store.profiles[nextId].snapshot || {});
        hydrateStateFromStorage();
        initTheme();
        renderAll();
        renderPageData(State.activePage);
    } else {
        saveProfilesStore(store);
    }
    renderProfileModalContents();
}

function encodeProfileSyncPayload() {
    syncActiveProfileSnapshot();
    const store = loadProfilesStore();
    const active = store.profiles[store.activeId];
    const payload = {
        v: 1,
        id: active.id,
        name: active.name,
        avatar: active.avatar || '🌙',
        snapshot: collectCurrentAnwarSnapshot()
    };
    const json = JSON.stringify(payload);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    bytes.forEach(b => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeProfileSyncPayload(rawInput) {
    let token = String(rawInput || '').trim();
    const syncIdx = token.indexOf('#sync=');
    if (syncIdx !== -1) token = token.slice(syncIdx + 6);
    if (token.startsWith('sync=')) token = token.slice(5);
    token = token.replace(/-/g, '+').replace(/_/g, '/');
    while (token.length % 4) token += '=';
    const bin = atob(token);
    const bytes = Uint8Array.from(bin, ch => ch.charCodeAt(0));
    const json = new TextDecoder().decode(bytes);
    return JSON.parse(json);
}

function importSyncPayload(rawInput) {
    try {
        const data = decodeProfileSyncPayload(rawInput);
        if (!data || !data.snapshot || typeof data.snapshot !== 'object') {
            return false;
        }
        syncActiveProfileSnapshot();
        const store = loadProfilesStore();
        const targetId = (data.id && data.id.startsWith('p_')) ? data.id : ('p_sync_' + Date.now());
        store.profiles[targetId] = {
            id: targetId,
            name: String(data.name || 'حساب مستورد').slice(0, 32),
            avatar: data.avatar || '🌙',
            pin: store.profiles[targetId]?.pin || '',
            createdAt: store.profiles[targetId]?.createdAt || getTodayKey(),
            updatedAt: new Date().toISOString(),
            snapshot: data.snapshot
        };
        store.activeId = targetId;
        saveProfilesStore(store);
        applyAnwarSnapshot(data.snapshot);
        hydrateStateFromStorage();
        initTheme();
        initAdhanControls();
        renderAll();
        renderPageData(State.activePage);
        return true;
    } catch {
        return false;
    }
}

function copyProfileSyncLink() {
    const code = encodeProfileSyncPayload();
    const base = `${location.origin}${location.pathname}`;
    const url = `${base}#sync=${code}`;
    navigator.clipboard.writeText(url).catch(() => {});
    const st = document.getElementById('profileSyncStatus');
    if (st) st.textContent = '✅ تم نسخ رابط المتابعة! افتحه على أي جهاز آخر لاستكمال تقدمك.';
}

function copyProfileSyncCode() {
    const code = encodeProfileSyncPayload();
    navigator.clipboard.writeText(code).catch(() => {});
    const st = document.getElementById('profileSyncStatus');
    if (st) st.textContent = '✅ تم نسخ كود الاستكمال! الصقه في الجهاز الآخر ثم اضغط «استكمال التقدم».';
}

function importSyncInput() {
    const inp = document.getElementById('syncCodeInput');
    const st = document.getElementById('profileSyncStatus');
    const raw = (inp?.value || '').trim();
    if (!raw) {
        if (st) st.textContent = 'الصق رابط أو كود المتابعة أولاً.';
        return;
    }
    if (importSyncPayload(raw)) {
        if (inp) inp.value = '';
        renderProfileModalContents();
        if (st) st.textContent = '✅ تم استكمال واستيراد التقدم والحساب بنجاح!';
    } else if (st) {
        st.textContent = '⚠️ كود أو رابط المتابعة غير صالح.';
    }
}

function exportProfileBackup() {
    syncActiveProfileSnapshot();
    const store = loadProfilesStore();
    const active = store.profiles[store.activeId];
    const backup = {
        app: 'anwar-al-furqan',
        v: 1,
        exportedAt: new Date().toISOString(),
        profile: {
            id: active.id,
            name: active.name,
            avatar: active.avatar || '🌙',
            snapshot: collectCurrentAnwarSnapshot()
        }
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `تقدم_${active.name.replace(/\s+/g, '_')}_${getTodayKey()}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    const st = document.getElementById('profileSyncStatus');
    if (st) st.textContent = `✅ تم تصدير ملف التطور لحساب «${active.name}».`;
}

function importProfileBackupFile(inputEl) {
    const file = inputEl?.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
        const st = document.getElementById('profileSyncStatus');
        try {
            const parsed = JSON.parse(String(reader.result || '{}'));
            const prof = parsed.profile || parsed;
            if (!prof || !prof.snapshot || typeof prof.snapshot !== 'object') throw new Error('bad');
            syncActiveProfileSnapshot();
            const store = loadProfilesStore();
            const targetId = (prof.id && prof.id.startsWith('p_')) ? prof.id : ('p_imp_' + Date.now());
            store.profiles[targetId] = {
                id: targetId,
                name: String(prof.name || 'حساب مستورد').slice(0, 32),
                avatar: prof.avatar || '🌙',
                pin: store.profiles[targetId]?.pin || '',
                createdAt: getTodayKey(),
                updatedAt: new Date().toISOString(),
                snapshot: prof.snapshot
            };
            store.activeId = targetId;
            saveProfilesStore(store);
            applyAnwarSnapshot(prof.snapshot);
            hydrateStateFromStorage();
            initTheme();
            initAdhanControls();
            renderAll();
            renderPageData(State.activePage);
            renderProfileModalContents();
            if (st) st.textContent = `✅ تم استيراد حساب وتطور «${store.profiles[targetId].name}» بنجاح!`;
        } catch {
            if (st) st.textContent = '⚠️ الملف غير صالح كملف نسخ احتياطي لأنوار الفرقان.';
        } finally {
            inputEl.value = '';
        }
    };
    reader.readAsText(file);
}


/* ---------- Hijri & Gregorian Calendar + Fasting & Seasonal Alerts ---------- */
function getDayIslamicInfo(gregDate) {
    const d = toNoonDate(gregDate);
    const h = getHijriParts(d);
    const weekday = d.getDay(); // 0=Sun, 1=Mon, ..., 4=Thu, 5=Fri, 6=Sat
    const prohibitedFast = (h.month === 10 && h.day === 1) || (h.month === 12 && h.day >= 10 && h.day <= 13);

    const seasons = [];
    const fasts = [];

    if (h.month === 1 && h.day === 1) seasons.push('🎉 رأس السنة الهجرية (بداية شهر الله المحرم)');
    if (h.month === 1 && h.day === 9) seasons.push('🌙 يوم تاسوعاء');
    if (h.month === 1 && h.day === 10) seasons.push('✨ يوم عاشوراء (صيامه يكفر السنة الماضية)');
    if (h.month === 7 && h.day === 1) seasons.push('🕌 غرة شهر رجب (من الأشهر الحرم)');
    if (h.month === 8 && h.day === 1) seasons.push('🌿 غرة شهر شعبان (الإكثار من الصيام والتهيؤ لرمضان)');
    if (h.month === 8 && h.day === 15) seasons.push('✨ النصف من شعبان');
    if (h.month === 9 && h.day === 1) seasons.push('🌙 غرة شهر رمضان المبارك');
    if (h.month === 9 && h.day >= 21) {
        seasons.push(h.day % 2 === 1
            ? '✨ العشر الأواخر من رمضان (ليلة وترية يُتحرى فيها ليلة القدر)'
            : '✨ العشر الأواخر من رمضان');
    }
    if (h.month === 10 && h.day === 1) seasons.push('🎉 عيد الفطر المبارك (يحرم صيامه)');
    if (h.month === 12 && h.day >= 1 && h.day <= 8) seasons.push('🕋 العشر الأوائل من ذي الحجة (أفضل أيام الدنيا)');
    if (h.month === 12 && h.day === 9) seasons.push('🤲 يوم عرفة (صيامه لغير الحاج يكفر سنتين)');
    if (h.month === 12 && h.day === 10) seasons.push('🎉 عيد الأضحى المبارك (يحرم صيامه)');
    if (h.month === 12 && h.day >= 11 && h.day <= 13) seasons.push('🐑 أيام التشريق (أيام أكل وشرب وذكر لله — يحرم صيامها)');
    if (weekday === 5) seasons.push('🕌 يوم الجمعة (الإكثار من الصلاة على النبي ﷺ وقراءة سورة الكهف)');

    if (!prohibitedFast) {
        if (h.month === 9) {
            fasts.push('🌙 صيام شهر رمضان المبارك (فريضة)');
        } else {
            if (weekday === 1) fasts.push('صيام يوم الإثنين (تُعرض فيه الأعمال)');
            if (weekday === 4) fasts.push('صيام يوم الخميس (تُعرض فيه الأعمال)');
            if (h.day >= 13 && h.day <= 15) fasts.push(`صيام الأيام البيض (${h.day} ${h.monthName})`);
            if (h.month === 1 && (h.day === 9 || h.day === 10)) fasts.push(`صيام ${h.day === 9 ? 'تاسوعاء' : 'عاشوراء'}`);
            if (h.month === 12 && h.day === 9) fasts.push('صيام يوم عرفة لغير الحاج');
            if (h.month === 12 && h.day >= 1 && h.day <= 8) fasts.push('صيام عشر ذي الحجة');
            if (h.month === 10 && h.day >= 2) fasts.push('صيام الست من شوال');
            if (h.month === 8 && !fasts.some(x => x.includes('الإثنين') || x.includes('الخميس') || x.includes('البيض'))) {
                fasts.push('الإكثار من الصيام في شعبان');
            }
            if (h.month === 1 && h.day !== 9 && h.day !== 10 && !fasts.length) {
                fasts.push('صيام شهر الله المحرم');
            }
        }
    }

    return { gregDate: d, iso: toIsoDateKey(d), hijri: h, prohibitedFast, seasons, fasts };
}

function computeUpcomingAlerts() {
    const today = toNoonDate(new Date());
    const todayInfo = getDayIslamicInfo(today);
    const alerts = [];

    // 1) Today's highlights
    if (todayInfo.fasts.length) {
        alerts.push({
            urgency: 'today',
            daysLeft: 0,
            title: `اليوم مستحب صيامه: ${todayInfo.fasts[0]}`,
            detail: `${todayInfo.hijri.formatted} — اغتنم أجر الصيام والدعاء عند الإفطار.`,
            icon: '🌙'
        });
    } else if (todayInfo.prohibitedFast) {
        alerts.push({
            urgency: 'eid',
            daysLeft: 0,
            title: todayInfo.seasons[0] || 'يوم عيد / تشريق',
            detail: `${todayInfo.hijri.formatted} — يوم فرح وذكر لله ويحرم فيه الصيام.`,
            icon: '🎉'
        });
    }

    // 2) Scan next 365 days for next Sunnah fasts & major seasons
    let nextMonThu = null;
    let nextWhite = null;
    const majorTargets = [
        { key: 'rajab', m: 7, d: 1, title: 'دخول شهر رجب (من الأشهر الحرم)', tip: 'استعد بالتوبة ومضاعفة الطاعات وتجنب الظلم.', icon: '🕌' },
        { key: 'shaban', m: 8, d: 1, title: 'دخول شهر شعبان', tip: 'كان النبي ﷺ يكثر الصيام فيه تهيؤاً لرمضان.', icon: '🌿' },
        { key: 'ramadan', m: 9, d: 1, title: 'شهر رمضان المبارك', tip: 'رتّب خطة الختمة والأذكار والقيام قبل دخول الشهر الفضيل.', icon: '🌙' },
        { key: 'last10', m: 9, d: 21, title: 'العشر الأواخر من رمضان', tip: 'اغتنم ليالي الوتر وتحرَّ ليلة القدر.', icon: '✨' },
        { key: 'shawwal', m: 10, d: 1, title: 'عيد الفطر وصيام الست من شوال', tip: 'من صام رمضان ثم أتبعه ستاً من شوال كان كصيام الدهر.', icon: '🎉' },
        { key: 'dhulhijjah', m: 12, d: 1, title: 'عشر ذي الحجة المباركة', tip: 'ما من أيام العمل الصالح فيها أحب إلى الله من هذه الأيام العشر.', icon: '🕋' },
        { key: 'arafah', m: 12, d: 9, title: 'يوم عرفة', tip: 'صيامه لغير الحاج يكفر السنة الماضية والباقية.', icon: '🤲' },
        { key: 'muharram', m: 1, d: 1, title: 'رأس السنة الهجرية (شهر الله المحرم)', tip: 'أفضل الصيام بعد رمضان شهر الله المحرم.', icon: '📅' },
        { key: 'ashura', m: 1, d: 10, title: 'يوم عاشوراء (10 محرم)', tip: 'صُمْ تاسوعاء وعاشوراء؛ فصيام عاشوراء يكفر سنة ماضية.', icon: '✨' }
    ];
    const foundMajor = [];

    for (let i = 1; i <= 365; i++) {
        const d = new Date(today.getTime() + i * 86400000);
        const info = getDayIslamicInfo(d);
        const wd = d.getDay();
        if (!nextMonThu && !info.prohibitedFast && (wd === 1 || wd === 4)) {
            nextMonThu = { daysLeft: i, label: wd === 1 ? 'الإثنين' : 'الخميس', hijri: info.hijri };
        }
        if (!nextWhite && !info.prohibitedFast && info.hijri.day === 13) {
            nextWhite = { daysLeft: i, monthName: info.hijri.monthName };
        }
        majorTargets.forEach(t => {
            if (!foundMajor.some(x => x.key === t.key) && info.hijri.month === t.m && info.hijri.day === t.d) {
                foundMajor.push({ ...t, daysLeft: i, hijri: info.hijri });
            }
        });
    }

    if (nextMonThu) {
        alerts.push({
            urgency: nextMonThu.daysLeft <= 1 ? 'soon' : 'normal',
            daysLeft: nextMonThu.daysLeft,
            title: `صيام ${nextMonThu.label} القادم (${nextMonThu.daysLeft === 1 ? 'غداً إن شاء الله' : `بعد ${nextMonThu.daysLeft} أيام`})`,
            detail: `يوافق ${nextMonThu.hijri.day} ${nextMonThu.hijri.monthName} — جهز نية الصيام قبل الفجر.`,
            icon: '☀️'
        });
    }

    if (nextWhite) {
        alerts.push({
            urgency: nextWhite.daysLeft <= 3 ? 'soon' : 'normal',
            daysLeft: nextWhite.daysLeft,
            title: `الأيام البيض لشهر ${nextWhite.monthName} (13، 14، 15)`,
            detail: nextWhite.daysLeft === 1
                ? 'تبدأ غداً بإذن الله! صيام ثلاثة أيام من كل شهر كصيام الدهر.'
                : `تبدأ بعد ${nextWhite.daysLeft} يوماً — صيام 3 أيام من كل شهر يعادل صيام الدهر.`,
            icon: '🌕'
        });
    }

    foundMajor.sort((a, b) => a.daysLeft - b.daysLeft).slice(0, 4).forEach(m => {
        alerts.push({
            urgency: m.daysLeft <= 15 ? 'soon' : 'normal',
            daysLeft: m.daysLeft,
            title: `${m.title} — باقي ${m.daysLeft} ${m.daysLeft <= 10 && m.daysLeft >= 3 ? 'أيام' : 'يوماً'}`,
            detail: m.tip,
            icon: m.icon
        });
    });

    return alerts;
}

function renderHomeSeasonBanner() {
    const box = document.getElementById('homeSeasonBanner');
    if (!box) return;
    const alerts = computeUpcomingAlerts();
    const featured = alerts.filter(a => a.urgency === 'today' || a.urgency === 'eid' || a.urgency === 'soon').slice(0, 2);
    const closest = featured.length ? featured : alerts.slice(0, 2);
    if (!closest.length) {
        box.innerHTML = '';
        return;
    }

    box.innerHTML = `
        <div class="panel" style="border-color:rgba(16,185,129,0.35); background:linear-gradient(135deg, rgba(16,185,129,0.08), rgba(212,162,76,0.06));">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
                <strong class="gold-text" style="font-size:0.98rem;">🔔 تنبيهات المواسم والصيام المستحب</strong>
                <a href="#calendar" class="chip-btn" style="text-decoration:none;">التقويم الهجري ←</a>
            </div>
            <div style="display:grid; gap:6px;">
                ${closest.map(a => `
                    <div style="display:flex; align-items:flex-start; gap:8px; font-size:0.86rem;">
                        <span>${a.icon}</span>
                        <div>
                            <b>${escapeHtml(a.title)}</b>
                            <div class="dim" style="font-size:0.78rem;">${escapeHtml(a.detail)}</div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function ensureCalStateInit() {
    const today = toNoonDate(new Date());
    if (!State.calViewDate) State.calViewDate = new Date(today.getFullYear(), today.getMonth(), 1, 12);
    if (!State.calViewHijri) {
        const h = getHijriParts(today);
        State.calViewHijri = { year: h.year, month: h.month };
    }
}

function setCalendarMode(mode) {
    State.calMode = mode === 'greg' ? 'greg' : 'hijri';
    renderCalendarPage();
}

function adjustHijriOffset(delta) {
    State.hijriOffset = Math.max(-2, Math.min(2, (State.hijriOffset || 0) + delta));
    localStorage.setItem('anwar_hijriOffset', String(State.hijriOffset));
    updateDates();
    renderHomeSeasonBanner();
    renderCalendarPage();
}

function resetCalendarToToday() {
    const today = toNoonDate(new Date());
    State.calViewDate = new Date(today.getFullYear(), today.getMonth(), 1, 12);
    const h = getHijriParts(today);
    State.calViewHijri = { year: h.year, month: h.month };
    State.calSelectedIso = toIsoDateKey(today);
    renderCalendarPage();
}

function shiftCalendarMonth(delta) {
    ensureCalStateInit();
    if (State.calMode === 'greg') {
        State.calViewDate = new Date(State.calViewDate.getFullYear(), State.calViewDate.getMonth() + delta, 1, 12);
    } else {
        let m = State.calViewHijri.month + delta;
        let y = State.calViewHijri.year;
        while (m > 12) { m -= 12; y += 1; }
        while (m < 1) { m += 12; y -= 1; }
        State.calViewHijri = { year: y, month: m };
    }
    renderCalendarPage();
}

function buildHijriMonthDates(targetY, targetM) {
    const today = toNoonDate(new Date());
    const hNow = getHijriParts(today);
    const approxDays = Math.round(((targetY - hNow.year) * 12 + (targetM - hNow.month)) * 29.53);
    let cursor = new Date(today.getTime() + approxDays * 86400000);
    let guard = 0;
    while (guard++ < 80) {
        const ch = getHijriParts(cursor);
        const cmp = (ch.year - targetY) * 400 + (ch.month - targetM) * 32 + (ch.day - 1);
        if (cmp === 0) break;
        cursor = new Date(cursor.getTime() + (cmp < 0 ? 1 : -1) * 86400000);
    }
    const days = [];
    for (let i = 0; i < 31; i++) {
        const d = new Date(cursor.getTime() + i * 86400000);
        const ch = getHijriParts(d);
        if (ch.year !== targetY || ch.month !== targetM) break;
        days.push(d);
    }
    return days;
}

function buildGregMonthDates(year, monthIdx) {
    const days = [];
    const total = new Date(year, monthIdx + 1, 0).getDate();
    for (let day = 1; day <= total; day++) {
        days.push(new Date(year, monthIdx, day, 12, 0, 0, 0));
    }
    return days;
}

function selectCalendarDay(iso) {
    State.calSelectedIso = iso;
    renderCalendarGridAndDetail();
}

function renderCalendarPage() {
    ensureCalStateInit();
    const hBtn = document.getElementById('calModeHijriBtn');
    const gBtn = document.getElementById('calModeGregBtn');
    const offBadge = document.getElementById('calOffsetBadge');
    if (hBtn) hBtn.classList.toggle('btn-gold', State.calMode === 'hijri');
    if (gBtn) gBtn.classList.toggle('btn-gold', State.calMode === 'greg');
    if (offBadge) offBadge.textContent = State.hijriOffset > 0 ? `+${State.hijriOffset}` : String(State.hijriOffset || 0);

    // Alerts Panel
    const alertsBox = document.getElementById('calendarSeasonAlerts');
    if (alertsBox) {
        const alerts = computeUpcomingAlerts();
        alertsBox.innerHTML = alerts.map(a => `
            <div style="background:${a.urgency === 'today' || a.urgency === 'soon' ? 'rgba(16,185,129,0.09)' : 'rgba(128,128,128,0.06)'}; border:1px solid ${a.urgency === 'today' ? 'var(--gold)' : 'var(--border-color)'}; border-radius:14px; padding:12px 14px; display:flex; align-items:flex-start; gap:10px;">
                <span style="font-size:1.3rem;">${a.icon}</span>
                <div style="flex:1;">
                    <strong class="gold-text" style="font-size:0.95rem;">${escapeHtml(a.title)}</strong>
                    <p class="dim" style="margin:3px 0 0; font-size:0.84rem;">${escapeHtml(a.detail)}</p>
                </div>
            </div>
        `).join('');
    }

    renderCalendarGridAndDetail();
}

function renderCalendarGridAndDetail() {
    const grid = document.getElementById('calendarGrid');
    const titleEl = document.getElementById('calMonthTitle');
    const subEl = document.getElementById('calMonthSubtitle');
    if (!grid) return;

    const days = State.calMode === 'greg'
        ? buildGregMonthDates(State.calViewDate.getFullYear(), State.calViewDate.getMonth())
        : buildHijriMonthDates(State.calViewHijri.year, State.calViewHijri.month);

    if (!days.length) return;
    const firstInfo = getDayIslamicInfo(days[0]);
    const lastInfo = getDayIslamicInfo(days[days.length - 1]);

    if (State.calMode === 'hijri') {
        if (titleEl) titleEl.textContent = `🌙 ${firstInfo.hijri.monthName} ${firstInfo.hijri.year} هـ`;
        if (subEl) {
            const g1 = `${days[0].getDate()} ${GREG_MONTH_NAMES_AR[days[0].getMonth()]}`;
            const g2 = `${days[days.length - 1].getDate()} ${GREG_MONTH_NAMES_AR[days[days.length - 1].getMonth()]} ${days[days.length - 1].getFullYear()}`;
            subEl.textContent = `يوافق ميلادياً: ${g1} — ${g2}`;
        }
    } else {
        const gmName = GREG_MONTH_NAMES_AR[days[0].getMonth()];
        if (titleEl) titleEl.textContent = `📆 ${gmName} ${days[0].getFullYear()} م`;
        if (subEl) {
            subEl.textContent = `يوافق هجرياً: ${firstInfo.hijri.day} ${firstInfo.hijri.monthName} — ${lastInfo.hijri.day} ${lastInfo.hijri.monthName} ${lastInfo.hijri.year} هـ`;
        }
    }

    const todayIso = toIsoDateKey(new Date());
    const startPad = (days[0].getDay() + 1) % 7; // Saturday=0 ... Friday=6
    let html = '';
    for (let p = 0; p < startPad; p++) {
        html += `<div class="cal-cell empty"></div>`;
    }

    let selectedInfo = null;
    days.forEach(d => {
        const info = getDayIslamicInfo(d);
        if (info.iso === State.calSelectedIso) selectedInfo = info;
        const isToday = info.iso === todayIso;
        const isSelected = info.iso === State.calSelectedIso;
        const hasSeason = info.seasons.some(s => !s.includes('يوم الجمعة'));
        const hasFast = info.fasts.length > 0 && info.hijri.month !== 9;
        const mainNum = State.calMode === 'hijri' ? info.hijri.day : d.getDate();
        const subLbl = State.calMode === 'hijri'
            ? `${d.getDate()} ${GREG_MONTH_NAMES_AR[d.getMonth()].slice(0, 5)}`
            : `${info.hijri.day} ${info.hijri.monthName.slice(0, 6)}`;

        const cls = [
            'cal-cell',
            isToday ? 'today' : '',
            isSelected ? 'selected' : '',
            hasSeason ? 'season-day' : (hasFast ? 'fast-day' : '')
        ].filter(Boolean).join(' ');

        const dots = [
            hasSeason ? `<span class="cal-dot" style="background:#d4a24c;"></span>` : '',
            hasFast ? `<span class="cal-dot" style="background:#10b981;"></span>` : '',
            info.prohibitedFast ? `<span class="cal-dot" style="background:#ef4444;"></span>` : ''
        ].join('');

        html += `
            <button type="button" class="${cls}" onclick="selectCalendarDay('${info.iso}')">
                <span class="cal-main-num">${mainNum}</span>
                <span class="cal-sub-num">${escapeHtml(subLbl)}</span>
                <span class="cal-dots">${dots}</span>
            </button>
        `;
    });

    grid.innerHTML = html;

    const detailBox = document.getElementById('calendarDayDetail');
    if (detailBox) {
        const info = selectedInfo || getDayIslamicInfo(new Date());
        const gregFull = new Intl.DateTimeFormat('ar-EG', {
            weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
        }).format(info.gregDate);

        detailBox.innerHTML = `
            <div style="background:rgba(212,162,76,0.08); border:1px solid var(--gold-dim); border-radius:16px; padding:14px;">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
                    <strong class="gold-text" style="font-size:1rem;">📅 ${escapeHtml(info.hijri.formatted)}</strong>
                    <span class="chip-btn">${escapeHtml(gregFull)}</span>
                </div>
                ${info.seasons.length ? `<div style="margin-bottom:6px; font-size:0.88rem;"><b>المناسبات والفضائل:</b><br>${info.seasons.map(s => `• ${escapeHtml(s)}`).join('<br>')}</div>` : ''}
                ${info.fasts.length ? `<div style="font-size:0.88rem; color:#10b981;"><b>الصيام المستحب:</b><br>${info.fasts.map(f => `• ${escapeHtml(f)}`).join('<br>')}</div>` : ''}
                ${!info.seasons.length && !info.fasts.length ? `<p class="dim" style="margin:0; font-size:0.84rem;">يوم مبارك — حافظ على الأذكار، الورد القرآني، والسنن الرواتب.</p>` : ''}
            </div>
        `;
    }
}

function requestSeasonNotifications() {
    const btn = document.getElementById('calNotifyBtn');
    if (!('Notification' in window)) {
        showToast('متصفحك لا يدعم إشعارات سطح المكتب؛ ستظهر لك التنبيهات دائماً في الصفحة الرئيسية.', 'warn');
        return;
    }
    Notification.requestPermission().then(perm => {
        if (perm === 'granted') {
            if (btn) btn.textContent = '🔔 الإشعارات مفعّلة';
            const alerts = computeUpcomingAlerts();
            if (alerts.length) {
                try {
                    new Notification('أنوار الفرقان — تنبيه المواسم', { body: `${alerts[0].title}\n${alerts[0].detail}` });
                } catch (notifErr) {
                    console.warn('Notification display skipped:', notifErr && notifErr.message);
                }
            }
        } else {
            if (btn) btn.textContent = '🔕 التنبيهات داخل الموقع فقط';
        }
    }).catch(() => {});
}


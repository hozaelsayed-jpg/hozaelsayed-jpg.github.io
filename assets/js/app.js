/**
 * أنوار الفرقان - المحرك الرئيسي الشامل (Core Engine)
 */

const getTodayKey = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const getDayOfYear = () => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    return Math.floor((now - start) / (1000 * 60 * 60 * 24));
};

const safeParse = (key, fallback) => {
    try {
        const v = localStorage.getItem(key);
        return v ? JSON.parse(v) : fallback;
    } catch {
        return fallback;
    }
};

const escapeHtml = (str) => String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const DEFAULT_HABITS = [
    { id: 'h1', icon: '📖', name: 'ورد قرآن يومي' },
    { id: 'h2', icon: '🌅', name: 'أذكار الصباح' },
    { id: 'h3', icon: '🌇', name: 'أذكار المساء' },
    { id: 'h4', icon: '🕋', name: 'صلاة الضحى' }
];

// Application State
const State = {
    theme: localStorage.getItem('anwar_theme') || 'dark',
    palette: localStorage.getItem('anwar_palette') || 'gold',
    activePage: 'home',
    khatma: safeParse('anwar_khatma', { pagesRead: 0, total: 604 }),
    tasbih: safeParse('anwar_tasbih', { count: 0, total: 0, phrase: 'سُبْحَانَ اللَّهِ', target: 33 }),
    habitLogs: safeParse('anwar_habitLogs', {}),
    habits: safeParse('anwar_habits', DEFAULT_HABITS.map(h => ({ ...h }))),
    azkarLogs: safeParse('anwar_azkarLogs', {}),
    accHistory: safeParse('anwar_accHistory', {}),
    location: safeParse('anwar_location', { name: 'القاهرة، مصر', lat: 30.0444, lng: 31.2357, method: 5, source: 'default' }),
    prayerCache: safeParse('anwar_prayerCache', null),
    bookmarks: safeParse('anwar_bookmarks', []),
    lastRead: safeParse('anwar_lastRead', null),
    hifzMemorized: safeParse('anwar_hifzMemorized', []),
    quizBest: parseInt(localStorage.getItem('anwar_quizBest') || '0', 10),

    // Reader state
    lang: localStorage.getItem('anwar_lang') || 'ar',
    reciter: localStorage.getItem('anwar_reciter') || 'ar.alafasy',
    tafsir: localStorage.getItem('anwar_tafsir') || 'ar.muyassar',
    translation: localStorage.getItem('anwar_translation') || 'none',
    showInlineTrans: localStorage.getItem('anwar_showInlineTrans') === 'true',
    audioTrans: localStorage.getItem('anwar_audioTrans') || 'none',
    playbackRate: parseFloat(localStorage.getItem('anwar_playbackRate') || '1'),
    edition: localStorage.getItem('anwar_edition') || 'quran-uthmani',
    fontSize: parseFloat(localStorage.getItem('anwar_fontSize') || '1.85'),
    repeatAyah: false,
    hifzRepeat: {
        enabled: false,
        from: 1,
        to: 7,
        ayahTimes: 3,
        rangeTimes: 1,
        pauseSec: '3',
        ayahDone: 0,
        rangeDone: 0,
        waitingTrans: false,
        pausedForRepeat: false
    },
    readerMode: 'surah', // 'surah' | 'juz' | 'page'
    readerParam: 1,
    currentSurah: null,
    currentAyah: 1,
    loadedAyahs: [],
    audioUrls: [],
    isPlaying: false,
    audio: new Audio(),
    quranTab: 'surahs',

    // Hifz state
    hifzMasked: false,
    hifzAyahs: [],
    hifzAudioUrls: [],
    hifzAudio: new Audio(),

    // Quiz state
    quizType: 'mixed',
    quizScore: 0,
    quizCurrent: null,
    quizLocked: false,

    // Adhan & Qibla state
    adhanEnabled: localStorage.getItem('anwar_adhanEnabled') === 'true',
    adhanVoice: localStorage.getItem('anwar_adhanVoice') || 'makkah',
    adhanAudio: new Audio(),
    adhanPlaying: false,
    lastAdhanTriggered: '',
    azkarAlertsEnabled: localStorage.getItem('anwar_azkarAlertsEnabled') === 'true',
    lastAzkarAlertTriggered: localStorage.getItem('anwar_lastAzkarAlert') || '',
    compassHeading: null,
    compassActive: false,

    // Duas & MP3 Reciters state
    currentDuasCat: 'quranic',
    mp3Reciters: [],
    selectedSheikhId: localStorage.getItem('anwar_selectedSheikhId') || '',
    selectedMoshafIdx: parseInt(localStorage.getItem('anwar_selectedMoshafIdx') || '0', 10),
    audioMode: 'ayah', // 'ayah' | 'riwayah',

    // PDF Viewer state (Mushafs & Tafsirs)
    pdfBook: 'saudi',
    tabariVol: parseInt(localStorage.getItem('anwar_tabari_vol') || '1', 10),
    pdfDocs: {},
    pdfPage: 1,
    pdfTotalPages: 0,
    pdfScale: 1.35,
    pdfRendering: false,
    pdfPendingPage: null,
    pdfPageOffset: 3,

    // Tafsir CDN & Hadith Encyclopedia state
    cdnTafsirCache: {},
    hadithTab: 'selected',
    sixBookId: 'bukhari',
    sixBookView: 'pdf',
    sixBookPdfLoadedId: null,
    sixBookChaptersLoadedId: null,
    sixBookExpanded: false,
    hadithInfoCache: null,
    hadithFullCache: {},

    // Mushaf Spread, Thematic, Timing Sync, Media & Global Mini-Player
    readerViewMode: localStorage.getItem('anwar_readerViewMode') || 'list',
    thematicColoring: localStorage.getItem('anwar_thematicColoring') === 'true',
    timingReads: null,
    activeTimings: [],
    mediaTab: 'live',
    mediaCache: { live: null, tadabor: null, videos: null, tafsir: null },
    gharibCache: {},
    hlsInstance: null,
    globalAudio: new Audio(),
    globalPlayer: { active: false, title: '', subtitle: '', playing: false },

    // Hijri & Gregorian Calendar + Seasonal Alerts
    hijriOffset: parseInt(localStorage.getItem('anwar_hijriOffset') || '0', 10),
    calMode: 'hijri', // 'hijri' | 'greg'
    calViewDate: null,
    calViewHijri: null,
    calSelectedIso: getTodayKey()
};

// Primary Navigation Pages
const PAGES = [
    { id: 'home', label: 'الرئيسية', icon: '🏠' },
    { id: 'quran', label: 'القرآن', icon: '📖' },
    { id: 'azkar', label: 'الأذكار', icon: '📿' },
    { id: 'habits', label: 'العادات', icon: '✅' },
    { id: 'accountability', label: 'المحاسبة', icon: '⚖️' }
];

function showToast(msg, type = 'info') {
    let wrap = document.getElementById('anwarToastWrap');
    if (!wrap) {
        wrap = document.createElement('div');
        wrap.id = 'anwarToastWrap';
        wrap.className = 'anwar-toast-wrap';
        document.body.appendChild(wrap);
    }
    const el = document.createElement('div');
    el.className = `anwar-toast anwar-toast-${type}`;
    el.setAttribute('role', 'status');
    el.textContent = String(msg || '');
    wrap.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));
    setTimeout(() => {
        el.classList.remove('show');
        setTimeout(() => el.remove(), 300);
    }, 3200);
}

function showConfirmDialog(msg, opts = {}) {
    return new Promise((resolve) => {
        const old = document.getElementById('anwarConfirmModal');
        if (old) old.remove();
        const modal = document.createElement('div');
        modal.id = 'anwarConfirmModal';
        modal.className = 'modal-overlay open';
        modal.style.display = 'flex';
        modal.style.zIndex = '100000';
        const title = opts.title || 'تأكيد الإجراء';
        const okText = opts.okText || 'تأكيد';
        const cancelText = opts.cancelText || 'إلغاء';
        modal.innerHTML = `
            <div class="modal-box" style="max-width:420px; text-align:center;">
                <div class="modal-header" style="justify-content:center;">
                    <h3 class="gold-text" style="margin:0;">${escapeHtml(title)}</h3>
                </div>
                <p style="margin:14px 0 18px; line-height:1.8; font-size:0.94rem;">${escapeHtml(msg)}</p>
                <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
                    <button type="button" class="btn-gold" id="anwarConfirmOk" style="min-width:110px;">${escapeHtml(okText)}</button>
                    <button type="button" class="btn-ghost" id="anwarConfirmCancel" style="min-width:110px;">${escapeHtml(cancelText)}</button>
                </div>
            </div>
        `;
        const cleanup = (val) => { modal.remove(); resolve(val); };
        modal.addEventListener('click', (ev) => { if (ev.target === modal) cleanup(false); });
        modal.querySelector('#anwarConfirmOk').addEventListener('click', () => cleanup(true));
        modal.querySelector('#anwarConfirmCancel').addEventListener('click', () => cleanup(false));
        document.body.appendChild(modal);
    });
}

const EXTRA_PAGES = ['quran-reader', 'hifz', 'quiz', 'dictionary', 'radio', 'names', 'hadiths', 'saudi-mushaf', 'duas', 'seerah', 'media', 'calendar', 'studio', 'share-good', 'tafsir-compare'];

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    initProfilesSystem();
    initTheme();
    initNavigation();
    initLoader();
    registerSW();
    setupAudioEvents();
    initGlobalAudioEvents();
    initAdhanControls();
    renderAll();
    if (typeof AnwarI18n !== 'undefined') AnwarI18n.init();
    updateDates();
    startPrayerCountdown();
    autoDetectUserLocationOnStartup();
    if (typeof CloudSync !== 'undefined') CloudSync.init();

    window.addEventListener('hashchange', handleRouting);
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.dropdown')) closeDropdowns();
    });
});

let deferredPwaPrompt = null;

function registerSW() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.protocol === 'http:')) {
        navigator.serviceWorker.register('sw.js').catch(() => {});
    }
    const installBtn = document.getElementById('installPwaMenuBtn');
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    if (isStandalone && installBtn) installBtn.style.display = 'none';

    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPwaPrompt = e;
        if (installBtn) installBtn.style.display = 'flex';
    });
    window.addEventListener('appinstalled', () => {
        deferredPwaPrompt = null;
        if (installBtn) installBtn.style.display = 'none';
    });
}

function triggerPwaInstall() {
    if (deferredPwaPrompt) {
        deferredPwaPrompt.prompt();
        deferredPwaPrompt.userChoice.finally(() => {
            deferredPwaPrompt = null;
        });
        return;
    }
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    if (isStandalone) {
        showToast('التطبيق مثبت ويعمل بالفعل كتطبيق مستقل.', 'success');
        return;
    }
    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
    if (isIos) {
        showToast('لتثبيت أنوار الفرقان على الآيفون والآيباد: اضغط زر المشاركة في Safari ثم «إضافة إلى الشاشة الرئيسية».', 'info');
    } else {
        showToast('لتثبيت التطبيق على الهاتف أو اللابتوب: افتح قائمة المتصفح واختر «تثبيت التطبيق / Install app».', 'info');
    }
}

function initLoader() {
    const bar = document.getElementById('loadBar');
    const loader = document.getElementById('loader');
    let progress = 0;
    const interval = setInterval(() => {
        progress += 35;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            setTimeout(() => {
                loader.style.opacity = '0';
                setTimeout(() => { loader.style.display = 'none'; }, 350);
            }, 250);
        }
        bar.style.width = progress + '%';
    }, 60);
}

/* ---------- Dropdowns & Modals ---------- */
function toggleDropdown(id, event) {
    if (event) event.stopPropagation();
    const el = document.getElementById(id);
    const wasOpen = el.classList.contains('open');
    closeDropdowns();
    if (!wasOpen) el.classList.add('open');
}

function closeDropdowns() {
    document.querySelectorAll('.dropdown.open').forEach(d => d.classList.remove('open'));
}

function toggleSubBranch(branchId, arrowId, event) {
    if (event) event.stopPropagation();
    const branch = document.getElementById(branchId);
    const arrow = document.getElementById(arrowId);
    if (!branch) return;
    const isHidden = branch.style.display === 'none' || !branch.style.display;
    branch.style.display = isHidden ? 'block' : 'none';
    if (arrow) arrow.textContent = isHidden ? '▴' : '▾';
}

function openModal(id) {
    const m = document.getElementById(id);
    if (m) m.classList.add('open');
}

function closeModal(id) {
    const m = document.getElementById(id);
    if (m) m.classList.remove('open');
}

/* ---------- Routing ---------- */
function initNavigation() {
    const botNav = document.getElementById('botNav');
    const deskNav = document.getElementById('deskNav');

    const navHtml = PAGES.map(p => `
        <a href="#${p.id}" class="nav-item ${State.activePage === p.id ? 'active' : ''}" data-page="${p.id}">
            <span>${p.icon}</span>
            ${p.label}
        </a>
    `).join('');

    botNav.innerHTML = navHtml;
    deskNav.innerHTML = navHtml;
    handleRouting();
}

function handleRouting() {
    let rawHash = window.location.hash.replace('#', '') || 'home';
    if (rawHash.startsWith('sync=')) {
        const code = rawHash.slice(5);
        window.location.hash = '#home';
        if (importSyncPayload(code)) {
            openProfileModal('✅ تم استرجاع ملف التطور والبيانات بنجاح، يمكنك المتابعة من حيث توقفت.');
        }
        return;
    }
    if (rawHash === 'shammarli') {
        State.pdfBook = 'shammarli';
        rawHash = 'saudi-mushaf';
    } else if (rawHash === 'mushaf') {
        if (!PDF_BOOKS[State.pdfBook] || PDF_BOOKS[State.pdfBook].category !== 'mushaf') {
            State.pdfBook = localStorage.getItem('anwar_lastMushafPdf') || 'saudi';
        }
        rawHash = 'saudi-mushaf';
    } else if (rawHash === 'tafsir' || rawHash === 'tafsir-pdf') {
        if (!PDF_BOOKS[State.pdfBook] || PDF_BOOKS[State.pdfBook].category !== 'tafsir') {
            State.pdfBook = localStorage.getItem('anwar_lastTafsirPdf') || 'jalalayn';
        }
        rawHash = 'saudi-mushaf';
    } else if (rawHash === 'jalalayn-pdf') {
        State.pdfBook = 'jalalayn';
        rawHash = 'saudi-mushaf';
    } else if (rawHash === 'ibn-kathir-pdf') {
        State.pdfBook = 'ibn-kathir';
        rawHash = 'saudi-mushaf';
    } else if (rawHash === 'tabari-pdf') {
        State.pdfBook = 'tabari';
        rawHash = 'saudi-mushaf';
    } else if (rawHash === 'hadith-pdf') {
        if (!PDF_BOOKS[State.pdfBook] || PDF_BOOKS[State.pdfBook].category !== 'hadith') {
            State.pdfBook = localStorage.getItem('anwar_lastHadithPdf') || 'bukhari';
        }
        rawHash = 'saudi-mushaf';
    } else if (rawHash === 'hadiths-sahih') {
        State.hadithTab = 'sahih';
        rawHash = 'hadiths';
    } else if (rawHash === 'hadiths-search') {
        State.hadithTab = 'search';
        rawHash = 'hadiths';
    } else if (rawHash === 'hadiths-books') {
        State.hadithTab = 'books';
        rawHash = 'hadiths';
    } else if (rawHash === 'hadiths-six') {
        State.hadithTab = 'six';
        rawHash = 'hadiths';
    } else if (rawHash === 'live') {
        State.mediaTab = 'live';
        rawHash = 'media';
    } else if (rawHash === 'tadabor') {
        State.mediaTab = 'tadabor';
        rawHash = 'media';
    } else if (rawHash === 'videos') {
        State.mediaTab = 'videos';
        rawHash = 'media';
    } else if (rawHash === 'tafsir-audio') {
        State.mediaTab = 'audio-tafsir';
        rawHash = 'media';
    }
    const isValid = PAGES.some(p => p.id === rawHash) || EXTRA_PAGES.includes(rawHash);
    const pageId = isValid ? rawHash : 'home';

    State.activePage = pageId;
    updateMainSpreadLayout();
    if (pageId !== 'saudi-mushaf') {
        if (typeof cleanupPdfViewerResources === 'function') cleanupPdfViewerResources();
        const fbFrame = document.getElementById('saudiFallbackFrame');
        if (fbFrame && fbFrame.getAttribute('src') && fbFrame.getAttribute('src') !== 'about:blank') {
            fbFrame.src = 'about:blank';
            fbFrame.style.display = 'none';
        }
    }
    document.querySelectorAll('.page').forEach(el => el.classList.remove('active'));
    const targetPage = document.getElementById(`page-${pageId}`);
    if (targetPage) targetPage.classList.add('active');

    const navHighlight = (pageId === 'quran-reader') ? 'quran' : pageId;
    document.querySelectorAll('.nav-item').forEach(el => {
        el.classList.toggle('active', el.getAttribute('data-page') === navHighlight);
    });

    window.scrollTo({ top: 0, behavior: 'instant' });
    renderPageData(pageId);
}

function goBackFromReader() {
    if (typeof stopHifzRepeatSession === 'function') stopHifzRepeatSession();
    else stopAudio();
    window.location.hash = '#quran';
}

/* ---------- Themes & Palettes ---------- */
function initTheme() {
    document.documentElement.setAttribute('data-theme', State.theme);
    if (State.palette && State.palette !== 'gold') {
        document.documentElement.setAttribute('data-palette', State.palette);
    } else {
        document.documentElement.removeAttribute('data-palette');
    }
    const btn = document.getElementById('themeToggleBtn');
    if (btn) btn.textContent = State.theme === 'dark' ? '☀️' : '🌙';
    const metaTheme = document.getElementById('metaThemeColor');
    if (metaTheme) metaTheme.setAttribute('content', State.theme === 'dark' ? '#0d0c0a' : '#faf7f0');
}

function toggleTheme() {
    State.theme = State.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('anwar_theme', State.theme);
    initTheme();
}

function setPalette(name) {
    State.palette = name;
    localStorage.setItem('anwar_palette', name);
    initTheme();
    closeDropdowns();
}

/* ---------- Dates & Hijri Calendar Helpers ---------- */
const HIJRI_MONTH_NAMES = [
    'محرم', 'صفر', 'ربيع الأول', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة',
    'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'
];
const GREG_MONTH_NAMES_AR = [
    'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
    'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
];

function toNoonDate(d) {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12, 0, 0, 0);
}

function toIsoDateKey(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getHijriParts(gregDate) {
    const base = toNoonDate(gregDate || new Date());
    const adj = new Date(base.getTime() + (State.hijriOffset || 0) * 86400000);
    try {
        const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
            day: 'numeric', month: 'numeric', year: 'numeric'
        }).formatToParts(adj);
        const day = parseInt(parts.find(p => p.type === 'day')?.value || '1', 10);
        const month = parseInt(parts.find(p => p.type === 'month')?.value || '1', 10);
        const year = parseInt(parts.find(p => p.type === 'year')?.value || '1448', 10);
        if (!isNaN(day) && !isNaN(month) && !isNaN(year)) {
            return {
                day,
                month,
                year,
                monthName: HIJRI_MONTH_NAMES[month - 1] || `شهر ${month}`,
                formatted: `${day} ${HIJRI_MONTH_NAMES[month - 1] || month} ${year} هـ`
            };
        }
    } catch {
        // Fallback algorithmic approximation below
    }
    const jd = Math.floor(adj.getTime() / 86400000) + 2440588;
    let l = jd - 1948440 + 10632;
    const n = Math.floor((l - 1) / 10631);
    l = l - 10631 * n + 354;
    const j = Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719) + Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
    l = l - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
    const month = Math.floor((24 * l) / 709);
    const day = l - Math.floor((709 * month) / 24);
    const year = 30 * n + j - 30;
    return {
        day,
        month,
        year,
        monthName: HIJRI_MONTH_NAMES[month - 1] || `شهر ${month}`,
        formatted: `${day} ${HIJRI_MONTH_NAMES[month - 1] || month} ${year} هـ`
    };
}

function updateDates() {
    const now = new Date();
    const h = getHijriParts(now);
    const hEl = document.getElementById('hijriDate');
    if (hEl) hEl.textContent = h.formatted;

    const gEl = document.getElementById('gregDate');
    if (gEl) {
        gEl.textContent = 'الموافق: ' + new Intl.DateTimeFormat('ar-EG', {
            weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
        }).format(now);
    }
}


/* ---------- Stats Calculator (Real Data) ---------- */
function calculateRealStats() {
    const today = getTodayKey();
    const totalHabits = State.habits.length || 1;

    // Today's completion %
    let doneToday = 0;
    State.habits.forEach(h => {
        if (State.habitLogs[`${h.id}_${today}`]) doneToday++;
    });
    const todayPct = Math.round((doneToday / totalHabits) * 100);

    // Consecutive streak (days with at least 1 habit or saved accountability)
    let streak = 0;
    const now = new Date();
    for (let i = 0; i < 365; i++) {
        const d = new Date(now);
        d.setDate(d.getDate() - i);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        const anyHabit = State.habits.some(h => State.habitLogs[`${h.id}_${key}`]);
        const anyAcc = State.accHistory[key] && State.accHistory[key].score > 0;
        if (anyHabit || anyAcc) {
            streak++;
        } else if (i > 0) {
            break;
        }
    }

    // 30-day average habit completion %
    let totalChecks = 0;
    let activeDays = 0;
    for (let i = 0; i < 30; i++) {
        const d = new Date(now);
        d.setDate(d.getDate() - i);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        let dayDone = 0;
        State.habits.forEach(h => {
            if (State.habitLogs[`${h.id}_${key}`]) dayDone++;
        });
        if (dayDone > 0) activeDays++;
        totalChecks += dayDone;
    }
    const denom = Math.max(activeDays, 1) * totalHabits;
    const monthPct = activeDays === 0 ? 0 : Math.min(100, Math.round((totalChecks / denom) * 100));

    const khatmaPct = Math.min(100, Math.round((State.khatma.pagesRead / State.khatma.total) * 100));
    return { streak, todayPct, khatmaPct, monthPct };
}


/* ---------- Rendering Engine ---------- */
function renderAll() {
    renderProfileUI();
    renderHome();
    renderQuran();
    renderAzkar();
    renderHabits();
    renderAccountability();
}

function renderPageData(pageId) {
    if (pageId === 'home') renderHome();
    if (pageId === 'quran') renderQuran();
    if (pageId === 'azkar') renderAzkar();
    if (pageId === 'habits') renderHabits();
    if (pageId === 'accountability') renderAccountability();
    if (pageId === 'hifz') initHifzPage();
    if (pageId === 'quiz') initQuizPage();
    if (pageId === 'dictionary') renderDictionary();
    if (pageId === 'radio') initRadioPage();
    if (pageId === 'names') renderNamesOfAllah();
    if (pageId === 'hadiths') renderHadithsAndVirtues();
    if (pageId === 'saudi-mushaf') initSaudiMushafViewer();
    if (pageId === 'duas') renderDuas();
    if (pageId === 'seerah') renderSeerah();
    if (pageId === 'media') renderMediaPage();
    if (pageId === 'calendar') renderCalendarPage();
    if (pageId === 'studio' && window.AnwarStudio) window.AnwarStudio.initStudioPage();
    if (pageId === 'share-good' && window.AnwarStudio) window.AnwarStudio.initShareGoodPage();
    if (pageId === 'tafsir-compare' && window.TafsirCompare) window.TafsirCompare.initPage();
}


function getDailyContentItem() {
    const idx = getDayOfYear() % ANWAR_DATA.dailyContent.length;
    return ANWAR_DATA.dailyContent[idx];
}

function renderHome() {
    renderProfileUI();
    renderHomeSeasonBanner();
    renderHomeAzkarReminder();
    const stats = calculateRealStats();
    document.getElementById('statStreak').textContent = stats.streak;
    document.getElementById('statToday').textContent = stats.todayPct + '%';
    document.getElementById('statKhatma').textContent = stats.khatmaPct + '%';
    document.getElementById('statMonth').textContent = stats.monthPct + '%';

    // Last Read Banner on Home
    const lastBox = document.getElementById('homeLastRead');
    if (lastBox) {
        if (State.lastRead) {
            const action = State.lastRead.type === 'page'
                ? `openPage(${State.lastRead.id})`
                : `openSurah(${State.lastRead.id}, ${State.lastRead.ayah || 1})`;
            lastBox.innerHTML = `
                <div class="panel" style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; border-color:var(--gold-dim);">
                    <div>
                        <div class="dim" style="font-size:0.78rem;">🔖 متابعة القراءة من حيث توقفت</div>
                        <div class="gold-text" style="font-weight:800; font-size:1.05rem;">${escapeHtml(State.lastRead.name)} • آية ${State.lastRead.ayah || 1}</div>
                    </div>
                    <button class="btn-gold" style="padding:8px 16px; font-size:0.85rem;" onclick="${action}">متابعة القراءة ←</button>
                </div>
            `;
        } else {
            lastBox.innerHTML = '';
        }
    }

    const content = getDailyContentItem();
    document.getElementById('dailyWisdom').innerHTML = `
        <div class="panel">
            <div class="section-head">
                <h2 class="gold-text">📖 آية اليوم</h2>
                <div style="display:flex; gap:6px; flex-wrap:wrap;">
                    <button class="chip-btn" onclick="openDailyAyahCard()">🖼️ بطاقة صورة</button>
                    <button class="chip-btn" onclick="openSurah(${content.ayah.surahId || 2})">اقرأ السورة ←</button>
                </div>
            </div>
            <p class="quran-text" style="font-size: 1.4rem;">${content.ayah.text}</p>
            <p class="dim">${content.ayah.surah}</p>
            <div style="background:rgba(212,162,76,0.1); padding:14px; border-radius:14px; margin-top:10px; font-size:0.9rem;">
                <span class="gold-text" style="font-weight:700;">التفسير:</span> ${content.ayah.tafseer}
            </div>
        </div>
        <div class="panel">
            <h2 class="gold-text" style="margin-bottom:10px;">📜 حديث اليوم</h2>
            <p style="line-height:1.8;">${content.hadith.text}</p>
            <p class="dim">${content.hadith.source}</p>
            <p class="dim" style="margin-top:6px;">${content.hadith.explanation}</p>
        </div>
        <div class="panel">
            <h2 class="gold-text" style="margin-bottom:10px;">🤲 دعاء اليوم</h2>
            <p class="quran-text" style="font-size:1.25rem;">${content.dua.text}</p>
            <p class="dim">${content.dua.source}</p>
        </div>
    `;

    document.getElementById('storyContent').innerHTML = `
        <h3 class="gold-text" style="margin-bottom:8px;">${content.story.title}</h3>
        <p style="line-height:1.8; font-size:0.95rem;">${content.story.body}</p>
        <div style="border-right: 3px solid var(--gold); padding-right: 15px; margin-top: 15px; font-style: italic;">
            <span class="gold-text" style="font-weight:700;">العبرة:</span> ${content.story.lesson}
        </div>
    `;
}

function openAyahOfDay() {
    const content = getDailyContentItem();
    document.getElementById('ayahDayContent').innerHTML = `
        <p class="quran-text" style="font-size:1.6rem; color:var(--gold); margin:10px 0;">${content.ayah.text}</p>
        <p class="dim" style="margin-bottom:15px;">${content.ayah.surah}</p>
        <div style="background:rgba(128,128,128,0.08); padding:15px; border-radius:14px; text-align:right; line-height:1.8; margin-bottom:15px;">
            <strong class="gold-text">التدبر والتفسير:</strong> ${content.ayah.tafseer}
        </div>
        <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
            <button class="btn-gold" onclick="closeModal('ayahDayModal'); openSurah(${content.ayah.surahId || 2})">فتح السورة</button>
            <button class="btn-ghost" onclick="closeModal('ayahDayModal'); openDailyAyahCard()">🖼️ بطاقة صورة</button>
            <button class="btn-ghost" onclick="copyText('${escapeHtml(content.ayah.text + ' - ' + content.ayah.surah)}')">📋 نسخ الآية</button>
        </div>
    `;
    openModal('ayahDayModal');
}


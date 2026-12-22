/* Anwar Al-Furqan — Full Azkar (Hisn al-Muslim), Tasbih, Habits & Accountability */

/* ---------- Azkar Engine (Full Hisn al-Muslim 133 Chapters + Audio + Favorites + Sync) ---------- */
const AZKAR_GROUPS = [
    { id: 'morning', name: 'أذكار الصباح', icon: '🌅', chapters: [27] },
    { id: 'evening', name: 'أذكار المساء', icon: '🌇', chapters: [135] },
    { id: 'favorites', name: 'المفضلة وأذكاري', icon: '⭐', chapters: [] },
    { id: 'sleep', name: 'النوم والأحلام', icon: '🌙', chapters: [28, 29, 30, 31] },
    { id: 'wake', name: 'الاستيقاظ', icon: '☀️', chapters: [1] },
    { id: 'prayer', name: 'الصلاة والأذان والوضوء', icon: '🕌', chapters: [8, 9, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 32, 33] },
    { id: 'mosque', name: 'المسجد والمنزل والخلاء', icon: '🕋', chapters: [6, 7, 10, 11, 12, 13, 14] },
    { id: 'ruqyah', name: 'الرقية والحصن والوسوسة', icon: '🛡️', chapters: [40, 42, 45, 88, 124, 125, 126, 128, 130] },
    { id: 'distress', name: 'الهم والكرب والدين', icon: '🤲', chapters: [34, 35, 36, 37, 38, 39, 41, 43, 44, 46, 82, 92, 106] },
    { id: 'food', name: 'الطعام واللباس', icon: '🍽️', chapters: [2, 3, 4, 5, 68, 69, 70, 71, 72, 73, 74, 75, 76] },
    { id: 'travel', name: 'السفر والطقس', icon: '🚗', chapters: [61, 62, 63, 64, 65, 66, 67, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105] },
    { id: 'social', name: 'الآداب والمريض والجنائز', icon: '🤝', chapters: [47, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 77, 78, 79, 80, 81, 83, 84, 85, 86, 87, 89, 90, 91, 93, 94, 108, 109, 110, 111, 112, 113, 114, 122, 123, 127] },
    { id: 'hajj_tasbih', name: 'الاستغفار والحج والتسبيح', icon: '✨', chapters: [107, 115, 116, 117, 118, 119, 120, 121, 131, 132, 133, 134] },
    { id: 'all_chapters', name: 'كل حصن المسلم (133 باباً)', icon: '📚', chapters: null }
];

const AZKAR_ESSENTIAL_SHORT_IDS = new Set([
    'sq_27_75', 'sq_27_76', 'sq_27_330', 'sq_27_331', 'sq_27_77', 'sq_27_79', 'sq_27_86', 'sq_27_87', 'sq_27_88', 'sq_27_91', 'sq_27_98',
    'sq_135_276', 'sq_135_277', 'sq_135_332', 'sq_135_333', 'sq_135_278', 'sq_135_280', 'sq_135_287', 'sq_135_288', 'sq_135_289', 'sq_135_292', 'sq_135_298'
]);

const AZKAR_AUDIO_TRACKS = {
    morning: {
        url: 'https://archive.org/download/AZKAR_MICHARY/sabah_for_mobile.mp3',
        title: '🌅 أذكار الصباح الصوتية',
        sub: 'الشيخ مشاري راشد العفاسي — حصن المسلم'
    },
    evening: {
        url: 'https://archive.org/download/AZKAR_MICHARY/masaa_for_mobile.mp3',
        title: '🌇 أذكار المساء الصوتية',
        sub: 'الشيخ مشاري راشد العفاسي — حصن المسلم'
    },
    travel: {
        url: 'https://archive.org/download/adkar_sabah_masae_safar/dou3ae_safar.mp3',
        title: '🚗 دعاء السفر والركوب',
        sub: 'الشيخ مشاري راشد العفاسي — حصن المسلم'
    }
};

let currentAzkarCat = 'morning';
let currentAzkarChapter = 'all';
let azkarFontScale = parseFloat(localStorage.getItem('anwar_azkarFontScale') || '1') || 1;
let azkarHideDone = localStorage.getItem('anwar_azkarHideDone') === 'true';
let azkarCountDir = localStorage.getItem('anwar_azkarCountDir') || 'down';
let azkarCompactMode = localStorage.getItem('anwar_azkarCompactMode') === 'true';
let azkarShowTrans = localStorage.getItem('anwar_azkarShowTrans') === 'true';
let azkarDigitsMode = localStorage.getItem('anwar_azkarDigits') || 'ar';
let azkarFavs = safeParse('anwar_azkarFavs', ['sq_27_75', 'sq_27_79', 'sq_27_86', 'sq_27_88', 'sq_27_98']);
let customAzkar = safeParse('anwar_customAzkar', []);
let expandedZikrDetails = new Set();
let justCompletedZikrId = null;
let hisnAzkarData = null;
let hisnAzkarPromise = null;
let azkarMeaningsData = null;
let azkarMeaningsPromise = null;
let azkarRenderedLookup = {};
let azkarSpaceBound = false;

const FAMOUS_AZKAR_LIST = [
    { id: 'sq_27_75', cat: 'morning', label: 'آية الكرسي' },
    { id: 'sq_27_79', cat: 'morning', label: 'سيد الاستغفار' },
    { id: 'sq_27_83', cat: 'morning', label: 'حسبي الله لا إله إلا هو' },
    { id: 'sq_27_86', cat: 'morning', label: 'بسم الله الذي لا يضر' },
    { id: 'sq_27_87', cat: 'morning', label: 'رضيت بالله رباً' },
    { id: 'sq_27_297', cat: 'morning', label: 'أعوذ بكلمات الله التامات' },
    { id: 'sq_27_91', cat: 'morning', label: 'سبحان الله وبحمده' },
    { id: 'sq_27_92', cat: 'morning', label: 'لا إله إلا الله وحده لا شريك له' },
    { id: 'sq_27_96', cat: 'morning', label: 'أستغفر الله وأتوب إليه' },
    { id: 'sq_27_98', cat: 'morning', label: 'الصلاة على النبي ﷺ' },
    { id: 'sq_27_84', cat: 'morning', label: 'اللهم إني أسألك العفو والعافية' },
    { id: 'sq_27_88', cat: 'morning', label: 'يا حي يا قيوم برحمتك أستغيث' }
];

function formatAzkarNum(val) {
    const str = String(val ?? '');
    if (azkarDigitsMode !== 'ar') return str;
    const ar = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    return str.replace(/\d/g, d => ar[d]);
}

function ensureHisnAzkarLoaded() {
    if (hisnAzkarData) return Promise.resolve(hisnAzkarData);
    if (!hisnAzkarPromise) {
        hisnAzkarPromise = fetch('assets/data/hisn-azkar.json')
            .then(r => (r.ok ? r.json() : null))
            .then(data => {
                if (data && Array.isArray(data.chapters)) hisnAzkarData = data.chapters;
                return hisnAzkarData;
            })
            .catch(() => null);
    }
    return hisnAzkarPromise;
}

function ensureAzkarMeaningsLoaded() {
    if (azkarMeaningsData) return Promise.resolve(azkarMeaningsData);
    if (!azkarMeaningsPromise) {
        azkarMeaningsPromise = fetch('assets/data/azkar-meanings.json')
            .then(r => (r.ok ? r.json() : null))
            .then(data => {
                if (data && typeof data === 'object') azkarMeaningsData = data;
                return azkarMeaningsData;
            })
            .catch(() => null);
    }
    return azkarMeaningsPromise;
}

function getZikrEnrichedMeaning(id) {
    if (!azkarMeaningsData || !id) return null;
    const zid = String(id).split('_').pop();
    return azkarMeaningsData[zid] || null;
}

function toggleAzkarDailyAlerts() {
    State.azkarAlertsEnabled = !State.azkarAlertsEnabled;
    localStorage.setItem('anwar_azkarAlertsEnabled', String(State.azkarAlertsEnabled));
    if (State.azkarAlertsEnabled && 'Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission().catch(() => {});
    }
    renderAzkar();
    renderHomeAzkarReminder();
}

function checkAzkarDailyAlert(now, fardPrayers) {
    if (!State.azkarAlertsEnabled || !Array.isArray(fardPrayers)) return;
    const fajr = fardPrayers.find(p => p.name === 'الفجر')?.time;
    const dhuhr = fardPrayers.find(p => p.name === 'الظهر')?.time;
    const asr = fardPrayers.find(p => p.name === 'العصر')?.time;
    if (!fajr || !asr) return;

    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const today = getTodayKey();
    let targetCat = null;
    if (hhmm >= fajr && (!dhuhr || hhmm < dhuhr)) targetCat = 'morning';
    else if (hhmm >= asr) targetCat = 'evening';
    if (!targetCat) return;

    const key = `${today}_${targetCat}`;
    if (State.lastAzkarAlertTriggered === key) return;
    const st = getCategoryStats(targetCat);
    if (st.total > 0 && st.done >= st.total) return;

    State.lastAzkarAlertTriggered = key;
    localStorage.setItem('anwar_lastAzkarAlert', key);
    if ('Notification' in window && Notification.permission === 'granted') {
        const title = targetCat === 'morning' ? '🌅 وقت أذكار الصباح — أنوار الفرقان' : '🌇 وقت أذكار المساء — أنوار الفرقان';
        const body = 'حافظ على حصنك اليومي من أذكار الكتاب والسنة.';
        new Notification(title, { body, icon: 'assets/images/logo.png' });
    }
}

function printCurrentAzkarSection() {
    window.print();
}

function playAzkarAudio(key) {
    const tr = AZKAR_AUDIO_TRACKS[key] || AZKAR_AUDIO_TRACKS.morning;
    if (typeof playGlobalAudio === 'function') {
        playGlobalAudio(tr.url, tr.title, tr.sub);
    }
}

function playAzkarCompletionChime(isSectionComplete) {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const notes = isSectionComplete ? [523.25, 659.25, 783.99] : [587.33];
        notes.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.value = freq;
            const start = ctx.currentTime + i * 0.08;
            gain.gain.setValueAtTime(0.001, start);
            gain.gain.exponentialRampToValueAtTime(0.06, start + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.25);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(start);
            osc.stop(start + 0.26);
        });
    } catch {
        // Ignore AudioContext restriction errors silently
    }
}

function getAllKnownAzkarMap() {
    const map = {};
    if (hisnAzkarData) {
        hisnAzkarData.forEach(c => c.items.forEach(it => { map[it.id] = it; }));
    }
    (ANWAR_DATA.azkar.ruqyah || []).forEach(r => {
        if (!map[r.id]) {
            map[r.id] = { id: r.id, text: r.text, count: r.count || 3, isQuran: false, source: r.reward || '', chapter: 'الرقية الشرعية' };
        }
    });
    customAzkar.forEach(c => { map[c.id] = c; });
    return map;
}

function getCategoryStats(catId) {
    if (!hisnAzkarData) return { done: 0, total: 0 };
    const todayMap = getTodayAzkarMap();
    let list = [];
    if (catId === 'favorites') {
        const allMap = getAllKnownAzkarMap();
        list = azkarFavs.map(id => allMap[id]).filter(Boolean);
        customAzkar.forEach(c => { if (!azkarFavs.includes(c.id)) list.push(c); });
    } else {
        const grp = AZKAR_GROUPS.find(g => g.id === catId);
        if (!grp) return { done: 0, total: 0 };
        const chaps = grp.chapters ? grp.chapters.map(n => hisnAzkarData.find(c => c.chapterNum === n)).filter(Boolean) : hisnAzkarData;
        list = chaps.flatMap(c => c.items);
    }
    let done = 0;
    list.forEach(a => { if ((todayMap[a.id] || 0) >= (a.count || 1)) done++; });
    return { done, total: list.length };
}

function getTodayAzkarMap() {
    const today = getTodayKey();
    if (!State.azkarLogs[today]) State.azkarLogs[today] = {};
    return State.azkarLogs[today];
}

function getAzkarItemsForView() {
    const query = (document.getElementById('azkarSearchInput')?.value || '').trim().toLowerCase();
    const chapSel = document.getElementById('azkarChapterSelect');

    if (!hisnAzkarData) {
        if (chapSel) chapSel.style.display = 'none';
        if (currentAzkarCat === 'favorites') return [...customAzkar];
        const fallbackList = query
            ? Object.values(ANWAR_DATA.azkar).flat().filter(a => (a.text + ' ' + (a.reward || '')).toLowerCase().includes(query))
            : (ANWAR_DATA.azkar[currentAzkarCat] || ANWAR_DATA.azkar.morning || []);
        return fallbackList.map(a => ({
            id: a.id,
            text: a.text,
            count: a.count || 1,
            isQuran: false,
            source: a.reward || '',
            chapter: ''
        }));
    }

    if (query) {
        if (chapSel) chapSel.style.display = 'none';
        const allItems = [...customAzkar, ...hisnAzkarData.flatMap(ch => ch.items)];
        return allItems.filter(a =>
            a.text.toLowerCase().includes(query) ||
            (a.source && a.source.toLowerCase().includes(query)) ||
            (a.chapter && a.chapter.toLowerCase().includes(query))
        );
    }

    if (currentAzkarCat === 'favorites') {
        if (chapSel) chapSel.style.display = 'none';
        const allMap = getAllKnownAzkarMap();
        const favItems = azkarFavs.map(id => allMap[id]).filter(Boolean);
        customAzkar.forEach(c => {
            if (!favItems.some(f => f.id === c.id)) favItems.push(c);
        });
        return favItems;
    }

    const grp = AZKAR_GROUPS.find(g => g.id === currentAzkarCat) || AZKAR_GROUPS[0];
    const chaptersInGroup = grp.chapters
        ? grp.chapters.map(num => hisnAzkarData.find(c => c.chapterNum === num)).filter(Boolean)
        : hisnAzkarData;

    if (chapSel) {
        if (chaptersInGroup.length > 1) {
            const totalInGrp = chaptersInGroup.reduce((sum, c) => sum + c.items.length, 0);
            chapSel.innerHTML = `<option value="all">كل أبواب القسم (${chaptersInGroup.length} باباً • ${totalInGrp} ذكراً)</option>` +
                chaptersInGroup.map(c => `<option value="${c.chapterNum}">${c.title} (${c.items.length})</option>`).join('');
            const validChap = chaptersInGroup.some(c => String(c.chapterNum) === String(currentAzkarChapter));
            if (!validChap && currentAzkarChapter !== 'all') currentAzkarChapter = 'all';
            chapSel.value = String(currentAzkarChapter);
            chapSel.style.display = 'inline-block';
        } else {
            currentAzkarChapter = 'all';
            chapSel.style.display = 'none';
        }
    }

    const activeChapters = currentAzkarChapter === 'all'
        ? chaptersInGroup
        : chaptersInGroup.filter(c => String(c.chapterNum) === String(currentAzkarChapter));

    let items = activeChapters.flatMap(c => c.items);
    if ((currentAzkarCat === 'morning' || currentAzkarCat === 'evening') && azkarCompactMode) {
        const filtered = items.filter(a => AZKAR_ESSENTIAL_SHORT_IDS.has(a.id));
        if (filtered.length) items = filtered;
    }
    if (currentAzkarCat === 'ruqyah' && currentAzkarChapter === 'all') {
        const extra = (ANWAR_DATA.azkar.ruqyah || []).map(r => ({
            id: r.id,
            text: r.text,
            count: r.count || 3,
            isQuran: false,
            source: r.reward || 'الرقية الشرعية الثابتة',
            chapter: 'الرقية الشرعية'
        }));
        return [...extra, ...items];
    }
    return items;
}

function formatZikrHtml(text) {
    const escaped = escapeHtml(text || '');
    return escaped.replace(/(بِاللَّهِ|لِلَّهِ|وَاللَّهُ|اللَّهُمَّ|اللَّهُ|اللَّهَ|اللَّهِ)/g, '<span class="azkar-allah">$1</span>');
}

function buildZikrExplanationHtml(item) {
    const srcText = item.source ? escapeHtml(item.source) : 'ورد ثابت عن النبي ﷺ في حصن المسلم للشيخ سعيد القحطاني.';
    const m = getZikrEnrichedMeaning(item.id);
    if (!azkarMeaningsData) {
        ensureAzkarMeaningsLoaded().then((loaded) => {
            if (loaded && State.activePage === 'azkar') renderAzkar();
        });
    }
    let note = '';
    if (item.isQuran) {
        note = 'آية أو سورة كريمة من كتاب الله تعالى يُستحب قراءتها بتدبر وحضور قلب للتحصين والبركة.';
    } else if (item.chapter === 'أذكار الصباح' && item.source && item.source.includes('أمسى')) {
        note = 'تنبّه إلى تبديل ألفاظ الصباح بـ (أمسينا / هذه الليلة) عند قراءته في المساء كما في التخريج.';
    } else if (item.isCustom) {
        note = 'ذكر أو دعاء خاص مضاف إلى قائمتك الشخصية.';
    } else {
        note = `من أذكار باب «${escapeHtml(item.chapter || 'حصن المسلم')}» — المواظبة على الأذكار اليومية طمأنينة للقلب وحصن من السوء.`;
    }
    return `
        <div class="azkar-details-drawer">
            <div><strong class="gold-text">📌 التخريج والفضل:</strong> ${srcText}</div>
            ${m && m.words ? `<div style="margin-top:6px;"><strong class="gold-text">📚 شرح المفردات:</strong> ${escapeHtml(m.words)}</div>` : ''}
            ${m && m.benefits ? `<div style="margin-top:6px;"><strong class="gold-text">✨ الفوائد والثمار:</strong> ${escapeHtml(m.benefits)}</div>` : `<div style="margin-top:4px;"><strong class="gold-text">💡 بيان ومعنى الذكر:</strong> ${note}</div>`}
            ${m && (m.tr || m.en) ? `<div class="azkar-tr-box" style="margin-top:8px;">${m.tr ? `<div class="azkar-tr-line">${escapeHtml(m.tr)}</div>` : ''}${m.en ? `<div>${escapeHtml(m.en)}</div>` : ''}</div>` : ''}
        </div>
    `;
}

function buildInlineTransHtml(item) {
    if (!azkarShowTrans) return '';
    if (!azkarMeaningsData) {
        ensureAzkarMeaningsLoaded().then((loaded) => {
            if (loaded && State.activePage === 'azkar') renderAzkar();
        });
        return '';
    }
    const m = getZikrEnrichedMeaning(item.id);
    if (!m || (!m.tr && !m.en)) return '';
    return `<div class="azkar-tr-box">${m.tr ? `<div class="azkar-tr-line">${escapeHtml(m.tr)}</div>` : ''}${m.en ? `<div>${escapeHtml(m.en)}</div>` : ''}</div>`;
}

function renderFamousAzkarChips() {
    const box = document.getElementById('azkarFamousChips');
    if (!box) return;
    box.innerHTML = FAMOUS_AZKAR_LIST.map(f => `
        <button type="button" class="chip-btn" onclick="openFamousZikr('${f.id}', '${f.cat}')" style="padding:7px 13px; font-size:0.82rem;">
            ✨ ${f.label}
        </button>
    `).join('');
}

function openFamousZikr(id, catId) {
    currentAzkarCat = catId || 'morning';
    currentAzkarChapter = 'all';
    if (azkarCompactMode) azkarCompactMode = false;
    if (azkarHideDone) azkarHideDone = false;
    const searchEl = document.getElementById('azkarSearchInput');
    if (searchEl) searchEl.value = '';
    expandedZikrDetails.add(id);
    ensureAzkarMeaningsLoaded();
    renderAzkar();
    setTimeout(() => {
        const card = document.getElementById(`zikrCard_${id}`);
        if (card) {
            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
            card.classList.add('just-completed');
            setTimeout(() => card.classList.remove('just-completed'), 900);
        }
    }, 60);
}

function bindAzkarKeyboardShortcut() {
    if (azkarSpaceBound) return;
    azkarSpaceBound = true;
    document.addEventListener('keydown', (e) => {
        if (State.activePage !== 'azkar' || e.code !== 'Space') return;
        const tag = (document.activeElement?.tagName || '').toLowerCase();
        if (['input', 'textarea', 'select', 'button', 'a'].includes(tag)) return;
        e.preventDefault();
        tapNextVisibleZikr();
    });
}

function tapNextVisibleZikr() {
    const todayMap = getTodayAzkarMap();
    const items = getAzkarItemsForView();
    const next = items.find(a => (todayMap[a.id] || 0) < (a.count || 1));
    if (!next) return;
    tapAzkar(next.id, next.count || 1);
}

function renderHomeAzkarReminder() {
    const box = document.getElementById('homeAzkarReminder');
    if (!box) return;
    const hr = new Date().getHours();
    const isEvening = hr >= 15 || hr < 3;
    const catId = isEvening ? 'evening' : 'morning';
    const label = isEvening ? '🌇 أذكار المساء اليومية' : '🌅 أذكار الصباح اليومية';
    const stats = getCategoryStats(catId);
    const totalCount = stats.total || 27;
    const doneCount = stats.done;
    const doneAll = totalCount > 0 && doneCount >= totalCount;

    if (!hisnAzkarData) {
        ensureHisnAzkarLoaded().then((loaded) => {
            if (loaded && State.activePage === 'home') renderHomeAzkarReminder();
        });
    }

    box.innerHTML = `
        <div class="panel" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; padding:14px 16px; border-color:${doneAll ? 'rgba(34,197,94,0.45)' : 'var(--gold-dim)'};">
            <div style="min-width:0;">
                <div class="gold-text" style="font-weight:900; font-size:0.95rem;">${label}</div>
                <div class="dim" style="font-size:0.8rem;">${doneAll ? `✅ تقبل الله! أتممت ورد اليوم (${formatAzkarNum(doneCount)}/${formatAzkarNum(totalCount)})` : `أنجزت ${formatAzkarNum(doneCount)} من ${formatAzkarNum(totalCount)} ذكراً — حصنك اليومي من الكتاب والسنة`}</div>
            </div>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                <button type="button" class="btn-gold" style="padding:7px 14px; font-size:0.82rem;" onclick="currentAzkarCat='${catId}'; window.location.hash='#azkar';">${doneAll ? 'مراجعة الأذكار' : 'ابدأ القراءة'}</button>
                <button type="button" class="btn-ghost" style="padding:7px 12px; font-size:0.82rem;" onclick="playAzkarAudio('${catId}')">🎧 استماع</button>
                <button type="button" class="chip-btn ${State.azkarAlertsEnabled ? 'btn-gold' : ''}" onclick="toggleAzkarDailyAlerts()" title="تفعيل التذكير بعد الفجر والعصر">${State.azkarAlertsEnabled ? '🔔 التنبيه مفعّل' : '🔕 تنبيه يومي'}</button>
            </div>
        </div>
    `;
}

function syncAzkarCompletionWithHabits(catId, doneCount, totalCount) {
    if (!totalCount || doneCount < totalCount) return;
    const today = getTodayKey();
    let changed = false;

    if (catId === 'morning') {
        const habit = State.habits.find(h => h.id === 'h2' || h.name.includes('الصباح'));
        if (habit && !State.habitLogs[`${habit.id}_${today}`]) {
            State.habitLogs[`${habit.id}_${today}`] = true;
            changed = true;
        }
    } else if (catId === 'evening') {
        const habit = State.habits.find(h => h.id === 'h3' || h.name.includes('المساء'));
        if (habit && !State.habitLogs[`${habit.id}_${today}`]) {
            State.habitLogs[`${habit.id}_${today}`] = true;
            changed = true;
        }
    }

    if (catId === 'morning' || catId === 'evening') {
        const accEntry = getTodayAccEntry();
        if (accEntry.answers.q_azkar !== 'yes') {
            accEntry.answers.q_azkar = 'yes';
            accEntry.score = computeAccScore(accEntry.answers);
            localStorage.setItem('anwar_accHistory', JSON.stringify(State.accHistory));
        }
    }

    if (changed) {
        localStorage.setItem('anwar_habitLogs', JSON.stringify(State.habitLogs));
    }
}

function renderAzkar() {
    bindAzkarKeyboardShortcut();
    renderFamousAzkarChips();
    const tabs = document.getElementById('azkarTabs');
    if (tabs) {
        tabs.innerHTML = AZKAR_GROUPS.map(c => {
            const st = getCategoryStats(c.id);
            const badge = st.total > 0 ? ` <small style="opacity:0.82;">(${formatAzkarNum(st.done)}/${formatAzkarNum(st.total)})</small>` : '';
            return `
                <button class="btn-ghost ${currentAzkarCat === c.id ? 'btn-gold' : ''}" onclick="setAzkarCat('${c.id}')" style="white-space:nowrap; font-size:0.83rem; padding:7px 12px;">
                    ${c.icon} ${c.name}${badge}
                </button>
            `;
        }).join('');
    }

    const alertBtn = document.getElementById('azkarAlertToggleBtn');
    if (alertBtn) {
        alertBtn.classList.toggle('btn-gold', State.azkarAlertsEnabled);
        alertBtn.textContent = State.azkarAlertsEnabled ? '🔔 تنبيه الصباح والمساء: مفعّل' : '🔕 تفعيل تنبيه الأذكار';
    }

    const transBtn = document.getElementById('azkarTransToggleBtn');
    if (transBtn) {
        transBtn.classList.toggle('btn-gold', azkarShowTrans);
    }

    const digitsBtn = document.getElementById('azkarDigitsBtn');
    if (digitsBtn) {
        digitsBtn.textContent = azkarDigitsMode === 'ar' ? '🔢 الأرقام: ١٢٣' : '🔢 الأرقام: 123';
    }

    const hideBtn = document.getElementById('azkarHideDoneBtn');
    if (hideBtn) {
        hideBtn.classList.toggle('btn-gold', azkarHideDone);
        hideBtn.textContent = azkarHideDone ? '👁️ إظهار الكل' : '👁️ إخفاء المنجز';
    }

    const dirBtn = document.getElementById('azkarCountDirBtn');
    if (dirBtn) {
        dirBtn.textContent = azkarCountDir === 'up' ? '🔄 تصاعدي' : '🔄 تنازلي';
    }

    const shortBtn = document.getElementById('azkarShortToggleBtn');
    if (shortBtn) {
        const showShort = currentAzkarCat === 'morning' || currentAzkarCat === 'evening';
        shortBtn.style.display = showShort ? 'inline-flex' : 'none';
        shortBtn.classList.toggle('btn-gold', azkarCompactMode);
        shortBtn.textContent = azkarCompactMode ? `⚡ الكامل (${formatAzkarNum(27)})` : `⚡ المختصر (${formatAzkarNum(11)})`;
    }

    if (!hisnAzkarData) {
        ensureHisnAzkarLoaded().then((loaded) => {
            if (loaded && State.activePage === 'azkar') renderAzkar();
        });
    }

    const todayMap = getTodayAzkarMap();
    const items = getAzkarItemsForView();
    azkarRenderedLookup = {};
    items.forEach(a => { azkarRenderedLookup[a.id] = a; });

    let completed = 0;
    let totalRepeatsRequired = 0;
    let remainingRepeatsTotal = 0;
    const total = items.length;
    const ringCircumference = 163.36;
    const fontPx = (1.06 * azkarFontScale).toFixed(2);
    const showChapterBadge = currentAzkarCat !== 'morning' && currentAzkarCat !== 'evening';

    const visibleCards = items.map((a, idx) => {
        const progress = todayMap[a.id] || 0;
        const target = a.count || 1;
        totalRepeatsRequired += target;
        const remaining = Math.max(0, target - progress);
        remainingRepeatsTotal += remaining;
        const done = progress >= target;
        if (done) completed++;
        if (done && azkarHideDone) return '';

        const ratio = Math.min(1, progress / target);
        const offset = (ringCircumference * (1 - ratio)).toFixed(2);
        const isFav = azkarFavs.includes(a.id);
        const isExpanded = expandedZikrDetails.has(a.id);
        const justDone = justCompletedZikrId === a.id ? 'just-completed' : '';
        const ringDisplay = done ? '✓' : (azkarCountDir === 'up' ? `${formatAzkarNum(progress)}/${formatAzkarNum(target)}` : formatAzkarNum(remaining));
        const favReorderBtns = currentAzkarCat === 'favorites'
            ? `<button type="button" class="chip-btn" onclick="moveFavoriteZikr('${a.id}', -1)" title="تقديم لأعلى">▲</button><button type="button" class="chip-btn" onclick="moveFavoriteZikr('${a.id}', 1)" title="تأخير لأسفل">▼</button>`
            : '';
        const customDelBtn = a.isCustom
            ? `<button type="button" class="chip-btn" style="color:var(--error);" onclick="deleteCustomZikr('${a.id}')" title="حذف الذكر المضاف">🗑️</button>`
            : '';

        return `
            <article id="zikrCard_${a.id}" class="azkar-pro-card ${done ? 'done' : ''} ${a.isQuran ? 'is-quran' : ''} ${justDone}">
                <div class="azkar-pro-head">
                    <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
                        <span class="chip-btn" style="font-size:0.74rem; font-weight:800;">${formatAzkarNum(idx + 1)} / ${formatAzkarNum(total)}</span>
                        <span class="chip-btn" style="font-size:0.74rem; color:var(--gold); border-color:var(--gold-dim);">${formatAzkarNum(target)} ×</span>
                        ${a.isQuran ? '<span class="chip-btn" style="font-size:0.72rem; border-color:var(--gold);">📖 قرآن كريم</span>' : ''}
                        ${showChapterBadge && a.chapter ? `<span class="dim" style="font-size:0.74rem;">• ${escapeHtml(a.chapter)}</span>` : ''}
                    </div>
                    <div style="display:flex; gap:5px; align-items:center;">
                        ${favReorderBtns}
                        ${customDelBtn}
                        <button type="button" class="chip-btn azkar-fav-btn ${isFav ? 'active' : ''}" onclick="toggleZikrFav('${a.id}')" title="حفظ في المفضلة">${isFav ? '★ مفضل' : '☆ مفضلة'}</button>
                    </div>
                </div>
                <div class="azkar-pro-body" onclick="tapAzkar('${a.id}', ${target})">
                    <p class="azkar-pro-text" style="font-size:${fontPx}rem;">${formatZikrHtml(a.text)}</p>
                    <button type="button" class="azkar-ring-btn" onclick="event.stopPropagation(); tapAzkar('${a.id}', ${target})" aria-label="العدّاد ${ringDisplay}">
                        <svg viewBox="0 0 60 60" aria-hidden="true">
                            <circle class="azkar-ring-bg" cx="30" cy="30" r="26"></circle>
                            <circle class="azkar-ring-fg" cx="30" cy="30" r="26" stroke-dasharray="${ringCircumference}" stroke-dashoffset="${offset}"></circle>
                        </svg>
                        <span style="${azkarCountDir === 'up' && !done && target >= 10 ? 'font-size:0.72rem;' : ''}">${ringDisplay}</span>
                    </button>
                </div>
                ${buildInlineTransHtml(a)}
                ${a.source ? `<div class="azkar-src-box">📖 ${escapeHtml(a.source)}</div>` : ''}
                ${isExpanded ? buildZikrExplanationHtml(a) : ''}
                <div class="azkar-pro-foot">
                    <span class="dim" style="font-size:0.76rem;">${done ? '✅ اكتمل الذكر بفضل الله' : `اضغط للعدّ (${formatAzkarNum(progress)} / ${formatAzkarNum(target)})`}</span>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                        <button type="button" class="chip-btn ${isExpanded ? 'btn-gold' : ''}" onclick="toggleZikrDetails('${a.id}')">📖 الشرح</button>
                        <button type="button" class="chip-btn" onclick="openZikrCardModal('${a.id}')">🖼️ صورة</button>
                        <button type="button" class="chip-btn" onclick="copyZikrById('${a.id}', this)">📋 نسخ</button>
                        <button type="button" class="chip-btn" onclick="shareZikrById('${a.id}')">📤 مشاركة</button>
                    </div>
                </div>
            </article>
        `;
    }).filter(Boolean).join('');

    const compBanner = document.getElementById('azkarCompletionBanner');
    if (compBanner) {
        if (total > 0 && completed >= total) {
            const extraSyncNote = (currentAzkarCat === 'morning' || currentAzkarCat === 'evening')
                ? 'وتم تسجيل الإنجاز تلقائياً في العادات والمحاسبة اليومية!'
                : 'تقبل الله منك وجعله في ميزان حسناتك.';
            compBanner.style.display = 'flex';
            compBanner.className = 'azkar-complete-banner fade-in';
            compBanner.innerHTML = `
                <div>
                    <strong class="gold-text">🌟 تقبّل الله منك! أتممت أذكار هذا القسم (${formatAzkarNum(completed)}/${formatAzkarNum(total)})</strong>
                    <div class="dim" style="font-size:0.8rem;">${extraSyncNote}</div>
                </div>
                <button type="button" class="btn-ghost" style="padding:6px 12px; font-size:0.8rem;" onclick="resetCurrentAzkarCat()">↺ إعادة القسم</button>
            `;
        } else {
            compBanner.style.display = 'none';
            compBanner.innerHTML = '';
        }
    }

    const listEl = document.getElementById('azkarList');
    if (listEl) {
        if (!total) {
            listEl.innerHTML = currentAzkarCat === 'favorites'
                ? `<div class="panel" style="text-align:center;"><p class="dim">قائمة المفضلة فارغة حالياً — اضغط «☆ مفضلة» على أي ذكر أو أضف ذكراً خاصاً من زر «➕ ذكر خاص».</p></div>`
                : `<div class="panel" style="text-align:center;"><p class="dim">لا توجد أذكار مطابقة لعبارة البحث الحالية.</p></div>`;
        } else if (!visibleCards && azkarHideDone) {
            listEl.innerHTML = `<div class="panel" style="text-align:center;"><p class="gold-text" style="font-weight:800;">🎉 ما شاء الله! أتممت جميع أذكار هذا القسم (${formatAzkarNum(total)}/${formatAzkarNum(total)}).</p><button class="btn-ghost" onclick="toggleAzkarHideDone()">👁️ إظهار الأذكار</button></div>`;
        } else {
            listEl.innerHTML = visibleCards;
        }
    }

    const summary = document.getElementById('azkarCatSummary');
    if (summary) summary.textContent = `أنجزت ${formatAzkarNum(completed)} من ${formatAzkarNum(total)} أذكار اليوم`;
    const repEl = document.getElementById('azkarRepeatsSummary');
    if (repEl) repEl.textContent = `مجموع التكرار: ${formatAzkarNum(totalRepeatsRequired)} • متبقي: ${formatAzkarNum(remainingRepeatsTotal)}`;
    const bar = document.getElementById('azkarCatProgressBar');
    if (bar) bar.style.width = `${total ? Math.round((completed / total) * 100) : 0}%`;

    renderTasbih();
}

function setAzkarCat(id) {
    currentAzkarCat = id;
    currentAzkarChapter = 'all';
    const searchEl = document.getElementById('azkarSearchInput');
    if (searchEl && searchEl.value) searchEl.value = '';
    renderAzkar();
}

function setAzkarChapter(chapNum) {
    currentAzkarChapter = chapNum || 'all';
    renderAzkar();
}

function adjustAzkarFont(delta) {
    azkarFontScale = Math.max(0.85, Math.min(1.55, +(azkarFontScale + delta).toFixed(2)));
    localStorage.setItem('anwar_azkarFontScale', String(azkarFontScale));
    renderAzkar();
}

function toggleAzkarHideDone() {
    azkarHideDone = !azkarHideDone;
    localStorage.setItem('anwar_azkarHideDone', String(azkarHideDone));
    renderAzkar();
}

function toggleAzkarCountDir() {
    azkarCountDir = azkarCountDir === 'down' ? 'up' : 'down';
    localStorage.setItem('anwar_azkarCountDir', azkarCountDir);
    renderAzkar();
}

function toggleAzkarCompactMode() {
    azkarCompactMode = !azkarCompactMode;
    localStorage.setItem('anwar_azkarCompactMode', String(azkarCompactMode));
    renderAzkar();
}

function toggleAzkarShowTrans() {
    azkarShowTrans = !azkarShowTrans;
    localStorage.setItem('anwar_azkarShowTrans', String(azkarShowTrans));
    if (azkarShowTrans && !azkarMeaningsData) ensureAzkarMeaningsLoaded();
    renderAzkar();
}

function toggleAzkarDigits() {
    azkarDigitsMode = azkarDigitsMode === 'ar' ? 'en' : 'ar';
    localStorage.setItem('anwar_azkarDigits', azkarDigitsMode);
    renderAzkar();
    renderHomeAzkarReminder();
}

function toggleZikrDetails(id) {
    if (expandedZikrDetails.has(id)) expandedZikrDetails.delete(id);
    else expandedZikrDetails.add(id);
    renderAzkar();
}

function toggleZikrFav(id) {
    const idx = azkarFavs.indexOf(id);
    if (idx >= 0) azkarFavs.splice(idx, 1);
    else azkarFavs.unshift(id);
    localStorage.setItem('anwar_azkarFavs', JSON.stringify(azkarFavs));
    renderAzkar();
}

function moveFavoriteZikr(id, dir) {
    const idx = azkarFavs.indexOf(id);
    if (idx < 0) return;
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= azkarFavs.length) return;
    const tmp = azkarFavs[idx];
    azkarFavs[idx] = azkarFavs[nextIdx];
    azkarFavs[nextIdx] = tmp;
    localStorage.setItem('anwar_azkarFavs', JSON.stringify(azkarFavs));
    renderAzkar();
}

function toggleCustomZikrForm(forceState) {
    const box = document.getElementById('customZikrForm');
    if (!box) return;
    const show = typeof forceState === 'boolean' ? forceState : box.style.display === 'none';
    box.style.display = show ? 'block' : 'none';
    if (show) document.getElementById('customZikrText')?.focus();
}

function submitCustomZikr() {
    const text = (document.getElementById('customZikrText')?.value || '').trim();
    const count = Math.max(1, Math.min(1000, parseInt(document.getElementById('customZikrCount')?.value || '1', 10) || 1));
    const source = (document.getElementById('customZikrSource')?.value || '').trim() || 'ذكر مضاف في مفضلة المستخدم';
    if (!text) return;
    const item = {
        id: 'cz_' + Date.now(),
        text,
        count,
        isQuran: false,
        isCustom: true,
        source,
        chapter: 'أذكاري الخاصة'
    };
    customAzkar.unshift(item);
    if (!azkarFavs.includes(item.id)) azkarFavs.unshift(item.id);
    localStorage.setItem('anwar_customAzkar', JSON.stringify(customAzkar));
    localStorage.setItem('anwar_azkarFavs', JSON.stringify(azkarFavs));
    document.getElementById('customZikrText').value = '';
    document.getElementById('customZikrSource').value = '';
    toggleCustomZikrForm(false);
    setAzkarCat('favorites');
}

function deleteCustomZikr(id) {
    customAzkar = customAzkar.filter(c => c.id !== id);
    azkarFavs = azkarFavs.filter(f => f !== id);
    localStorage.setItem('anwar_customAzkar', JSON.stringify(customAzkar));
    localStorage.setItem('anwar_azkarFavs', JSON.stringify(azkarFavs));
    renderAzkar();
}

function openZikrCardModal(id) {
    const item = azkarRenderedLookup[id];
    if (!item) return;
    const refLabel = `${item.chapter || 'حصن المسلم'} • (${item.count} ×)`;
    openAyahCard(item.text, refLabel, {
        isQuran: !!item.isQuran,
        modalTitle: '🖼️ بطاقة ذكر للمشاركة',
        downloadName: `zikr-${item.id}.png`
    });
}

function copyZikrById(id, btn) {
    const item = azkarRenderedLookup[id];
    if (!item) return;
    const text = item.source ? `${item.text}\n(${item.source})` : item.text;
    navigator.clipboard?.writeText(text).then(() => {
        if (btn) {
            const orig = btn.textContent;
            btn.textContent = '✓ تم النسخ';
            setTimeout(() => { btn.textContent = orig; }, 1400);
        }
    }).catch(() => {});
}

function shareZikrById(id) {
    const item = azkarRenderedLookup[id];
    if (!item) return;
    const text = `${item.text}\n${item.source ? item.source + '\n' : ''}— أنوار الفرقان`;
    if (navigator.share) {
        navigator.share({ title: item.chapter || 'أذكار حصن المسلم', text }).catch(() => {});
    } else {
        copyZikrById(id, null);
        showToast('تم نسخ الذكر إلى الحافظة لمشاركته.', 'success');
    }
}

function tapAzkar(id, target) {
    const todayMap = getTodayAzkarMap();
    const cur = todayMap[id] || 0;
    if (cur < target) {
        todayMap[id] = cur + 1;
        const justFinishedZikr = cur + 1 >= target;
        justCompletedZikrId = justFinishedZikr ? id : null;
        localStorage.setItem('anwar_azkarLogs', JSON.stringify(State.azkarLogs));

        const items = getAzkarItemsForView();
        const doneNow = items.filter(a => (todayMap[a.id] || 0) >= (a.count || 1)).length;
        const sectionDone = items.length > 0 && doneNow >= items.length;
        if (sectionDone) {
            syncAzkarCompletionWithHabits(currentAzkarCat, doneNow, items.length);
            playAzkarCompletionChime(true);
        } else if (justFinishedZikr) {
            playAzkarCompletionChime(false);
        }

        renderAzkar();
        if (State.activePage === 'azkar') renderHomeAzkarReminder();
        if (justCompletedZikrId) {
            setTimeout(() => { justCompletedZikrId = null; }, 700);
        }
        if (window.navigator.vibrate) window.navigator.vibrate(justFinishedZikr ? [70, 40, 70] : 30);
    }
}

function resetCurrentAzkarCat() {
    const todayMap = getTodayAzkarMap();
    const items = getAzkarItemsForView();
    items.forEach(a => { delete todayMap[a.id]; });
    localStorage.setItem('anwar_azkarLogs', JSON.stringify(State.azkarLogs));
    renderAzkar();
}

function renderTasbih() {
    document.getElementById('tasbihCount').textContent = formatAzkarNum(State.tasbih.count);
    document.getElementById('tasbihTotal').textContent = formatAzkarNum(State.tasbih.total);
    document.getElementById('tasbihPhraseLabel').textContent = State.tasbih.phrase;
    document.getElementById('tasbihTargetLbl').textContent = `الهدف: ${formatAzkarNum(State.tasbih.target)}`;

    const pct = Math.min(100, Math.round((State.tasbih.count / State.tasbih.target) * 100));
    document.getElementById('tasbihPercentLbl').textContent = formatAzkarNum(pct) + '%';
    document.getElementById('tasbihBar').style.width = pct + '%';

    document.querySelectorAll('.tasbih-target-btn[data-target]').forEach(btn => {
        const t = parseInt(btn.getAttribute('data-target'), 10) || 33;
        btn.textContent = formatAzkarNum(t);
        btn.classList.toggle('btn-gold', State.tasbih.target === t);
    });

    document.getElementById('tasbihPhrases').innerHTML = ANWAR_DATA.tasbihPhrases.map(p => `
        <button class="btn-ghost ${State.tasbih.phrase === p.text ? 'btn-gold' : ''}"
                onclick="setTasbihPhrase('${p.text.replace(/'/g, "\\'")}', ${p.target})" style="font-size: 0.72rem; padding: 8px 6px;">
            ${p.text}
        </button>
    `).join('');
}

function tapTasbih() {
    State.tasbih.count++;
    State.tasbih.total++;
    saveTasbih();
    renderTasbih();
    if (window.navigator.vibrate) {
        window.navigator.vibrate(State.tasbih.count === State.tasbih.target ? [100, 50, 100] : 25);
    }
}

function setTasbihPhrase(txt, target) {
    State.tasbih.phrase = txt;
    State.tasbih.target = target;
    State.tasbih.count = 0;
    saveTasbih();
    renderTasbih();
}

function setTasbihTarget(t) {
    State.tasbih.target = t;
    saveTasbih();
    renderTasbih();
}

function resetTasbih() {
    State.tasbih.count = 0;
    saveTasbih();
    renderTasbih();
}

function saveTasbih() {
    localStorage.setItem('anwar_tasbih', JSON.stringify(State.tasbih));
}

/* ---------- Habits Engine ---------- */
function renderHabits() {
    const table = document.getElementById('habitsTable');
    const days = [];
    const now = new Date();
    const todayKey = getTodayKey();

    for (let i = 6; i >= 0; i--) {
        const d = new Date(now);
        d.setDate(d.getDate() - i);
        days.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`);
    }

    let html = `<thead><tr><th></th>`;
    days.forEach(d => {
        const dayNum = d.split('-')[2];
        html += `<th class="dim" style="font-size:0.75rem;">${dayNum}</th>`;
    });
    html += `</tr></thead><tbody>`;

    State.habits.forEach(h => {
        html += `<tr><td class="habit-name-cell">${escapeHtml(h.icon)} ${escapeHtml(h.name)}</td>`;
        days.forEach(d => {
            const key = `${h.id}_${d}`;
            const done = State.habitLogs[key];
            const isToday = d === todayKey;
            html += `<td><div class="habit-dot ${done ? 'done' : ''} ${isToday ? 'today' : ''}" onclick="toggleHabit('${h.id}', '${d}')"></div></td>`;
        });
        html += `</tr>`;
    });
    html += `</tbody>`;
    table.innerHTML = html;
    renderHabitManageList();
}

function toggleHabit(id, date) {
    const key = `${id}_${date}`;
    State.habitLogs[key] = !State.habitLogs[key];
    localStorage.setItem('anwar_habitLogs', JSON.stringify(State.habitLogs));
    renderHabits();
    renderHome();
}

function showAddHabit() {
    document.getElementById('newHabitName').value = '';
    openModal('habitModal');
}

function submitNewHabit() {
    const icon = document.getElementById('newHabitIcon').value.trim() || '🌟';
    const name = document.getElementById('newHabitName').value.trim();
    if (!name) return;

    State.habits.push({ id: 'h_' + Date.now(), icon, name });
    localStorage.setItem('anwar_habits', JSON.stringify(State.habits));
    closeModal('habitModal');
    renderHabits();
    renderHome();
}

function toggleHabitManage() {
    const panel = document.getElementById('habitManagePanel');
    panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
    renderHabitManageList();
}

function renderHabitManageList() {
    const box = document.getElementById('habitManageList');
    if (!box) return;
    box.innerHTML = State.habits.map(h => `
        <div style="display:flex; justify-content:space-between; align-items:center; padding:10px; border-bottom:1px solid var(--border-color); gap:8px;">
            <span>${escapeHtml(h.icon)} <b>${escapeHtml(h.name)}</b></span>
            <button class="btn-ghost" style="padding:4px 10px; color:var(--error); border-color:rgba(239,68,68,0.3);" onclick="deleteHabit('${h.id}')">حذف</button>
        </div>
    `).join('');
}

function deleteHabit(id) {
    if (State.habits.length <= 1) {
        showToast('يجب إبقاء عادة واحدة على الأقل.', 'warn');
        return;
    }
    State.habits = State.habits.filter(h => h.id !== id);
    localStorage.setItem('anwar_habits', JSON.stringify(State.habits));
    renderHabits();
    renderHome();
}

/* ---------- Accountability Engine (Real Daily & Weekly History) ---------- */
function getTodayAccEntry() {
    const today = getTodayKey();
    if (!State.accHistory[today]) {
        State.accHistory[today] = { answers: {}, wins: '', plan: '', score: 0 };
    }
    return State.accHistory[today];
}

function computeAccScore(answers) {
    let total = 0;
    let yesCount = 0;
    ANWAR_DATA.accountabilityQuestions.forEach(cat => {
        cat.questions.forEach(q => {
            total++;
            if (answers[q.id] === 'yes') yesCount++;
        });
    });
    return total ? Math.round((yesCount / total) * 100) : 0;
}

function renderAccountability() {
    const todayAcc = getTodayAccEntry();
    const container = document.getElementById('accQuestions');
    let totalQs = 0;
    let answered = 0;

    container.innerHTML = ANWAR_DATA.accountabilityQuestions.map(cat => `
        <div style="margin-bottom: 20px;">
            <h4 class="gold-text" style="margin-bottom:10px; font-size:0.95rem;">${cat.category}</h4>
            ${cat.questions.map(q => {
                totalQs++;
                const ans = todayAcc.answers[q.id];
                if (ans) answered++;
                return `
                    <div style="background:rgba(128,128,128,0.06); padding:12px; border-radius:12px; margin-bottom:8px; display:flex; justify-content:space-between; align-items:center; gap:10px;">
                        <p style="font-size:0.88rem; margin:0;">${q.text}</p>
                        <div style="display:flex; gap:5px; flex-shrink:0;">
                            <button class="btn-ghost ${ans === 'yes' ? 'btn-gold' : ''}" onclick="setAcc('${q.id}', 'yes')" style="padding:5px 12px; font-size:0.75rem; border-radius:8px;">نعم</button>
                            <button class="btn-ghost ${ans === 'no' ? 'btn-gold' : ''}" onclick="setAcc('${q.id}', 'no')" style="padding:5px 12px; font-size:0.75rem; border-radius:8px;">لا</button>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `).join('');

    const score = computeAccScore(todayAcc.answers);
    todayAcc.score = score;

    document.getElementById('accCount').textContent = `${answered}/${totalQs}`;
    document.getElementById('accPercent').textContent = score + '%';
    document.getElementById('accBar').style.width = score + '%';

    document.getElementById('accWins').value = todayAcc.wins || '';
    document.getElementById('accPlan').value = todayAcc.plan || '';

    renderAccWeek();
}

function setAcc(id, val) {
    const todayAcc = getTodayAccEntry();
    todayAcc.answers[id] = val;
    todayAcc.score = computeAccScore(todayAcc.answers);
    saveAcc();
    renderAccountability();
}

function saveAccountability() {
    const todayAcc = getTodayAccEntry();
    todayAcc.wins = document.getElementById('accWins').value;
    todayAcc.plan = document.getElementById('accPlan').value;
    todayAcc.score = computeAccScore(todayAcc.answers);
    saveAcc();
    renderAccWeek();
    renderHome();
    document.getElementById('accStatus').textContent = 'تم حفظ محاسبة اليوم بنجاح ✓';
    setTimeout(() => { document.getElementById('accStatus').textContent = ''; }, 3000);
}

function saveAcc() {
    localStorage.setItem('anwar_accHistory', JSON.stringify(State.accHistory));
}

function renderAccWeek() {
    const container = document.getElementById('accWeek');
    const dayNames = ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'];
    const now = new Date();
    let html = '';

    for (let i = 6; i >= 0; i--) {
        const d = new Date(now);
        d.setDate(d.getDate() - i);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        const score = State.accHistory[key] ? (State.accHistory[key].score || 0) : 0;
        const barH = Math.max(8, Math.round((score / 100) * 95));
        html += `
            <div style="display:flex; flex-direction:column; align-items:center; gap:5px; flex:1;" title="${key}: ${score}%">
                <span class="dim" style="font-size:0.65rem;">${score}%</span>
                <div style="width:100%; height:95px; background:rgba(128,128,128,0.12); border-radius:8px; position:relative; overflow:hidden; display:flex; align-items:flex-end;">
                    <div style="width:100%; background:var(--grad-gold); height:${barH}px; border-radius:8px; transition:height 0.4s ease;"></div>
                </div>
                <span class="dim" style="font-size:0.7rem;">${dayNames[d.getDay()]}</span>
            </div>
        `;
    }
    container.innerHTML = html;
}


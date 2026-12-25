/* Anwar Al-Furqan — Unified PDF.js Library Viewer (Mushafs, Tafsirs, Hadith Books)
 * Upgraded with ALL top Shammarli Google Play app features:
 *  - Reading color modes (Normal / Sepia / Dark Night / Muted)
 *  - Auto-Scroll hands-free reading with adjustable speed (1x..5x)
 *  - Wake Lock API (Keep Screen On)
 *  - 2-page facing Spread view with center spine shadow + Right/Left badges
 *  - Fit-to-Width & Fullscreen & PC keyboard shortcuts
 *  - Multiple named PDF bookmarks per book
 *  - Verified Shammarli 522-page Surah/Juz/Hizb/15-Sajdah/4-Saktat index
 *  - Split "صفحة وكتاب" view (PDF side-by-side with Audio + Tafsir + Sajdat)
 */

const PDF_BOOKS = {
    saudi: {
        category: 'mushaf',
        url: 'assets/books/saudi-mushaf.pdf',
        title: '📖 المصحف — الطبعة السعودية (مصحف المدينة)',
        subtitle: 'طبعة مجمع الملك فهد لطباعة المصحف الشريف (برواية حفص — 640 صفحة) داخل عارض PDF التفاعلي',
        downloadName: 'مصحف_المدينة_المنورة_السعودي.pdf',
        hasSurahJump: true,
        indexType: 'saudi',
        offset: 3
    },
    shammarli: {
        category: 'mushaf',
        url: 'assets/books/shammarli.pdf',
        embedUrl: 'https://archive.org/embed/hdd_20210401_20210401',
        remoteDownloadUrl: 'https://archive.org/download/hdd_20210401_20210401/%D9%83%D8%AA%D8%A7%D8%A8%20%D9%85%D8%B5%D8%AD%D9%81%20%D8%A7%D9%84%D8%B4%D9%85%D8%B1%D9%84%D9%8A%20%D8%A7%D9%84%D8%A7%D8%B5%D8%AF%D8%A7%D8%B1%20%D8%A7%D9%84%D8%A7%D9%88%D9%84.%20HDD.pdf',
        title: '📖 المصحف — طبعة الشمرلي المصرية',
        subtitle: 'المصحف الشريف طبعة الشمرلي (522 صفحة) مع فهرس السور والأجزاء والسجدات ووضع صفحتين والتمرير التلقائي',
        downloadName: 'المصحف_الشريف_طبعة_الشمرلي.pdf',
        hasSurahJump: true,
        indexType: 'shammarli',
        offset: 0
    },
    jalalayn: {
        category: 'tafsir',
        url: 'assets/books/jalalayn.pdf',
        title: '📘 التفسير — تفسير الجلالين مع أسباب النزول',
        subtitle: 'للإمامين جلال الدين المحلي وجلال الدين السيوطي — عرض وتصفح مباشر بصيغة PDF',
        downloadName: 'تفسير_الجلالين_PDF.pdf',
        hasSurahJump: false,
        offset: 0
    },
    'ibn-kathir': {
        category: 'tafsir',
        url: 'assets/books/ibn-kathir.pdf',
        embedUrl: 'https://archive.org/embed/20250513_20250513_1323',
        remoteDownloadUrl: 'https://archive.org/download/20250513_20250513_1323/%D8%AA%D9%81%D8%B3%D9%8A%D8%B1%20%D8%A7%D9%84%D9%82%D8%B1%D8%A2%D9%86%20%D8%A7%D9%84%D8%B9%D8%B8%D9%8A%D9%85%20%D8%AA%D9%81%D8%B3%D9%8A%D8%B1%20%D8%A7%D8%A8%D9%86%20%D9%83%D8%AB%D9%8A%D8%B1.pdf',
        title: '📙 التفسير — تفسير القرآن العظيم (ابن كثير)',
        subtitle: 'للحافظ أبي الفداء إسماعيل بن كثير — النسخة الكاملة (2061 صفحة) داخل عارض PDF التفاعلي',
        downloadName: 'تفسير_ابن_كثير_كاملاً.pdf',
        hasSurahJump: false,
        offset: 0
    },
    tabari: {
        category: 'tafsir',
        volumes: 12,
        getUrl: (vol) => `assets/books/tabari/tabari-${String(vol).padStart(2, '0')}.pdf`,
        embedUrl: 'https://archive.org/embed/tafsir-al-tabari',
        getRemoteDownloadUrl: (vol) => `https://archive.org/download/tafsir-al-tabari/%D8%AA%D9%81%D8%B3%D9%8A%D8%B1%20%D8%A7%D9%84%D8%B7%D8%A8%D8%B1%D9%8A%20${vol}.pdf`,
        title: '📒 التفسير — جامع البيان عن تأويل آي القرآن (الطبري)',
        subtitle: 'للإمام أبي جعفر محمد بن جرير الطبري — النسخة الكاملة (12 مجلداً) داخل عارض PDF التفاعلي',
        getDownloadName: (vol) => `تفسير_الطبري_المجلد_${vol}.pdf`,
        hasSurahJump: false,
        offset: 0
    }
};

if (typeof ANWAR_DATA !== 'undefined' && Array.isArray(ANWAR_DATA.hadithBooks)) {
    ANWAR_DATA.hadithBooks.forEach((b) => {
        PDF_BOOKS[b.id] = {
            category: 'hadith',
            url: `assets/books/hadith/${b.id}.pdf`,
            embedUrl: b.embedUrl,
            remoteDownloadUrl: b.pdfUrl,
            title: `📜 كتب الحديث — ${b.name}`,
            subtitle: `${b.author} — ${b.desc}`,
            downloadName: b.downloadName || `${b.id}.pdf`,
            hasSurahJump: false,
            offset: 0
        };
    });
}
PDF_BOOKS['hisn-muslim'] = {
    category: 'hadith',
    url: 'assets/books/hisn-muslim.pdf',
    embedUrl: 'https://archive.org/embed/20230802_20230802_1713',
    remoteDownloadUrl: 'https://archive.org/download/20230802_20230802_1713/%D8%AD%D8%B5%D9%86%20%D8%A7%D9%84%D9%85%D8%B3%D9%84%D9%85%20%D9%85%D9%86%20%D8%A3%D8%B0%D9%83%D8%A7%D8%B1%20%D8%A7%D9%84%D9%83%D8%AA%D8%A7%D8%A8%20%D9%88%D8%A7%D9%84%D8%B3%D9%86%D8%A9.pdf',
    title: '🛡️ حصن المسلم من أذكار الكتاب والسنة',
    subtitle: 'تأليف الشيخ سعيد بن علي بن وهف القحطاني رحمه الله — قراءة وتحميل مباشر بصيغة PDF',
    downloadName: 'حصن_المسلم_من_أذكار_الكتاب_والسنة.pdf',
    hasSurahJump: false,
    offset: 0
};

/* ---------- Pro PDF Reader Runtime State ---------- */
let _shammarliIndexPromise = null;
let _shammarliIndex = null;
let _pdfAutoScrollRaf = null;
let _pdfAutoScrollLastTs = 0;
let _pdfAutoScrollRunning = false;
let _pdfWakeLockSentinel = null;
let _pdfWakeLockWanted = localStorage.getItem('anwar_pdfWakeLock') === 'true';
let _pdfReadingMode = localStorage.getItem('anwar_pdfReadingMode') || 'normal';
let _pdfSpreadMode = localStorage.getItem('anwar_pdfSpreadMode') === 'true';
let _pdfSplitMode = localStorage.getItem('anwar_pdfSplitMode') === 'true';
let _pdfAutoScrollSpeed = parseInt(localStorage.getItem('anwar_pdfScrollSpeed') || '2', 10) || 2;
let _pdfCompanionTab = 'audio';
let _pdfLastRightPageRendered = 0;
let _pdfJalalaynCache = null;
let _pdfMuyassarCache = null;

const PDF_SCROLL_PX_PER_SEC = { 1: 12, 2: 24, 3: 40, 4: 60, 5: 88 };

async function ensureShammarliIndexLoaded() {
    if (_shammarliIndex) return _shammarliIndex;
    if (!_shammarliIndexPromise) {
        _shammarliIndexPromise = fetch('assets/data/shammarli-index.json')
            .then(r => (r.ok ? r.json() : null))
            .then(data => { _shammarliIndex = data; return data; })
            .catch(() => null);
    }
    return _shammarliIndexPromise;
}

function getSurahAndJuzForPdfPage(meta, pdfPage) {
    if (meta.bookId === 'shammarli' && _shammarliIndex && Array.isArray(_shammarliIndex.surahs)) {
        const sArr = _shammarliIndex.surahs;
        let surah = sArr[0];
        for (let i = 0; i < sArr.length; i++) {
            if (sArr[i].page <= pdfPage) surah = sArr[i];
            else break;
        }
        let juz = _shammarliIndex.juzs?.[0] || null;
        for (let i = 0; i < (_shammarliIndex.juzs || []).length; i++) {
            if (_shammarliIndex.juzs[i].page <= pdfPage) juz = _shammarliIndex.juzs[i];
            else break;
        }
        return { surah, juz };
    }
    if (meta.bookId === 'saudi' && typeof ANWAR_DATA !== 'undefined') {
        const mushafPage = Math.max(1, pdfPage - (State.pdfPageOffset || 0));
        let surah = ANWAR_DATA.surahs[0];
        for (let i = 0; i < ANWAR_DATA.surahs.length; i++) {
            if (ANWAR_DATA.surahs[i].page <= mushafPage) surah = ANWAR_DATA.surahs[i];
            else break;
        }
        let juz = ANWAR_DATA.juzList[0];
        for (let i = 0; i < ANWAR_DATA.juzList.length; i++) {
            if (ANWAR_DATA.juzList[i].page <= mushafPage) juz = ANWAR_DATA.juzList[i];
            else break;
        }
        return { surah, juz };
    }
    return { surah: null, juz: null };
}

function getPdfBookmarks() {
    try {
        const raw = localStorage.getItem('anwar_pdfBookmarks');
        const arr = raw ? JSON.parse(raw) : [];
        return Array.isArray(arr) ? arr : [];
    } catch {
        return [];
    }
}

function savePdfBookmarks(arr) {
    localStorage.setItem('anwar_pdfBookmarks', JSON.stringify(arr));
}

function renderPdfBookmarksUI() {
    const meta = getActivePdfMeta();
    const all = getPdfBookmarks();
    const list = all.filter(b => b.bookId === meta.bookId && (!meta.vol || b.vol === meta.vol));
    const cnt = document.getElementById('pdfBmCount');
    if (cnt) cnt.textContent = String(list.length);
    pdfLoadCurrentPageNoteUI();
    const box = document.getElementById('pdfBookmarksList');
    if (!box) return;
    if (!list.length) {
        box.innerHTML = `<span class="dim" style="font-size:0.8rem;">لا توجد علامات محفوظة لهذا الكتاب بعد.</span>`;
        return;
    }
    box.innerHTML = list.map((bm) => `
        <div class="pdf-bm-card">
            <div class="pdf-bm-chip">
                <button type="button" class="btn-ghost" style="padding:4px 10px; font-size:0.8rem;" onclick="renderPdfPage(${bm.page})">
                    🔖 ${escapeHtml(bm.label)} — ص ${bm.page}
                </button>
                <button type="button" class="btn-ghost" style="padding:4px 7px; font-size:0.74rem; color:var(--error);" onclick="pdfDeleteBookmark(${bm.ts})" title="حذف العلامة">✕</button>
            </div>
            ${bm.note ? `<div class="pdf-bm-note-preview">📝 ${escapeHtml(bm.note)}</div>` : ''}
        </div>
    `).join('');
}

function getPdfPageNotesMap() {
    try {
        const obj = JSON.parse(localStorage.getItem('anwar_pdfPageNotes') || '{}');
        return (obj && typeof obj === 'object') ? obj : {};
    } catch { return {}; }
}

function getPdfNoteKey(meta, page) {
    return `${meta.bookId}_${meta.vol || 0}_${page}`;
}

function pdfLoadCurrentPageNoteUI() {
    const meta = getActivePdfMeta();
    const lbl = document.getElementById('pdfCurNotePageLbl');
    const ta = document.getElementById('pdfCurrentPageNote');
    if (lbl) lbl.textContent = `ص ${State.pdfPage}`;
    if (ta) {
        const map = getPdfPageNotesMap();
        ta.value = map[getPdfNoteKey(meta, State.pdfPage)] || '';
    }
}

function pdfSaveCurrentPageNote(val) {
    const meta = getActivePdfMeta();
    const key = getPdfNoteKey(meta, State.pdfPage);
    const map = getPdfPageNotesMap();
    const txt = String(val || '').trim();
    if (txt) map[key] = txt;
    else delete map[key];
    try { localStorage.setItem('anwar_pdfPageNotes', JSON.stringify(map)); } catch { /* quota */ }
}

function pdfToggleBookmarksPanel() {
    const p = document.getElementById('pdfBookmarksPanel');
    const b = document.getElementById('pdfBookmarksToggleBtn');
    if (!p) return;
    const open = p.style.display === 'none';
    p.style.display = open ? 'block' : 'none';
    if (b) b.classList.toggle('btn-gold', open);
    if (open) renderPdfBookmarksUI();
}

function pdfAddBookmark() {
    const meta = getActivePdfMeta();
    const inp = document.getElementById('pdfBookmarkLabelInput');
    const noteInp = document.getElementById('pdfBookmarkNoteInput');
    const info = getSurahAndJuzForPdfPage(meta, State.pdfPage);
    const defaultLbl = info.surah ? `سورة ${info.surah.name}` : `صفحة ${State.pdfPage}`;
    const label = (inp?.value || '').trim() || defaultLbl;
    const note = (noteInp?.value || '').trim();
    const all = getPdfBookmarks();
    all.unshift({
        bookId: meta.bookId,
        vol: meta.vol || null,
        page: State.pdfPage,
        label,
        note,
        ts: Date.now()
    });
    savePdfBookmarks(all.slice(0, 80));
    if (inp) inp.value = '';
    if (noteInp) noteInp.value = '';
    renderPdfBookmarksUI();
    if (typeof showToast === 'function') showToast(`🔖 تم حفظ علامة «${label}» (ص ${State.pdfPage})`, 'success');
}

/* ---------- v43: Blur Curtain Memorization Test & Annotation Pen ---------- */
let _pdfCurtainOpen = false;
let _pdfCurtainPct = parseInt(localStorage.getItem('anwar_pdfCurtainPct') || '28', 10) || 28;
let _pdfDrawOpen = false;
let _pdfDrawColor = '#10b981';
let _pdfPenType = 'highlighter';
let _pdfIsDrawing = false;
let _pdfCurrentStroke = null;
let _pdfAnnWired = false;

function pdfToggleCurtain(forceVal) {
    _pdfCurtainOpen = typeof forceVal === 'boolean' ? forceVal : !_pdfCurtainOpen;
    const cur = document.getElementById('pdfBlurCurtain');
    const bar = document.getElementById('pdfCurtainBar');
    const btn = document.getElementById('pdfCurtainBtn');
    const rng = document.getElementById('pdfCurtainRange');
    if (cur) cur.style.display = _pdfCurtainOpen ? 'block' : 'none';
    if (bar) bar.style.display = _pdfCurtainOpen ? 'flex' : 'none';
    if (btn) btn.classList.toggle('btn-gold', _pdfCurtainOpen);
    if (rng) rng.value = String(_pdfCurtainPct);
    if (_pdfCurtainOpen) {
        pdfSetCurtainTop(_pdfCurtainPct);
        wirePdfCurtainDrag();
    }
}

function pdfSetCurtainTop(pct) {
    const clamped = Math.max(8, Math.min(100, Number(pct) || 28));
    _pdfCurtainPct = clamped;
    localStorage.setItem('anwar_pdfCurtainPct', String(clamped));
    const cur = document.getElementById('pdfBlurCurtain');
    const rng = document.getElementById('pdfCurtainRange');
    if (cur) cur.style.top = `${clamped}%`;
    if (rng) rng.value = String(clamped);
}

function pdfStepCurtain(delta) {
    pdfSetCurtainTop(_pdfCurtainPct + Number(delta || 7));
}

function wirePdfCurtainDrag() {
    const handle = document.getElementById('pdfCurtainHandle');
    const cur = document.getElementById('pdfBlurCurtain');
    if (!handle || !cur || handle.dataset.wired) return;
    handle.dataset.wired = '1';
    let dragging = false;
    const onMove = (clientY) => {
        const stage = cur.parentElement;
        if (!stage) return;
        const rect = stage.getBoundingClientRect();
        if (rect.height <= 0) return;
        pdfSetCurtainTop(Math.round(((clientY - rect.top) / rect.height) * 100));
    };
    handle.addEventListener('pointerdown', (e) => {
        dragging = true;
        handle.setPointerCapture?.(e.pointerId);
        e.preventDefault();
    });
    handle.addEventListener('pointermove', (e) => { if (dragging) onMove(e.clientY); });
    const endDrag = () => { dragging = false; };
    handle.addEventListener('pointerup', endDrag);
    handle.addEventListener('pointercancel', endDrag);
}

function getPdfAnnKey(meta, page) {
    return `anwar_pdfAnn_${meta.bookId}_${meta.vol || 0}_${page}`;
}

function loadPdfPageStrokes(meta, page) {
    try {
        const arr = JSON.parse(localStorage.getItem(getPdfAnnKey(meta, page)) || '[]');
        return Array.isArray(arr) ? arr : [];
    } catch { return []; }
}

function savePdfPageStrokes(meta, page, strokes) {
    const key = getPdfAnnKey(meta, page);
    try {
        if (!strokes.length) localStorage.removeItem(key);
        else localStorage.setItem(key, JSON.stringify(strokes));
    } catch {
        if (typeof showToast === 'function') showToast('مساحة الحفظ المحلي ممتلئة — امسح بعض الرسوم القديمة', 'error');
    }
}

function pdfSetDrawColor(hex, btnEl) {
    _pdfDrawColor = hex || '#10b981';
    document.querySelectorAll('#pdfDrawToolbar .pdf-color-dot').forEach(b => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
}

function pdfSetPenType(t) {
    _pdfPenType = t === 'pen' ? 'pen' : 'highlighter';
}

function pdfToggleDrawMode(forceVal) {
    _pdfDrawOpen = typeof forceVal === 'boolean' ? forceVal : !_pdfDrawOpen;
    const tb = document.getElementById('pdfDrawToolbar');
    const ann = document.getElementById('pdfAnnCanvas');
    const btn = document.getElementById('pdfDrawBtn');
    if (tb) tb.style.display = _pdfDrawOpen ? 'flex' : 'none';
    if (ann) ann.classList.toggle('is-drawing', _pdfDrawOpen);
    if (btn) btn.classList.toggle('btn-gold', _pdfDrawOpen);
    if (_pdfDrawOpen) {
        if (_pdfAutoScrollRunning) stopPdfAutoScroll();
        syncPdfAnnCanvas();
        wirePdfAnnDrawing();
    }
}

function syncPdfAnnCanvas() {
    const base = document.getElementById('pdfCanvas');
    const ann = document.getElementById('pdfAnnCanvas');
    if (!base || !ann || base.width === 0 || base.height === 0) return;
    ann.width = base.width;
    ann.height = base.height;
    redrawPdfAnnotations();
}

function redrawPdfAnnotations() {
    const ann = document.getElementById('pdfAnnCanvas');
    if (!ann || ann.width === 0) return;
    const ctx = ann.getContext('2d');
    ctx.clearRect(0, 0, ann.width, ann.height);
    const strokes = loadPdfPageStrokes(getActivePdfMeta(), State.pdfPage);
    if (_pdfCurrentStroke) strokes.push(_pdfCurrentStroke);
    for (const st of strokes) {
        if (!st || !Array.isArray(st.pts) || st.pts.length < 2) continue;
        ctx.save();
        ctx.beginPath();
        ctx.strokeStyle = st.c || '#10b981';
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        if (st.t === 'highlighter') {
            ctx.globalAlpha = 0.36;
            ctx.lineWidth = Math.max(10, ann.width * 0.022);
        } else {
            ctx.globalAlpha = 0.92;
            ctx.lineWidth = Math.max(2.5, ann.width * 0.0045);
        }
        ctx.moveTo(st.pts[0][0] * ann.width, st.pts[0][1] * ann.height);
        for (let i = 1; i < st.pts.length; i++) {
            ctx.lineTo(st.pts[i][0] * ann.width, st.pts[i][1] * ann.height);
        }
        ctx.stroke();
        ctx.restore();
    }
}

function wirePdfAnnDrawing() {
    const ann = document.getElementById('pdfAnnCanvas');
    if (!ann || _pdfAnnWired) return;
    _pdfAnnWired = true;
    const normPt = (e) => {
        const r = ann.getBoundingClientRect();
        return [
            +(Math.max(0, Math.min(1, (e.clientX - r.left) / (r.width || 1)))).toFixed(4),
            +(Math.max(0, Math.min(1, (e.clientY - r.top) / (r.height || 1)))).toFixed(4)
        ];
    };
    ann.addEventListener('pointerdown', (e) => {
        if (!_pdfDrawOpen) return;
        e.preventDefault();
        ann.setPointerCapture?.(e.pointerId);
        _pdfIsDrawing = true;
        _pdfCurrentStroke = { c: _pdfDrawColor, t: _pdfPenType, pts: [normPt(e)] };
    });
    ann.addEventListener('pointermove', (e) => {
        if (!_pdfIsDrawing || !_pdfCurrentStroke) return;
        e.preventDefault();
        _pdfCurrentStroke.pts.push(normPt(e));
        redrawPdfAnnotations();
    });
    const finishStroke = () => {
        if (!_pdfIsDrawing || !_pdfCurrentStroke) return;
        _pdfIsDrawing = false;
        const meta = getActivePdfMeta();
        if (_pdfCurrentStroke.pts.length >= 2) {
            const arr = loadPdfPageStrokes(meta, State.pdfPage);
            arr.push(_pdfCurrentStroke);
            savePdfPageStrokes(meta, State.pdfPage, arr);
        }
        _pdfCurrentStroke = null;
        redrawPdfAnnotations();
    };
    ann.addEventListener('pointerup', finishStroke);
    ann.addEventListener('pointercancel', finishStroke);
}

function pdfUndoStroke() {
    const meta = getActivePdfMeta();
    const arr = loadPdfPageStrokes(meta, State.pdfPage);
    arr.pop();
    savePdfPageStrokes(meta, State.pdfPage, arr);
    redrawPdfAnnotations();
}

function pdfClearPageAnnotation() {
    const meta = getActivePdfMeta();
    savePdfPageStrokes(meta, State.pdfPage, []);
    redrawPdfAnnotations();
    if (typeof showToast === 'function') showToast('تم مسح خطوط الصفحة الحالية', 'info');
}

function pdfDeleteBookmark(ts) {
    savePdfBookmarks(getPdfBookmarks().filter(b => b.ts !== ts));
    renderPdfBookmarksUI();
}

/* ---------- Comfort Modes, Auto-Scroll, Wake Lock, Fullscreen ---------- */
function pdfApplyReadingMode() {
    const box = document.getElementById('pdfViewerContainer');
    const sel = document.getElementById('pdfReadingModeSelect');
    if (sel) sel.value = _pdfReadingMode;
    if (!box) return;
    box.classList.remove('pdf-reading-normal', 'pdf-reading-sepia', 'pdf-reading-dark', 'pdf-reading-muted');
    box.classList.add(`pdf-reading-${_pdfReadingMode}`);
}

function pdfSetReadingMode(mode) {
    _pdfReadingMode = ['normal', 'sepia', 'dark', 'muted'].includes(mode) ? mode : 'normal';
    localStorage.setItem('anwar_pdfReadingMode', _pdfReadingMode);
    pdfApplyReadingMode();
}

function pdfSetAutoScrollSpeed(val) {
    _pdfAutoScrollSpeed = Math.max(1, Math.min(5, parseInt(val, 10) || 2));
    localStorage.setItem('anwar_pdfScrollSpeed', String(_pdfAutoScrollSpeed));
}

function stopPdfAutoScroll() {
    _pdfAutoScrollRunning = false;
    if (_pdfAutoScrollRaf) {
        cancelAnimationFrame(_pdfAutoScrollRaf);
        _pdfAutoScrollRaf = null;
    }
    const btn = document.getElementById('pdfAutoScrollBtn');
    if (btn) {
        btn.classList.remove('btn-gold');
        btn.textContent = '⏬ تمرير تلقائي';
    }
}

function pdfToggleAutoScroll() {
    if (_pdfAutoScrollRunning) {
        stopPdfAutoScroll();
        return;
    }
    const box = document.getElementById('pdfViewerContainer');
    if (!box) return;
    _pdfAutoScrollRunning = true;
    _pdfAutoScrollLastTs = 0;
    const btn = document.getElementById('pdfAutoScrollBtn');
    if (btn) {
        btn.classList.add('btn-gold');
        btn.textContent = '⏸ إيقاف التمرير';
    }
    const tick = (ts) => {
        if (!_pdfAutoScrollRunning || State.activePage !== 'saudi-mushaf') {
            stopPdfAutoScroll();
            return;
        }
        if (!_pdfAutoScrollLastTs) _pdfAutoScrollLastTs = ts;
        const dt = Math.min(0.1, (ts - _pdfAutoScrollLastTs) / 1000);
        _pdfAutoScrollLastTs = ts;
        const pxPerSec = PDF_SCROLL_PX_PER_SEC[_pdfAutoScrollSpeed] || 24;
        box.scrollTop += pxPerSec * dt;
        if (box.scrollTop + box.clientHeight >= box.scrollHeight - 2) {
            stopPdfAutoScroll();
            return;
        }
        _pdfAutoScrollRaf = requestAnimationFrame(tick);
    };
    _pdfAutoScrollRaf = requestAnimationFrame(tick);
}

async function acquirePdfWakeLock() {
    if (!('wakeLock' in navigator) || !_pdfWakeLockWanted || State.activePage !== 'saudi-mushaf') return;
    try {
        if (_pdfWakeLockSentinel && !_pdfWakeLockSentinel.released) return;
        _pdfWakeLockSentinel = await navigator.wakeLock.request('screen');
        _pdfWakeLockSentinel.addEventListener('release', () => { _pdfWakeLockSentinel = null; });
    } catch { /* device/browser rejected wake lock */ }
}

function releasePdfWakeLock() {
    if (_pdfWakeLockSentinel) {
        _pdfWakeLockSentinel.release().catch(() => {});
        _pdfWakeLockSentinel = null;
    }
}

async function pdfToggleWakeLock() {
    if (!('wakeLock' in navigator)) {
        if (typeof showToast === 'function') showToast('متصفحك لا يدعم خاصية منع إطفاء الشاشة تلقائياً', 'info');
        return;
    }
    _pdfWakeLockWanted = !_pdfWakeLockWanted;
    localStorage.setItem('anwar_pdfWakeLock', String(_pdfWakeLockWanted));
    const btn = document.getElementById('pdfWakeLockBtn');
    if (btn) btn.classList.toggle('btn-gold', _pdfWakeLockWanted);
    if (_pdfWakeLockWanted) {
        await acquirePdfWakeLock();
        if (typeof showToast === 'function') showToast('💡 سيتم إبقاء الشاشة مضاءة أثناء قراءة المصحف', 'success');
    } else {
        releasePdfWakeLock();
    }
}

function pdfToggleSpread() {
    _pdfSpreadMode = !_pdfSpreadMode;
    localStorage.setItem('anwar_pdfSpreadMode', String(_pdfSpreadMode));
    const btn = document.getElementById('pdfSpreadBtn');
    if (btn) btn.classList.toggle('btn-gold', _pdfSpreadMode);
    const meta = getActivePdfMeta();
    if (State.pdfDocs[meta.docKey]) renderPdfPage(State.pdfPage);
}

async function pdfFitWidth() {
    const meta = getActivePdfMeta();
    const doc = State.pdfDocs[meta.docKey];
    const box = document.getElementById('pdfViewerContainer');
    if (!doc || !box) return;
    try {
        const page = await doc.getPage(State.pdfPage);
        const vp1 = page.getViewport({ scale: 1 });
        const availW = Math.max(260, box.clientWidth - (_pdfSpreadMode ? 58 : 34));
        const targetW = _pdfSpreadMode && window.innerWidth >= 820 ? availW / 2 : availW;
        State.pdfScale = Math.max(0.6, Math.min(2.8, +(targetW / vp1.width).toFixed(2)));
        renderPdfPage(State.pdfPage);
    } catch { /* ignore */ }
}

function pdfToggleFullscreen() {
    const target = document.getElementById('pdfWorkspace') || document.getElementById('pdfViewerContainer');
    if (!target) return;
    if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
    } else if (target.requestFullscreen) {
        target.requestFullscreen().catch(() => {});
    }
}

function cleanupPdfViewerResources() {
    stopPdfAutoScroll();
    releasePdfWakeLock();
    const audioEl = document.getElementById('pdfCompanionAudioEl');
    if (audioEl && !audioEl.paused) audioEl.pause();
}

document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && State.activePage === 'saudi-mushaf' && _pdfWakeLockWanted) {
        acquirePdfWakeLock();
    }
});

/* ---------- Phase 2: Split "صفحة وكتاب" Companion Panel ---------- */
function pdfToggleSplitView(forceVal) {
    _pdfSplitMode = typeof forceVal === 'boolean' ? forceVal : !_pdfSplitMode;
    localStorage.setItem('anwar_pdfSplitMode', String(_pdfSplitMode));
    const ws = document.getElementById('pdfWorkspace');
    const panel = document.getElementById('pdfCompanionPanel');
    const btn = document.getElementById('pdfSplitBtn');
    if (ws) ws.classList.toggle('split-active', _pdfSplitMode);
    if (panel) panel.style.display = _pdfSplitMode ? 'flex' : 'none';
    if (btn) btn.classList.toggle('btn-gold', _pdfSplitMode);
    if (_pdfSplitMode) {
        pdfPopulateCompanionControls();
        pdfSwitchCompanionTab(_pdfCompanionTab);
    }
}

function pdfPopulateCompanionControls() {
    const sSel = document.getElementById('pdfCompSurahAudio');
    const tSel = document.getElementById('pdfCompTafsirSurah');
    const rSel = document.getElementById('pdfCompReciterAudio');
    if (typeof ANWAR_DATA === 'undefined') return;
    const surahOpts = ANWAR_DATA.surahs.map(s => `<option value="${s.id}">${s.id}. سورة ${s.name}</option>`).join('');
    if (sSel && !sSel.options.length) sSel.innerHTML = surahOpts;
    if (tSel && !tSel.options.length) tSel.innerHTML = surahOpts;
    if (rSel && !rSel.options.length) {
        rSel.innerHTML = ANWAR_DATA.reciters.filter(r => r.mp3Server).map(r =>
            `<option value="${r.mp3Server}">${r.name}</option>`
        ).join('');
    }
    const meta = getActivePdfMeta();
    const info = getSurahAndJuzForPdfPage(meta, State.pdfPage);
    if (info.surah) {
        if (sSel) sSel.value = String(info.surah.id);
        if (tSel) tSel.value = String(info.surah.id);
    }
}

function pdfSwitchCompanionTab(tab) {
    _pdfCompanionTab = tab || 'audio';
    document.querySelectorAll('#pdfCompanionPanel [data-pctab]').forEach(b => {
        b.classList.toggle('btn-gold', b.getAttribute('data-pctab') === _pdfCompanionTab);
    });
    const aBox = document.getElementById('pdfCompAudio');
    const tBox = document.getElementById('pdfCompTafsir');
    const sBox = document.getElementById('pdfCompSajdat');
    if (aBox) aBox.style.display = _pdfCompanionTab === 'audio' ? 'block' : 'none';
    if (tBox) tBox.style.display = _pdfCompanionTab === 'tafsir' ? 'block' : 'none';
    if (sBox) sBox.style.display = _pdfCompanionTab === 'sajdat' ? 'block' : 'none';
    if (_pdfCompanionTab === 'tafsir') pdfRenderCompanionTafsir();
    if (_pdfCompanionTab === 'sajdat') pdfRenderCompanionSajdat();
}

function pdfPlayCompanionAudio() {
    const sId = parseInt(document.getElementById('pdfCompSurahAudio')?.value || '1', 10);
    const server = document.getElementById('pdfCompReciterAudio')?.value || 'https://server8.mp3quran.net/afs/';
    const audioEl = document.getElementById('pdfCompanionAudioEl');
    if (!audioEl) return;
    const url = `${server}${String(sId).padStart(3, '0')}.mp3`;
    if (audioEl.src !== url) audioEl.src = url;
    audioEl.play().catch(() => {});
}

async function pdfRenderCompanionTafsir() {
    const sId = parseInt(document.getElementById('pdfCompTafsirSurah')?.value || '1', 10);
    const src = document.getElementById('pdfCompTafsirSource')?.value || 'muyassar';
    const body = document.getElementById('pdfCompTafsirBody');
    if (!body) return;
    body.innerHTML = `<p class="dim">جاري التحميل...</p>`;
    try {
        if (src === 'muyassar') {
            if (!_pdfMuyassarCache) _pdfMuyassarCache = await fetch('assets/data/tafsir-muyassar.json').then(r => r.json());
            const ayahs = _pdfMuyassarCache?.[sId - 1] || [];
            body.innerHTML = ayahs.map((txt, i) =>
                `<div class="pdf-comp-item"><strong class="gold-text">(${i + 1})</strong> ${escapeHtml(txt)}</div>`
            ).join('') || `<p class="dim">غير متاح.</p>`;
        } else {
            if (!_pdfJalalaynCache) _pdfJalalaynCache = await fetch('assets/data/jalalayn.json').then(r => r.json());
            const surah = _pdfJalalaynCache?.data?.surahs?.[sId - 1];
            body.innerHTML = (surah?.ayahs || []).map(a =>
                `<div class="pdf-comp-item"><strong class="gold-text">(${a.numberInSurah})</strong> ${escapeHtml(a.text)}</div>`
            ).join('') || `<p class="dim">غير متاح.</p>`;
        }
    } catch {
        body.innerHTML = `<p class="dim">تعذر تحميل التفسير حالياً.</p>`;
    }
}

async function pdfRenderCompanionSajdat() {
    const body = document.getElementById('pdfCompSajdatBody');
    if (!body) return;
    const idx = await ensureShammarliIndexLoaded();
    if (!idx) {
        body.innerHTML = `<p class="dim">تعذر تحميل دليل السجدات.</p>`;
        return;
    }
    const getSName = (id) => idx.surahs.find(s => s.id === id)?.name || `سورة ${id}`;
    const sajHtml = (idx.sajdat || []).map(s =>
        `<button type="button" class="btn-ghost" style="width:100%; justify-content:space-between; display:flex; padding:6px 10px; font-size:0.8rem;" onclick="localStorage.setItem('anwar_pdfPage_shammarli','${s.page}'); if(State.pdfBook==='shammarli'&&State.pdfDocs[getActivePdfMeta().docKey]){renderPdfPage(${s.page});}else{openPdfBook('shammarli');}">
            <span>🧎 ${escapeHtml(getSName(s.surah))} — آية ${s.ayah}</span><span class="gold-text">ص ${s.page}</span>
        </button>`
    ).join('');
    const sakHtml = (idx.saktat || []).map(s =>
        `<button type="button" class="btn-ghost" style="width:100%; justify-content:space-between; display:flex; padding:6px 10px; font-size:0.8rem;" onclick="localStorage.setItem('anwar_pdfPage_shammarli','${s.page}'); if(State.pdfBook==='shammarli'&&State.pdfDocs[getActivePdfMeta().docKey]){renderPdfPage(${s.page});}else{openPdfBook('shammarli');}">
            <span>⏸ سكتة ${escapeHtml(getSName(s.surah))} — آية ${s.ayah}</span><span class="gold-text">ص ${s.page}</span>
        </button>`
    ).join('');
    body.innerHTML = `
        <div class="dim" style="font-size:0.78rem; margin-bottom:6px; font-weight:700;">سجدات التلاوة الـ 15 (طبعة الشمرلي — 522 ص):</div>
        <div style="display:grid; gap:6px; margin-bottom:12px;">${sajHtml}</div>
        <div class="dim" style="font-size:0.78rem; margin-bottom:6px; font-weight:700;">السكتات الأربع لحفص عن عاصم:</div>
        <div style="display:grid; gap:6px;">${sakHtml}</div>
    `;
}

/* ---------- Core Helpers ---------- */
function setDownloadButtonLink(el, url, fileName) {
    if (!el || !url) return;
    el.href = url;
    if (fileName) el.setAttribute('download', fileName);
    const isRemote = /^https?:\/\//i.test(url) && !url.startsWith(location.origin);
    if (isRemote) {
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener');
    } else {
        el.removeAttribute('target');
        el.removeAttribute('rel');
    }
}

function toggleMainPdfExpand() {
    const viewerBox = document.getElementById('pdfViewerContainer');
    const fallbackFrame = document.getElementById('saudiFallbackFrame');
    const btn = document.getElementById('pdfExpandBtn');
    State.mainPdfExpanded = !State.mainPdfExpanded;
    const h = State.mainPdfExpanded ? '88vh' : '72vh';
    if (viewerBox) viewerBox.style.maxHeight = State.mainPdfExpanded ? '90vh' : '80vh';
    if (fallbackFrame) fallbackFrame.style.height = h;
    if (btn) btn.textContent = State.mainPdfExpanded ? '🗗 تصغير شاشة القراءة' : '⛶ توسيع شاشة القراءة';
}

function getActivePdfMeta() {
    const bookId = PDF_BOOKS[State.pdfBook] ? State.pdfBook : 'saudi';
    const book = PDF_BOOKS[bookId];
    const vol = book.volumes ? Math.max(1, Math.min(book.volumes, State.tabariVol || 1)) : 1;
    const r2Resolved = (typeof resolveBookPdfUrl === 'function')
        ? resolveBookPdfUrl(bookId, vol)
        : null;
    if (book.volumes) {
        State.tabariVol = vol;
        const localUrl = book.getUrl(vol);
        return {
            bookId,
            book,
            vol,
            docKey: `${bookId}_${vol}${r2Resolved ? '_r2' : ''}`,
            pageKey: `anwar_pdfPage_${bookId}_${vol}`,
            url: localUrl,
            r2Url: r2Resolved,
            embedUrl: book.embedUrl || null,
            remoteDownloadUrl: r2Resolved || (book.getRemoteDownloadUrl ? book.getRemoteDownloadUrl(vol) : null),
            title: `${book.title} — المجلد ${vol} من ${book.volumes}`,
            downloadName: book.getDownloadName(vol)
        };
    }
    return {
        bookId,
        book,
        vol: null,
        docKey: `${bookId}${r2Resolved ? '_r2' : ''}`,
        pageKey: `anwar_pdfPage_${bookId}`,
        url: book.url,
        r2Url: r2Resolved,
        embedUrl: book.embedUrl || null,
        remoteDownloadUrl: r2Resolved || book.remoteDownloadUrl || null,
        title: book.title,
        downloadName: book.downloadName
    };
}

function openPdfSection(section) {
    if (section === 'tafsir') {
        const lastTafsir = localStorage.getItem('anwar_lastTafsirPdf');
        openPdfBook(PDF_BOOKS[lastTafsir]?.category === 'tafsir' ? lastTafsir : 'jalalayn');
    } else if (section === 'hadith') {
        const lastHadith = localStorage.getItem('anwar_lastHadithPdf');
        openPdfBook(PDF_BOOKS[lastHadith]?.category === 'hadith' ? lastHadith : 'bukhari');
    } else {
        const lastMushaf = localStorage.getItem('anwar_lastMushafPdf');
        openPdfBook(PDF_BOOKS[lastMushaf]?.category === 'mushaf' ? lastMushaf : 'saudi');
    }
}

function openPdfBook(bookId) {
    const target = PDF_BOOKS[bookId] ? bookId : 'saudi';
    stopPdfAutoScroll();
    State.pdfBook = target;
    const cat = PDF_BOOKS[target].category;
    const storageKey = cat === 'tafsir' ? 'anwar_lastTafsirPdf' : (cat === 'hadith' ? 'anwar_lastHadithPdf' : 'anwar_lastMushafPdf');
    localStorage.setItem(storageKey, target);
    if (State.activePage === 'saudi-mushaf') {
        initSaudiMushafViewer();
    } else {
        window.location.hash = cat === 'tafsir' ? '#tafsir' : (cat === 'hadith' ? '#hadith-pdf' : '#saudi-mushaf');
    }
}

async function populatePdfJumpSelectors(meta) {
    const surahSel = document.getElementById('pdfSurahSelect');
    const juzSel = document.getElementById('pdfJuzSelect');
    if (!meta.book.hasSurahJump) {
        if (surahSel) surahSel.style.display = 'none';
        if (juzSel) juzSel.style.display = 'none';
        return;
    }
    if (meta.bookId === 'shammarli') {
        const idx = await ensureShammarliIndexLoaded();
        if (idx && surahSel) {
            surahSel.innerHTML = `<option value="">انتقل لسورة (الشمرلي)...</option>` + idx.surahs.map(s =>
                `<option value="${s.page}">${s.id}. سورة ${s.name} (ص ${s.page})</option>`
            ).join('');
            surahSel.style.display = 'inline-block';
        }
        if (idx && juzSel) {
            juzSel.innerHTML = `<option value="">انتقل لجزء...</option>` + idx.juzs.map(j =>
                `<option value="${j.page}">الجزء ${j.id} (ص ${j.page})</option>`
            ).join('');
            juzSel.style.display = 'inline-block';
        }
    } else {
        if (surahSel && typeof ANWAR_DATA !== 'undefined') {
            surahSel.innerHTML = `<option value="">انتقل لسورة (السعودي)...</option>` + ANWAR_DATA.surahs.map(s =>
                `<option value="${s.page}">${s.id}. سورة ${s.name} (ص ${s.page})</option>`
            ).join('');
            surahSel.style.display = 'inline-block';
        }
        if (juzSel && typeof ANWAR_DATA !== 'undefined') {
            juzSel.innerHTML = `<option value="">انتقل لجزء...</option>` + ANWAR_DATA.juzList.map(j =>
                `<option value="${j.page}">الجزء ${j.id} (ص ${j.page})</option>`
            ).join('');
            juzSel.style.display = 'inline-block';
        }
    }
}

async function initSaudiMushafViewer() {
    const meta = getActivePdfMeta();
    const { bookId, book, docKey, pageKey, url, title, downloadName } = meta;

    pdfApplyReadingMode();
    const spBtn = document.getElementById('pdfSpreadBtn');
    if (spBtn) spBtn.classList.toggle('btn-gold', _pdfSpreadMode);
    const wlBtn = document.getElementById('pdfWakeLockBtn');
    if (wlBtn) wlBtn.classList.toggle('btn-gold', _pdfWakeLockWanted);
    const spdSel = document.getElementById('pdfAutoScrollSpeed');
    if (spdSel) spdSel.value = String(_pdfAutoScrollSpeed);
    const ws = document.getElementById('pdfWorkspace');
    const cPanel = document.getElementById('pdfCompanionPanel');
    const sBtn = document.getElementById('pdfSplitBtn');
    if (ws) ws.classList.toggle('split-active', _pdfSplitMode);
    if (cPanel) cPanel.style.display = _pdfSplitMode ? 'flex' : 'none';
    if (sBtn) sBtn.classList.toggle('btn-gold', _pdfSplitMode);
    if (_pdfWakeLockWanted) acquirePdfWakeLock();

    // Update UI metadata & category/book tabs
    const titleEl = document.getElementById('pdfBookTitle');
    const subEl = document.getElementById('pdfBookSubtitle');
    const dlEl = document.getElementById('pdfDownloadBtn');
    const jalJsonBtn = document.getElementById('pdfJalalaynJsonBtn');
    const catMushaf = document.getElementById('pdfCatMushaf');
    const catTafsir = document.getElementById('pdfCatTafsir');
    const catHadith = document.getElementById('pdfCatHadith');
    const mushafSubTabs = document.getElementById('pdfMushafSubTabs');
    const tafsirSubTabs = document.getElementById('pdfTafsirSubTabs');
    const hadithSubTabs = document.getElementById('pdfHadithSubTabs');
    const volSel = document.getElementById('pdfVolumeSelect');

    if (titleEl) titleEl.textContent = title;
    if (subEl) subEl.textContent = book.subtitle;
    const statusChip = document.getElementById('pdfPageStatus');
    if (statusChip && !State.pdfDocs[docKey]) {
        statusChip.textContent = bookId === 'shammarli' ? 'جاري تحميل الشمرلي (522 ص)...' : 'جاري تحميل الكتاب...';
    }
    setDownloadButtonLink(dlEl, url || meta.remoteDownloadUrl, downloadName);
    if (jalJsonBtn) jalJsonBtn.style.display = bookId === 'jalalayn' ? 'inline-flex' : 'none';

    const cat = book.category;
    if (catMushaf) catMushaf.classList.toggle('btn-gold', cat === 'mushaf');
    if (catTafsir) catTafsir.classList.toggle('btn-gold', cat === 'tafsir');
    if (catHadith) catHadith.classList.toggle('btn-gold', cat === 'hadith');
    if (mushafSubTabs) mushafSubTabs.style.display = cat === 'mushaf' ? 'flex' : 'none';
    if (tafsirSubTabs) tafsirSubTabs.style.display = cat === 'tafsir' ? 'flex' : 'none';
    if (hadithSubTabs) hadithSubTabs.style.display = cat === 'hadith' ? 'flex' : 'none';

    const tabMap = {
        saudi: 'pdfTabSaudi',
        shammarli: 'pdfTabShammarli',
        jalalayn: 'pdfTabJalalayn',
        'ibn-kathir': 'pdfTabIbnKathir',
        tabari: 'pdfTabTabari',
        bukhari: 'pdfTabBukhari',
        muslim: 'pdfTabMuslim',
        abudawud: 'pdfTabAbudawud',
        tirmidhi: 'pdfTabTirmidhi',
        nasai: 'pdfTabNasai',
        ibnmajah: 'pdfTabIbnmajah',
        'hisn-muslim': 'pdfTabHisnMuslim'
    };
    Object.entries(tabMap).forEach(([id, elId]) => {
        const el = document.getElementById(elId);
        if (el) el.classList.toggle('btn-gold', bookId === id);
    });

    await populatePdfJumpSelectors(meta);
    renderPdfBookmarksUI();

    if (volSel) {
        if (book.volumes) {
            if (volSel.options.length !== book.volumes) {
                volSel.innerHTML = Array.from({ length: book.volumes }, (_, idx) => {
                    const v = idx + 1;
                    return `<option value="${v}">المجلد ${v} من ${book.volumes}</option>`;
                }).join('');
            }
            volSel.value = String(meta.vol);
            volSel.style.display = 'inline-block';
        } else {
            volSel.style.display = 'none';
        }
    }

    State.pdfPage = parseInt(localStorage.getItem(pageKey) || '1', 10);

    const msg = document.getElementById('pdfLoadingMsg');
    const canvas = document.getElementById('pdfCanvas');
    const rightSlot = document.getElementById('pdfRightSlot');
    const leftSlot = document.getElementById('pdfLeftSlot');
    const spine = document.getElementById('pdfSpine');
    const viewerBox = document.getElementById('pdfViewerContainer');
    const controlsBar = document.getElementById('pdfControlsBar');
    const fallbackFrame = document.getElementById('saudiFallbackFrame');

    const activateFallback = () => {
        const remoteSrc = meta.remoteDownloadUrl || url;
        const frameSrc = meta.embedUrl || remoteSrc;
        setDownloadButtonLink(dlEl, remoteSrc, downloadName);
        if (msg) msg.style.display = 'none';
        if (canvas) canvas.style.display = 'none';
        if (rightSlot) rightSlot.style.display = 'none';
        if (leftSlot) leftSlot.style.display = 'none';
        if (spine) spine.style.display = 'none';
        if (viewerBox) viewerBox.style.display = 'none';
        if (controlsBar) controlsBar.style.display = meta.embedUrl ? 'none' : 'flex';
        if (fallbackFrame) {
            fallbackFrame.style.display = 'block';
            fallbackFrame.src = frameSrc;
        }
    };

    if (viewerBox) viewerBox.style.display = 'flex';
    if (controlsBar) controlsBar.style.display = 'flex';

    const isLocalHost = location.hostname === 'localhost' || location.hostname === '127.0.0.1' || location.protocol === 'file:';
    const isSurgeHost = /(^|\.)surge\.sh$/i.test(location.hostname);
    const preferR2 = !isLocalHost && Boolean(meta.r2Url) && (Boolean(meta.embedUrl) || !isSurgeHost);
    const pdfLoadUrl = preferR2 ? meta.r2Url : (url || meta.r2Url);

    if (!pdfLoadUrl || (!isLocalHost && meta.embedUrl && !meta.r2Url)) {
        activateFallback();
        return;
    }

    setDownloadButtonLink(dlEl, pdfLoadUrl, downloadName);

    const applyLoadedDoc = (doc, resolvedUrl) => {
        State.pdfDocs[docKey] = doc;
        if (getActivePdfMeta().docKey !== docKey) return;
        if (resolvedUrl) setDownloadButtonLink(dlEl, resolvedUrl, downloadName);
        State.pdfTotalPages = doc.numPages;
        State.pdfPageOffset = bookId === 'saudi' ? (doc.numPages >= 640 ? 3 : Math.max(0, doc.numPages - 604)) : 0;
        State.pdfPage = Math.max(1, Math.min(State.pdfTotalPages, State.pdfPage));
        const inp = document.getElementById('saudiPageInput');
        if (inp) inp.max = State.pdfTotalPages;
        renderPdfPage(State.pdfPage);
    };

    if (State.pdfDocs[docKey]) {
        if (fallbackFrame) fallbackFrame.style.display = 'none';
        applyLoadedDoc(State.pdfDocs[docKey], pdfLoadUrl);
        return;
    }

    if (typeof window.pdfjsLib === 'undefined') {
        activateFallback();
        return;
    }

    window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

    try {
        if (fallbackFrame) fallbackFrame.style.display = 'none';
        if (canvas) canvas.style.display = 'none';
        if (rightSlot) rightSlot.style.display = 'none';
        if (leftSlot) leftSlot.style.display = 'none';
        if (spine) spine.style.display = 'none';
        if (msg) {
            msg.style.display = 'block';
            msg.textContent = (pdfLoadUrl === meta.r2Url && !isLocalHost) ? `⚡ جاري التحميل السريع من خادم الكتب: ${title}...` : `جاري تحميل ${title}...`;
        }
        const loadingTask = window.pdfjsLib.getDocument({
            url: pdfLoadUrl,
            disableAutoFetch: true,
            disableStream: false
        });
        const doc = await loadingTask.promise;
        applyLoadedDoc(doc, pdfLoadUrl);
    } catch {
        if (getActivePdfMeta().docKey !== docKey) return;
        if (meta.r2Url && pdfLoadUrl !== meta.r2Url) {
            try {
                if (msg) {
                    msg.style.display = 'block';
                    msg.textContent = `⚡ جاري التحميل من خادم الكتب: ${title}...`;
                }
                const retryTask = window.pdfjsLib.getDocument({
                    url: meta.r2Url,
                    disableAutoFetch: true,
                    disableStream: false
                });
                const retryDoc = await retryTask.promise;
                applyLoadedDoc(retryDoc, meta.r2Url);
                return;
            } catch {
                if (getActivePdfMeta().docKey !== docKey) return;
            }
        }
        activateFallback();
    }
}

async function renderCanvasPage(doc, pageNum, canvasEl) {
    const page = await doc.getPage(pageNum);
    const viewport = page.getViewport({ scale: State.pdfScale });
    const ctx = canvasEl.getContext('2d');
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvasEl.width = Math.floor(viewport.width * ratio);
    canvasEl.height = Math.floor(viewport.height * ratio);
    canvasEl.style.width = `${Math.floor(viewport.width)}px`;
    canvasEl.style.height = `${Math.floor(viewport.height)}px`;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    await page.render({ canvasContext: ctx, viewport }).promise;
}

async function renderPdfPage(num) {
    const meta = getActivePdfMeta();
    const doc = State.pdfDocs[meta.docKey];
    if (!doc) return;
    if (State.pdfRendering) {
        State.pdfPendingPage = num;
        return;
    }

    State.pdfRendering = true;
    State.pdfPage = Math.max(1, Math.min(State.pdfTotalPages, num));
    _pdfLastRightPageRendered = State.pdfPage;
    localStorage.setItem(meta.pageKey, String(State.pdfPage));

    const msg = document.getElementById('pdfLoadingMsg');
    const canvas = document.getElementById('pdfCanvas');
    const canvasLeft = document.getElementById('pdfCanvasLeft');
    const rightSlot = document.getElementById('pdfRightSlot');
    const leftSlot = document.getElementById('pdfLeftSlot');
    const rightBadge = document.getElementById('pdfRightBadge');
    const leftBadge = document.getElementById('pdfLeftBadge');
    const spine = document.getElementById('pdfSpine');
    const status = document.getElementById('pdfPageStatus');
    const inp = document.getElementById('saudiPageInput');

    const showSpread = _pdfSpreadMode && State.pdfPage < State.pdfTotalPages;
    const info = getSurahAndJuzForPdfPage(meta, State.pdfPage);
    const extraInfo = info.surah ? ` • ${info.surah.name}${info.juz ? ' • ج ' + info.juz.id : ''}` : '';
    if (status) {
        status.textContent = showSpread
            ? `ص ${State.pdfPage}–${State.pdfPage + 1} / ${State.pdfTotalPages}${extraInfo}`
            : `صفحة ${State.pdfPage} / ${State.pdfTotalPages}${extraInfo}`;
    }
    if (inp) inp.value = State.pdfPage;

    try {
        await renderCanvasPage(doc, State.pdfPage, canvas);
        if (msg) msg.style.display = 'none';
        if (rightSlot) rightSlot.style.display = 'flex';
        if (canvas) canvas.style.display = 'block';
        syncPdfAnnCanvas();
        pdfLoadCurrentPageNoteUI();
        if (rightBadge) {
            rightBadge.style.display = showSpread ? 'inline-block' : 'none';
            rightBadge.textContent = `صفحة يمنى • ${State.pdfPage}`;
        }

        if (showSpread && canvasLeft && leftSlot && spine) {
            await renderCanvasPage(doc, State.pdfPage + 1, canvasLeft);
            leftSlot.style.display = 'flex';
            canvasLeft.style.display = 'block';
            spine.style.display = 'block';
            if (leftBadge) {
                leftBadge.style.display = 'inline-block';
                leftBadge.textContent = `صفحة يسرى • ${State.pdfPage + 1}`;
            }
        } else {
            if (leftSlot) leftSlot.style.display = 'none';
            if (canvasLeft) canvasLeft.style.display = 'none';
            if (spine) spine.style.display = 'none';
        }

        if (_pdfSplitMode) pdfPopulateCompanionControls();

        if (typeof recordMushafPageVisit === 'function') {
            if (meta.bookId === 'saudi' && State.pdfPage > (State.pdfPageOffset || 0)) {
                const mushafPg = Math.min(604, State.pdfPage - (State.pdfPageOffset || 0));
                recordMushafPageVisit(mushafPg);
                if (showSpread) recordMushafPageVisit(Math.min(604, mushafPg + 1));
            } else if (meta.bookId === 'shammarli' && State.pdfTotalPages > 10) {
                const approxPg = Math.min(604, Math.max(1, Math.round((State.pdfPage / State.pdfTotalPages) * 604)));
                recordMushafPageVisit(approxPg);
            }
        }
    } catch {
        if (msg) {
            msg.style.display = 'block';
            msg.textContent = 'تعذر عرض الصفحة. استخدم زر «تحميل الملف PDF».';
        }
    }

    State.pdfRendering = false;
    if (State.pdfPendingPage !== null) {
        const next = State.pdfPendingPage;
        State.pdfPendingPage = null;
        renderPdfPage(next);
    }
}

function pdfJumpToVolume(volStr) {
    const v = parseInt(volStr, 10);
    if (!v) return;
    State.tabariVol = Math.max(1, Math.min(PDF_BOOKS.tabari.volumes, v));
    localStorage.setItem('anwar_tabari_vol', String(State.tabariVol));
    initSaudiMushafViewer();
}

function pdfPrevPage() {
    const meta = getActivePdfMeta();
    const step = _pdfSpreadMode ? 2 : 1;
    if (!State.pdfDocs[meta.docKey] || State.pdfPage <= 1) return;
    renderPdfPage(Math.max(1, State.pdfPage - step));
}

function pdfNextPage() {
    const meta = getActivePdfMeta();
    const step = _pdfSpreadMode ? 2 : 1;
    if (!State.pdfDocs[meta.docKey] || State.pdfPage >= State.pdfTotalPages) return;
    renderPdfPage(Math.min(State.pdfTotalPages, State.pdfPage + step));
}

function pdfJumpToInput() {
    const val = parseInt(document.getElementById('saudiPageInput')?.value || '1', 10);
    if (!val) return;
    const meta = getActivePdfMeta();
    if (State.pdfDocs[meta.docKey]) {
        renderPdfPage(val);
    } else {
        const frame = document.getElementById('saudiFallbackFrame');
        if (frame) frame.src = `${meta.url}#page=${val}`;
    }
}

function pdfJumpToSurah(pageVal) {
    const p = parseInt(pageVal, 10);
    if (!p) return;
    const meta = getActivePdfMeta();
    const offset = meta.bookId === 'saudi' ? (State.pdfPageOffset || 0) : 0;
    const targetPdfPage = Math.min(State.pdfTotalPages || 640, p + offset);
    if (State.pdfDocs[meta.docKey]) renderPdfPage(targetPdfPage);
}

function pdfJumpToJuz(pageVal) {
    pdfJumpToSurah(pageVal);
}

function pdfZoom(delta) {
    State.pdfScale = Math.max(0.6, Math.min(2.8, +(State.pdfScale + delta).toFixed(2)));
    const meta = getActivePdfMeta();
    if (State.pdfDocs[meta.docKey]) renderPdfPage(State.pdfPage);
}

/* ---------- PC Keyboard Shortcuts inside PDF Viewer ---------- */
document.addEventListener('keydown', (ev) => {
    if (State.activePage !== 'saudi-mushaf') return;
    const tag = (ev.target && ev.target.tagName) ? ev.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if (ev.key === 'ArrowRight') {
        ev.preventDefault();
        pdfPrevPage();
    } else if (ev.key === 'ArrowLeft') {
        ev.preventDefault();
        pdfNextPage();
    } else if (ev.code === 'Space') {
        ev.preventDefault();
        pdfToggleAutoScroll();
    } else if (ev.key === 'f' || ev.key === 'F') {
        ev.preventDefault();
        pdfToggleFullscreen();
    } else if (ev.key === 'b' || ev.key === 'B') {
        pdfAddBookmark();
    }
});

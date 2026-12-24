/* Anwar Al-Furqan — Unified PDF.js Library Viewer (Mushafs, Tafsirs, Hadith Books) */

/* ---------- Interactive PDF.js Viewer (Mushafs & Tafsirs) ---------- */
const PDF_BOOKS = {
    saudi: {
        category: 'mushaf',
        url: 'assets/books/saudi-mushaf.pdf',
        title: '📖 المصحف — الطبعة السعودية (مصحف المدينة)',
        subtitle: 'طبعة مجمع الملك فهد لطباعة المصحف الشريف (برواية حفص — 640 صفحة) داخل عارض PDF التفاعلي',
        downloadName: 'مصحف_المدينة_المنورة_السعودي.pdf',
        hasSurahJump: true,
        offset: 3
    },
    shammarli: {
        category: 'mushaf',
        url: 'assets/books/shammarli.pdf',
        embedUrl: 'https://archive.org/embed/hdd_20210401_20210401',
        remoteDownloadUrl: 'https://archive.org/download/hdd_20210401_20210401/%D9%83%D8%AA%D8%A7%D8%A8%20%D9%85%D8%B5%D8%AD%D9%81%20%D8%A7%D9%84%D8%B4%D9%85%D8%B1%D9%84%D9%8A%20%D8%A7%D9%84%D8%A7%D8%B5%D8%AF%D8%A7%D8%B1%20%D8%A7%D9%84%D8%A7%D9%88%D9%84.%20HDD.pdf',
        title: '📖 المصحف — طبعة الشمرلي',
        subtitle: 'المصحف الشريف طبعة الشمرلي (522 صفحة) داخل عارض PDF التفاعلي',
        downloadName: 'المصحف_الشريف_طبعة_الشمرلي.pdf',
        hasSurahJump: false,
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

async function initSaudiMushafViewer() {
    const meta = getActivePdfMeta();
    const { bookId, book, docKey, pageKey, url, title, downloadName } = meta;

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
    const surahSel = document.getElementById('pdfSurahSelect');
    const volSel = document.getElementById('pdfVolumeSelect');

    if (titleEl) titleEl.textContent = title;
    if (subEl) subEl.textContent = book.subtitle;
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

    if (surahSel) {
        if (!surahSel.options.length) {
            surahSel.innerHTML = `<option value="">انتقل لسورة...</option>` + ANWAR_DATA.surahs.map(s =>
                `<option value="${s.page}">${s.id}. سورة ${s.name} (ص ${s.page})</option>`
            ).join('');
        }
        surahSel.style.display = book.hasSurahJump ? 'inline-block' : 'none';
    }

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
    const viewerBox = document.getElementById('pdfViewerContainer');
    const controlsBar = document.getElementById('pdfControlsBar');
    const fallbackFrame = document.getElementById('saudiFallbackFrame');

    const activateFallback = () => {
        const remoteSrc = meta.remoteDownloadUrl || url;
        const frameSrc = meta.embedUrl || remoteSrc;
        setDownloadButtonLink(dlEl, remoteSrc, downloadName);
        if (msg) msg.style.display = 'none';
        if (canvas) canvas.style.display = 'none';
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

    if (State.pdfDocs[docKey]) {
        const doc = State.pdfDocs[docKey];
        if (fallbackFrame) fallbackFrame.style.display = 'none';
        State.pdfTotalPages = doc.numPages;
        State.pdfPageOffset = book.hasSurahJump ? (doc.numPages >= 640 ? 3 : Math.max(0, doc.numPages - 604)) : 0;
        State.pdfPage = Math.max(1, Math.min(State.pdfTotalPages, State.pdfPage));
        const inp = document.getElementById('saudiPageInput');
        if (inp) inp.max = State.pdfTotalPages;
        renderPdfPage(State.pdfPage);
        return;
    }

    if (typeof window.pdfjsLib === 'undefined') {
        activateFallback();
        return;
    }

    window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

    const applyLoadedDoc = (doc, resolvedUrl) => {
        State.pdfDocs[docKey] = doc;
        // If user switched tabs/volumes while loading, only render if still on same docKey
        if (getActivePdfMeta().docKey !== docKey) return;
        if (resolvedUrl) setDownloadButtonLink(dlEl, resolvedUrl, downloadName);
        State.pdfTotalPages = doc.numPages;
        State.pdfPageOffset = book.hasSurahJump ? (doc.numPages >= 640 ? 3 : Math.max(0, doc.numPages - 604)) : 0;
        State.pdfPage = Math.max(1, Math.min(State.pdfTotalPages, State.pdfPage));
        const inp = document.getElementById('saudiPageInput');
        if (inp) inp.max = State.pdfTotalPages;
        renderPdfPage(State.pdfPage);
    };

    try {
        if (fallbackFrame) fallbackFrame.style.display = 'none';
        if (canvas) canvas.style.display = 'none';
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
    localStorage.setItem(meta.pageKey, String(State.pdfPage));

    const msg = document.getElementById('pdfLoadingMsg');
    const canvas = document.getElementById('pdfCanvas');
    const status = document.getElementById('pdfPageStatus');
    const inp = document.getElementById('saudiPageInput');
    if (status) status.textContent = `صفحة ${State.pdfPage} / ${State.pdfTotalPages}`;
    if (inp) inp.value = State.pdfPage;

    try {
        const page = await doc.getPage(State.pdfPage);
        const viewport = page.getViewport({ scale: State.pdfScale });
        const ctx = canvas.getContext('2d');
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(viewport.width * ratio);
        canvas.height = Math.floor(viewport.height * ratio);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        await page.render({ canvasContext: ctx, viewport }).promise;

        if (msg) msg.style.display = 'none';
        canvas.style.display = 'block';

        if (typeof recordMushafPageVisit === 'function') {
            if (meta.bookId === 'saudi' && State.pdfPage > (State.pdfPageOffset || 0)) {
                const mushafPg = Math.min(604, State.pdfPage - (State.pdfPageOffset || 0));
                recordMushafPageVisit(mushafPg);
            } else if (meta.bookId === 'shammarli' && State.pdfTotalPages > 10) {
                const approxPg = Math.min(604, Math.max(1, Math.round((State.pdfPage / State.pdfTotalPages) * 604)));
                recordMushafPageVisit(approxPg);
            }
        }
    } catch {
        if (msg) {
            msg.style.display = 'block';
            msg.textContent = 'تعذر عرض الصفحة. استخدم زر «فتح في تبويب مستقل» أو «تحميل الملف».';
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
    if (!State.pdfDocs[meta.docKey] || State.pdfPage <= 1) return;
    renderPdfPage(State.pdfPage - 1);
}

function pdfNextPage() {
    const meta = getActivePdfMeta();
    if (!State.pdfDocs[meta.docKey] || State.pdfPage >= State.pdfTotalPages) return;
    renderPdfPage(State.pdfPage + 1);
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

function pdfJumpToSurah(mushafPage) {
    const p = parseInt(mushafPage, 10);
    if (!p) return;
    const meta = getActivePdfMeta();
    const targetPdfPage = Math.min(State.pdfTotalPages || 640, p + (State.pdfPageOffset || 0));
    if (State.pdfDocs[meta.docKey]) renderPdfPage(targetPdfPage);
}

function pdfZoom(delta) {
    State.pdfScale = Math.max(0.7, Math.min(2.6, +(State.pdfScale + delta).toFixed(2)));
    const meta = getActivePdfMeta();
    if (State.pdfDocs[meta.docKey]) renderPdfPage(State.pdfPage);
}


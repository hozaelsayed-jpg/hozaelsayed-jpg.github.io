/* =====================================================================
   Anwar Al-Furqan — Multi-Tafsir Comparison Hub («مقارنة التفاسير»)
   100% Authentic Verified Sources (Local Offline + Free CDN, $0)
   Transparent Lexical Convergence & Methodology Analyzer (Zero Fabrication)
   ===================================================================== */

(function () {
    const PREF_KEY = 'anwar_tafsir_compare_sources_v1';

    const TAFSIR_SOURCES = [
        {
            id: 'local:muyassar',
            cdnSlug: 'ar-tafsir-muyassar',
            name: 'التفسير الميسّر',
            author: 'مجمع الملك فهد لطباعة المصحف الشريف',
            era: 'معاصر',
            school: 'شرح ميسّر وواضح لعموم القراء',
            icon: '📖',
            color: '#d4a24c',
            offline: true
        },
        {
            id: 'local:jalalayn',
            cdnSlug: 'ar-tafsir-al-jalalayn',
            name: 'تفسير الجلالين',
            author: 'جلال الدين المحلي والسيوطي',
            era: '911 هـ',
            school: 'مختصر لفظي وإعرابي موجز',
            icon: '📘',
            color: '#60a5fa',
            offline: true
        },
        {
            id: 'ar-tafsir-al-mukhtasar',
            cdnSlug: 'ar-tafsir-al-mukhtasar',
            name: 'المختصر في التفسير',
            author: 'مركز تفسير للدراسات القرآنية',
            era: 'معاصر',
            school: 'معنى موجز مع هدايات الآيات',
            icon: '🌿',
            color: '#34d399',
            offline: false
        },
        {
            id: 'ar-tafseer-al-saddi',
            cdnSlug: 'ar-tafseer-al-saddi',
            name: 'تفسير السعدي',
            author: 'الشيخ عبد الرحمن السعدي',
            era: '1376 هـ',
            school: 'تفسير تربوي سهل ومقاصدي',
            icon: '🌱',
            color: '#10b981',
            offline: false
        },
        {
            id: 'ar-tafsir-ibn-kathir',
            cdnSlug: 'ar-tafsir-ibn-kathir',
            name: 'تفسير ابن كثير',
            author: 'الحافظ إسماعيل بن كثير',
            era: '774 هـ',
            school: 'تفسير القرآن بالقرآن والسنة وأقوال السلف',
            icon: '📙',
            color: '#f59e0b',
            offline: false
        },
        {
            id: 'ar-tafsir-al-tabari',
            cdnSlug: 'ar-tafsir-al-tabari',
            name: 'تفسير الطبري',
            author: 'الإمام محمد بن جرير الطبري',
            era: '310 هـ',
            school: 'بالمأثور واللغة والترجيح بين الأقوال',
            icon: '📒',
            color: '#eab308',
            offline: false
        },
        {
            id: 'ar-tafseer-al-qurtubi',
            cdnSlug: 'ar-tafseer-al-qurtubi',
            name: 'تفسير القرطبي',
            author: 'الإمام أبو عبد الله القرطبي',
            era: '671 هـ',
            school: 'أحكام القرآن والفقه واللغة والقراءات',
            icon: '⚖️',
            color: '#a78bfa',
            offline: false
        },
        {
            id: 'ar-tafsir-al-baghawi',
            cdnSlug: 'ar-tafsir-al-baghawi',
            name: 'تفسير البغوي',
            author: 'الإمام الحسين بن مسعود البغوي',
            era: '516 هـ',
            school: 'بالمأثور معتدل ومختصر وقليل الإسرائيليات',
            icon: '📗',
            color: '#22c55e',
            offline: false
        },
        {
            id: 'ar-tafseer-tahrir-al-tanwir',
            cdnSlug: 'ar-tafseer-tahrir-al-tanwir',
            name: 'التحرير والتنوير',
            author: 'الشيخ محمد الطاهر بن عاشور',
            era: '1393 هـ',
            school: 'البلاغة العربية والنظم والمقاصد',
            icon: '✨',
            color: '#38bdf8',
            offline: false
        },
        {
            id: 'al-i-rab-al-muyassar',
            cdnSlug: 'al-i-rab-al-muyassar',
            name: 'إعراب القرآن الميسّر',
            author: 'مؤسسة دار الغوثاني للدراسات القرآنية',
            era: 'معاصر',
            school: 'تحليل نحوي وإعرابي للآية',
            icon: '📐',
            color: '#fb923c',
            offline: false
        }
    ];

    const PRESETS = {
        mothers: {
            label: 'أمهات التفسير (4)',
            ids: ['ar-tafsir-al-tabari', 'ar-tafsir-ibn-kathir', 'ar-tafseer-al-qurtubi', 'ar-tafseer-al-saddi']
        },
        quick: {
            label: 'المختصرات السريعة (4)',
            ids: ['local:muyassar', 'ar-tafsir-al-mukhtasar', 'local:jalalayn', 'ar-tafseer-al-saddi']
        },
        lang: {
            label: 'اللغة والبلاغة والأحكام (4)',
            ids: ['ar-tafsir-al-tabari', 'ar-tafseer-al-qurtubi', 'ar-tafseer-tahrir-al-tanwir', 'al-i-rab-al-muyassar']
        },
        all: {
            label: 'كل المصادر (10)',
            ids: TAFSIR_SOURCES.map(s => s.id)
        }
    };

    const STOPWORDS = new Set([
        'في', 'من', 'على', 'إلى', 'عن', 'أن', 'إن', 'ما', 'لا', 'لم', 'لن', 'قد', 'كان', 'كانت', 'يكون', 'تكون',
        'هو', 'هي', 'هم', 'هن', 'هذا', 'هذه', 'ذلك', 'تلك', 'الذي', 'التي', 'الذين', 'اللذين', 'اللواتي', 'اللاتي',
        'قال', 'يقول', 'قيل', 'تعالى', 'الله', 'عز', 'وجل', 'سبحانه', 'أي', 'او', 'أو', 'ثم', 'بل', 'حتى', 'مع',
        'بين', 'عند', 'بعد', 'قبل', 'غير', 'كل', 'بعض', 'مثل', 'كما', 'لما', 'إذا', 'إذ', 'لو', 'لولا', 'إلا',
        'وهو', 'وهي', 'وهم', 'وأن', 'وإن', 'وفي', 'ومن', 'وعلى', 'وإلى', 'ولا', 'وما', 'فلما', 'فإن', 'فهو', 'فيها',
        'منها', 'منه', 'عليه', 'عليهم', 'عليها', 'إليه', 'إليهم', 'لهم', 'له', 'لها', 'بها', 'به', 'بهم', 'فيهم',
        'عنه', 'عنها', 'عنهم', 'ذلكم', 'أنه', 'أنها', 'أنهم', 'لأن', 'لأنه', 'حتى', 'حين', 'أكثر', 'أحد', 'وهذا',
        'وهذه', 'فقد', 'وقد', 'ولهذا', 'ولذلك', 'أهل', 'قوله', 'قول', 'معنى', 'معناه', 'سورة', 'آية', 'الآية', 'بمعنى',
        'يعني', 'فيه', 'يكونوا', 'كذلك', 'حيث', 'أولا', 'ثانيا', 'وقوله', 'وروي', 'رواه', 'حدثنا', 'أخبرنا', 'صفحة',
        'قالوا', 'فإنه', 'وإنه', 'فإذا', 'وإذا', 'فلا', 'الناس', 'الأمر', 'الأشياء', 'شيء', 'الشيء', 'بذلك', 'عليك',
        'منك', 'لك', 'لكم', 'بكم', 'نا', 'هم', 'كما', 'إنما', 'فإنما', 'ولم', 'ولكن', 'لكن', 'أمر', 'دون', 'نحو'
    ]);

    const ASPECT_RULES = [
        { key: 'athar', label: 'أثر وروايات السلف', icon: '📜', re: /(حدثنا|أخبرنا|روى|روي|أخرج|ابن عباس|مجاهد|قتادة|الضحاك|السدي|ابن مسعود|عن النبي|رسول الله|صحيح|إسناد)/g },
        { key: 'fiqh', label: 'أحكام ومسائل فقهية', icon: '⚖️', re: /(مسألة|مسائل|حكم|أحكام|واجب|فريضة|فرض|مستحب|مندوب|حرام|محرم|مكروه|جائز|مذهب|الشافعي|مالك|أبو حنيفة|أحمد|العلماء|الفقهاء|اتفق|أجمع)/g },
        { key: 'qiraat', label: 'قراءات وضبط حروف', icon: '🎙️', re: /(قرأ|قراءة|القراء|نافع|عاصم|حمزة|الكسائي|أبو عمرو|ابن عامر|بتشديد|بالتخفيف|بفتح|بكسر|بضم|قرئت)/g },
        { key: 'grammar', label: 'لغة وإعراب وبلاغة', icon: '📐', re: /(مبتدأ|خبر|فاعل|مفعول|مجرور|مضاف|منصوب|مرفوع|مجزوم|جار ومجرور|تقديره|متعلق|اللغة|لغة|الاستعارة|المجاز|البلاغة|النظم|الفصاحة|التقديم|التأخير)/g },
        { key: 'uloom', label: 'علوم القرآن وأسباب النزول', icon: '🧭', re: /(سبب نزول|نزلت في|نزل في|مكية|مدنية|منسوخ|ناسخ|النسخ|مكي|مدني|تسمية السورة)/g },
        { key: 'tarbiya', label: 'هدايات وفوائد تربوية', icon: '🌿', re: /(هداية|فائدة|فوائد|عبرة|حكمة|تربية|مقصد|مقاصد|ينبغي|فيه دليل|يدل على|الإيمان|التقوى|القلب|العمل|العبد)/g }
    ];

    const DIFF_SENTENCE_RE = /(اختلف|الخلاف|قيل|قولان|أقوال|ثلاثة أقوال|أربعة أقوال|الصواب من القول|الأصح|الراجح|وأولى الأقوال|والصحيح عند|وفيه وجوه)/;

    let compareState = {
        surahId: 1,
        ayahNum: 1,
        selectedIds: loadSavedSourceIds(),
        activeHighlight: '',
        loaded: [], // [{ source, text }]
        surahCache: {},
        initDone: false
    };

    function loadSavedSourceIds() {
        try {
            const raw = localStorage.getItem(PREF_KEY);
            if (raw) {
                const arr = JSON.parse(raw);
                if (Array.isArray(arr) && arr.length) {
                    const valid = arr.filter(id => TAFSIR_SOURCES.some(s => s.id === id));
                    if (valid.length) return valid;
                }
            }
        } catch {
            // fallback below
        }
        return PRESETS.mothers.ids.slice();
    }

    function saveSourceIds() {
        localStorage.setItem(PREF_KEY, JSON.stringify(compareState.selectedIds));
    }

    function normToken(word) {
        return String(word || '')
            .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\uFEFF]/g, '')
            .replace(/[أإآٱ]/g, 'ا')
            .replace(/ة/g, 'ه')
            .replace(/ى/g, 'ي')
            .replace(/[^\u0621-\u064A]/g, '')
            .replace(/^(وال|فال|بال|كال|لل|ال)/, '');
    }

    function stripNoiseText(t) {
        return String(t || '')
            .replace(/<[^>]+>/g, ' ')
            .replace(/&nbsp;/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function extractKeywordCounts(text) {
        const counts = new Map();
        const rawWords = stripNoiseText(text).split(/\s+/);
        for (const rw of rawWords) {
            const norm = normToken(rw);
            if (!norm || norm.length < 3) continue;
            if (STOPWORDS.has(norm)) continue;
            // Also skip common short prepositional prefixes attached to stopwords
            const stripped = rw.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\uFEFF]/g, '').replace(/[^\u0621-\u064A]/g, '');
            if (STOPWORDS.has(stripped)) continue;
            const prev = counts.get(norm) || { count: 0, display: stripped.replace(/^و/, '') || norm };
            prev.count += 1;
            counts.set(norm, prev);
        }
        return counts;
    }

    function countMatches(text, regex) {
        const clean = String(text || '').replace(/[\u0610-\u061A\u064B-\u065F\u0670]/g, '');
        const m = clean.match(regex);
        return m ? m.length : 0;
    }

    function extractDiffSnippets(text) {
        const parts = stripNoiseText(text).split(/([.!؟؛\n])/);
        const hits = [];
        for (let i = 0; i < parts.length; i += 2) {
            const seg = (parts[i] || '').trim();
            const unDiac = seg.replace(/[\u0610-\u061A\u064B-\u065F\u0670]/g, '');
            if (seg.length >= 28 && DIFF_SENTENCE_RE.test(unDiac)) {
                hits.push(seg.length > 220 ? seg.slice(0, 218) + '...' : seg);
                if (hits.length >= 2) break;
            }
        }
        return hits;
    }

    function highlightKeywordInHtml(text, keywordNorm) {
        const escaped = escapeHtml(text);
        if (!keywordNorm) return escaped;
        return escaped.split(/(\s+)/).map(tok => {
            if (!tok.trim()) return tok;
            const n = normToken(tok);
            if (n && (n === keywordNorm || (keywordNorm.length >= 4 && n.includes(keywordNorm)))) {
                return `<mark class="tc-mark">${tok}</mark>`;
            }
            return tok;
        }).join('');
    }

    async function fetchLocalJsonMap(kind, surahId) {
        const cacheKey = `local_${kind}_${surahId}`;
        if (compareState.surahCache[cacheKey]) return compareState.surahCache[cacheKey];
        const map = new Map();
        try {
            if (kind === 'muyassar') {
                const data = (typeof CloudSync !== 'undefined' && CloudSync.getMuyassarData)
                    ? await CloudSync.getMuyassarData()
                    : await fetch('assets/data/tafsir-muyassar.json').then(r => r.json());
                if (Array.isArray(data) && Array.isArray(data[surahId - 1])) {
                    data[surahId - 1].forEach((txt, idx) => {
                        if (txt) map.set(idx + 1, stripNoiseText(txt));
                    });
                } else {
                    const sObj = Array.isArray(data)
                        ? data.find(x => (x.n || x.number) === surahId)
                        : (data && data.data && data.data.surahs ? data.data.surahs.find(x => x.number === surahId) : null);
                    if (sObj && Array.isArray(sObj.ayahs)) {
                        sObj.ayahs.forEach(a => map.set(Number(a.i || a.numberInSurah || a.n), stripNoiseText(a.t || a.text || '')));
                    }
                }
            } else if (kind === 'jalalayn') {
                const res = await fetch('assets/data/jalalayn.json');
                const j = await res.json();
                const sObj = j?.data?.surahs?.find(x => x.number === surahId);
                if (sObj && Array.isArray(sObj.ayahs)) {
                    sObj.ayahs.forEach(a => map.set(Number(a.numberInSurah), a.text || ''));
                }
            }
        } catch {
            // fallback handled by CDN below
        }
        if (map.size > 0) compareState.surahCache[cacheKey] = map;
        return map;
    }

    async function fetchTafsirSurahMap(source, surahId) {
        const cacheKey = `${source.id}_${surahId}`;
        if (compareState.surahCache[cacheKey]) return compareState.surahCache[cacheKey];

        // 1. Offline local sources first
        if (source.id === 'local:muyassar') {
            const lm = await fetchLocalJsonMap('muyassar', surahId);
            if (lm.size) { compareState.surahCache[cacheKey] = lm; return lm; }
        }
        if (source.id === 'local:jalalayn') {
            const lm = await fetchLocalJsonMap('jalalayn', surahId);
            if (lm.size) { compareState.surahCache[cacheKey] = lm; return lm; }
        }

        // 2. Shared Quran Reader CDN cache if available
        if (typeof getCdnTafsirMap === 'function') {
            try {
                const m = await getCdnTafsirMap(source.cdnSlug, [surahId]);
                const numMap = new Map();
                m.forEach((txt, k) => {
                    const ay = Number(String(k).split(':')[1]);
                    if (ay && txt) numMap.set(ay, stripNoiseText(txt));
                });
                if (numMap.size) { compareState.surahCache[cacheKey] = numMap; return numMap; }
            } catch {
                // fallback below
            }
        }

        // 3. Direct spa5k CDN fetch
        const numMap = new Map();
        try {
            const res = await fetch(`https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/${source.cdnSlug}/${surahId}.json`);
            if (res.ok) {
                const list = await res.json();
                if (Array.isArray(list)) {
                    list.forEach(item => {
                        if (item && item.ayah && item.text) numMap.set(Number(item.ayah), stripNoiseText(item.text));
                    });
                }
            }
        } catch {
            // Leave uncached so user can retry
        }
        if (numMap.size) compareState.surahCache[cacheKey] = numMap;
        return numMap;
    }

    async function getAyahText(surahId, ayahNum) {
        try {
            const q = (typeof CloudSync !== 'undefined' && CloudSync.getQuranData)
                ? await CloudSync.getQuranData()
                : await fetch('assets/data/quran-uthmani.json').then(r => r.json());
            const sObj = Array.isArray(q) ? q.find(x => x.n === surahId) : null;
            const ay = sObj?.ayahs?.find(a => (a.i || a.n) === ayahNum);
            let txt = ay ? ay.t.replace(/\uFEFF/g, '').trim() : '';
            if (surahId !== 1 && surahId !== 9 && ayahNum === 1) {
                txt = txt.replace(/^بِسْمِ\s+ٱللَّهِ\s+ٱلرَّحْمَٰنِ\s+ٱلرَّحِيمِ\s*/, '').trim();
            }
            return txt;
        } catch {
            return '';
        }
    }

    function analyzeComparison(loaded) {
        const valid = loaded.filter(x => x.text && x.text.trim().length > 0);
        if (valid.length < 2) return null;

        // 1. Common terms (agreement axes)
        const docMaps = valid.map(x => extractKeywordCounts(x.text));
        const globalDf = new Map();
        docMaps.forEach((dm, docIdx) => {
            dm.forEach((val, norm) => {
                const entry = globalDf.get(norm) || { docs: new Set(), total: 0, display: val.display };
                entry.docs.add(docIdx);
                entry.total += val.count;
                globalDf.set(norm, entry);
            });
        });

        const minShared = valid.length >= 3 ? Math.max(2, Math.ceil(valid.length * 0.6)) : 2;
        const sharedTerms = [...globalDf.entries()]
            .filter(([, e]) => e.docs.size >= minShared)
            .sort((a, b) => (b[1].docs.size - a[1].docs.size) || (b[1].total - a[1].total))
            .slice(0, 14)
            .map(([norm, e]) => ({ norm, label: e.display, docsCount: e.docs.size, total: e.total }));

        // 2. Per-tafsir scholarly aspects & distinct keywords
        const perSource = valid.map((item, idx) => {
            const dm = docMaps[idx];
            const aspects = ASPECT_RULES.map(rule => ({
                key: rule.key,
                label: rule.label,
                icon: rule.icon,
                hits: countMatches(item.text, rule.re)
            })).filter(a => a.hits > 0).sort((a, b) => b.hits - a.hits);

            const distinctTerms = [...dm.entries()]
                .filter(([norm]) => (globalDf.get(norm)?.docs.size || 0) === 1 && norm.length >= 4)
                .sort((a, b) => b[1].count - a[1].count)
                .slice(0, 5)
                .map(([norm, v]) => ({ norm, label: v.display }));

            const diffSnippets = extractDiffSnippets(item.text);
            const wordCount = stripNoiseText(item.text).split(/\s+/).filter(Boolean).length;
            return {
                source: item.source,
                wordCount,
                aspects,
                distinctTerms,
                diffSnippets
            };
        });

        return { totalSources: valid.length, sharedTerms, perSource };
    }

    function renderSourceChips() {
        const box = document.getElementById('tcSourceChips');
        if (!box) return;
        box.innerHTML = TAFSIR_SOURCES.map(s => {
            const active = compareState.selectedIds.includes(s.id);
            return `
                <button type="button" class="chip-btn ${active ? 'btn-gold' : ''}" onclick="TafsirCompare.toggleSource('${s.id}')" title="${escapeHtml(s.school)}">
                    ${s.icon} ${escapeHtml(s.name)} ${s.offline ? '<small style="opacity:0.75;">(أوفلاين)</small>' : ''}
                </button>
            `;
        }).join('');
    }

    function renderPresetChips() {
        const box = document.getElementById('tcPresetBtns');
        if (!box) return;
        box.innerHTML = Object.entries(PRESETS).map(([k, p]) => `
            <button type="button" class="btn-ghost" style="padding:6px 12px; font-size:0.8rem;" onclick="TafsirCompare.applyPreset('${k}')">${escapeHtml(p.label)}</button>
        `).join('');
    }

    function populateSurahAndAyah() {
        const sSel = document.getElementById('tcSurahSelect');
        const aInp = document.getElementById('tcAyahInput');
        if (!sSel || typeof ANWAR_DATA === 'undefined') return;
        if (!sSel.options.length) {
            sSel.innerHTML = ANWAR_DATA.surahs.map(s => `<option value="${s.id}">${s.id}. سورة ${escapeHtml(s.name)} (${s.ayahs})</option>`).join('');
        }
        sSel.value = String(compareState.surahId);
        const sMeta = ANWAR_DATA.surahs.find(s => s.id === compareState.surahId) || ANWAR_DATA.surahs[0];
        if (aInp) {
            aInp.max = String(sMeta.ayahs);
            compareState.ayahNum = Math.max(1, Math.min(sMeta.ayahs, compareState.ayahNum));
            aInp.value = String(compareState.ayahNum);
        }
    }

    function renderAnalysisAndCards(analysis) {
        const analysisBox = document.getElementById('tcAnalysisBox');
        const cardsBox = document.getElementById('tcCardsGrid');
        if (!cardsBox) return;

        if (analysisBox) {
            if (!analysis) {
                analysisBox.innerHTML = `<p class="dim" style="margin:0; font-size:0.84rem;">اختر مصدرين على الأقل لإظهار تحليل المحاور المشتركة والفروق المنهجية.</p>`;
            } else {
                const sharedHtml = analysis.sharedTerms.length
                    ? analysis.sharedTerms.map(t => `
                        <button type="button" class="chip-btn ${compareState.activeHighlight === t.norm ? 'btn-gold' : ''}" onclick="TafsirCompare.toggleHighlight('${t.norm}')" title="تظهر في ${t.docsCount} من ${analysis.totalSources} تفاسير">
                            ${escapeHtml(t.label)} <small>(${t.docsCount}/${analysis.totalSources})</small>
                        </button>
                    `).join('')
                    : `<span class="dim" style="font-size:0.84rem;">لم تُرصد ألفاظ مشتركة كثيرة بين التفاسير المختارة لهذه الآية.</span>`;

                const diffQuotesHtml = analysis.perSource
                    .filter(p => p.diffSnippets.length > 0)
                    .map(p => `
                        <div class="tc-diff-quote">
                            <strong style="color:${p.source.color};">${p.source.icon} ${escapeHtml(p.source.name)}:</strong>
                            ${p.diffSnippets.map(q => `<div class="tc-diff-snippet">«${escapeHtml(q)}»</div>`).join('')}
                        </div>
                    `).join('');

                analysisBox.innerHTML = `
                    <div class="tc-disclaimer">
                        ℹ️ <strong>تنبيه الأمانة العلمية:</strong> هذا الملخص <em>تحليل لفظي ومنهجي آلي</em> مستخرج مباشرة من نصوص العلماء المعروضة بالأسفل لمساعدة الباحث في القراءة السريعة — <strong>وليس فتوى ولا اجتهاداً ولا يغني عن قراءة الأصل كاملاً</strong>.
                    </div>

                    <div class="tc-analysis-grid">
                        <div class="tc-analysis-block">
                            <h3 class="gold-text" style="margin:0 0 8px; font-size:0.96rem;">🤝 محاور الاتفاق اللفظي والمعاني المشتركة</h3>
                            <p class="dim" style="font-size:0.76rem; margin:0 0 8px;">اضغط على أي كلمة لتظليلها داخل كل التفاسير أدناه فوراً:</p>
                            <div style="display:flex; flex-wrap:wrap; gap:6px;">
                                ${sharedHtml}
                                ${compareState.activeHighlight ? `<button type="button" class="btn-ghost" style="padding:4px 10px; font-size:0.75rem;" onclick="TafsirCompare.toggleHighlight('')">إلغاء التظليل ✕</button>` : ''}
                            </div>
                        </div>

                        <div class="tc-analysis-block">
                            <h3 class="gold-text" style="margin:0 0 8px; font-size:0.96rem;">🧭 أوجه التنوع والمنهج العلمي بين المصادر</h3>
                            <div style="display:grid; gap:8px;">
                                ${analysis.perSource.map(p => `
                                    <div class="tc-aspect-row">
                                        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap;">
                                            <strong style="color:${p.source.color}; font-size:0.86rem;">${p.source.icon} ${escapeHtml(p.source.name)}</strong>
                                            <span class="dim" style="font-size:0.74rem;">${p.wordCount} كلمة • ${escapeHtml(p.source.school)}</span>
                                        </div>
                                        <div style="display:flex; flex-wrap:wrap; gap:5px; margin-top:4px;">
                                            ${p.aspects.slice(0, 3).map(a => `<span class="tc-mini-tag">${a.icon} ${escapeHtml(a.label)} (${a.hits})</span>`).join('')}
                                            ${p.distinctTerms.slice(0, 3).map(dt => `<button type="button" class="tc-mini-term" onclick="TafsirCompare.toggleHighlight('${dt.norm}')">+ ${escapeHtml(dt.label)}</button>`).join('')}
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>

                    ${diffQuotesHtml ? `
                        <div class="tc-analysis-block" style="margin-top:12px;">
                            <h3 class="gold-text" style="margin:0 0 8px; font-size:0.96rem;">⚖️ مواضع التعدد أو الترجيح أو الاختلاف المنقولة حرفياً من النصوص</h3>
                            <div style="display:grid; gap:8px;">${diffQuotesHtml}</div>
                        </div>
                    ` : ''}
                `;
            }
        }

        cardsBox.innerHTML = compareState.loaded.map((item, idx) => {
            const s = item.source;
            const txt = item.text || 'غير متوفر لهذه الآية في هذا المصدر حالياً.';
            const isLong = txt.length > 680;
            const bodyHtml = highlightKeywordInHtml(txt, compareState.activeHighlight);
            return `
                <article class="panel tc-card" style="border-top:3px solid ${s.color};">
                    <div class="tc-card-head">
                        <div>
                            <h3 style="margin:0; font-size:1rem; color:${s.color};">${s.icon} ${escapeHtml(s.name)}</h3>
                            <div class="dim" style="font-size:0.75rem; margin-top:2px;">${escapeHtml(s.author)} • ${escapeHtml(s.era)}</div>
                        </div>
                        <button type="button" class="chip-btn" style="padding:5px 10px; font-size:0.75rem;" onclick="TafsirCompare.copyOne(${idx})">📋 نسخ</button>
                    </div>
                    <div class="tc-school-badge">${escapeHtml(s.school)}</div>
                    <div id="tcBody_${idx}" class="tc-card-body ${isLong ? 'is-clamped' : ''}">${bodyHtml}</div>
                    ${isLong ? `<button type="button" class="btn-ghost tc-expand-btn" onclick="TafsirCompare.toggleExpand(${idx}, this)">اقرأ التفسير كاملاً ▾</button>` : ''}
                </article>
            `;
        }).join('');
    }

    async function runComparison() {
        const sMeta = ANWAR_DATA.surahs.find(s => s.id === compareState.surahId) || ANWAR_DATA.surahs[0];
        const ayahBox = document.getElementById('tcAyahTextBox');
        const cardsBox = document.getElementById('tcCardsGrid');
        const analysisBox = document.getElementById('tcAnalysisBox');
        if (!cardsBox) return;

        compareState.activeHighlight = '';
        if (ayahBox) ayahBox.innerHTML = `<p class="dim" style="margin:0;">جاري تحميل الآية...</p>`;
        cardsBox.innerHTML = `<p class="dim" style="grid-column:1/-1; text-align:center;">⏳ جاري جلب التفاسير الموثقة للمقارنة...</p>`;
        if (analysisBox) analysisBox.innerHTML = '';

        const [ayahText, ...maps] = await Promise.all([
            getAyahText(compareState.surahId, compareState.ayahNum),
            ...compareState.selectedIds.map(id => {
                const src = TAFSIR_SOURCES.find(x => x.id === id);
                return src ? fetchTafsirSurahMap(src, compareState.surahId) : Promise.resolve(new Map());
            })
        ]);

        if (ayahBox) {
            ayahBox.innerHTML = `
                <div class="quran-text" style="font-size:1.55rem; line-height:2.1; text-align:center; color:var(--text-primary); margin-bottom:10px;">
                    ﴿ ${escapeHtml(ayahText || '—')} ﴾
                </div>
                <div style="display:flex; justify-content:center; align-items:center; flex-wrap:wrap; gap:8px;">
                    <span class="chip-btn" style="color:var(--gold); border-color:var(--gold-dim);">سورة ${escapeHtml(sMeta.name)} • الآية ${compareState.ayahNum}</span>
                    <button type="button" class="chip-btn" onclick="TafsirCompare.openInReader()">📖 افتح في المصحف</button>
                    <button type="button" class="chip-btn" onclick="TafsirCompare.designInStudio()">🎨 صمّم في الاستوديو</button>
                    <button type="button" class="chip-btn" onclick="TafsirCompare.copyFullSummary()">📋 نسخ المقارنة</button>
                </div>
            `;
            ayahBox.dataset.ayahText = ayahText || '';
        }

        compareState.loaded = compareState.selectedIds.map((id, i) => {
            const source = TAFSIR_SOURCES.find(x => x.id === id);
            return {
                source,
                text: maps[i]?.get(compareState.ayahNum) || ''
            };
        }).filter(x => x.source);

        const analysis = analyzeComparison(compareState.loaded);
        renderAnalysisAndCards(analysis);
    }

    window.TafsirCompare = {
        TAFSIR_SOURCES,
        initPage() {
            populateSurahAndAyah();
            renderPresetChips();
            renderSourceChips();
            runComparison();
            compareState.initDone = true;
        },
        openForAyah(surahId, ayahNum) {
            compareState.surahId = parseInt(surahId, 10) || 1;
            compareState.ayahNum = parseInt(ayahNum, 10) || 1;
            window.location.hash = '#tafsir-compare';
            if (State.activePage === 'tafsir-compare') this.initPage();
        },
        onSurahChange() {
            compareState.surahId = parseInt(document.getElementById('tcSurahSelect')?.value || '1', 10) || 1;
            compareState.ayahNum = 1;
            populateSurahAndAyah();
            runComparison();
        },
        onAyahChange() {
            const sMeta = ANWAR_DATA.surahs.find(s => s.id === compareState.surahId) || ANWAR_DATA.surahs[0];
            const val = parseInt(document.getElementById('tcAyahInput')?.value || '1', 10) || 1;
            compareState.ayahNum = Math.max(1, Math.min(sMeta.ayahs, val));
            const aInp = document.getElementById('tcAyahInput');
            if (aInp) aInp.value = String(compareState.ayahNum);
            runComparison();
        },
        stepAyah(delta) {
            const sMeta = ANWAR_DATA.surahs.find(s => s.id === compareState.surahId) || ANWAR_DATA.surahs[0];
            compareState.ayahNum = Math.max(1, Math.min(sMeta.ayahs, compareState.ayahNum + delta));
            const aInp = document.getElementById('tcAyahInput');
            if (aInp) aInp.value = String(compareState.ayahNum);
            runComparison();
        },
        toggleSource(id) {
            const idx = compareState.selectedIds.indexOf(id);
            if (idx >= 0) {
                if (compareState.selectedIds.length <= 2) {
                    if (typeof showToast === 'function') showToast('اختر مصدرين على الأقل للمقارنة.', 'warn');
                    return;
                }
                compareState.selectedIds.splice(idx, 1);
            } else {
                compareState.selectedIds.push(id);
            }
            saveSourceIds();
            renderSourceChips();
            runComparison();
        },
        applyPreset(key) {
            const p = PRESETS[key];
            if (!p) return;
            compareState.selectedIds = p.ids.slice();
            saveSourceIds();
            renderSourceChips();
            runComparison();
        },
        toggleHighlight(norm) {
            compareState.activeHighlight = compareState.activeHighlight === norm ? '' : norm;
            const analysis = analyzeComparison(compareState.loaded);
            renderAnalysisAndCards(analysis);
        },
        toggleExpand(idx, btn) {
            const el = document.getElementById(`tcBody_${idx}`);
            if (!el) return;
            const clamped = el.classList.toggle('is-clamped');
            if (btn) btn.textContent = clamped ? 'اقرأ التفسير كاملاً ▾' : 'طيّ النص ▴';
        },
        copyOne(idx) {
            const item = compareState.loaded[idx];
            if (!item) return;
            const sMeta = ANWAR_DATA.surahs.find(s => s.id === compareState.surahId) || ANWAR_DATA.surahs[0];
            const out = `${item.source.name} — سورة ${sMeta.name} (الآية ${compareState.ayahNum}):\n${item.text}\n— أنوار الفرقان`;
            navigator.clipboard?.writeText(out).then(() => {
                if (typeof showToast === 'function') showToast(`تم نسخ ${item.source.name} ✓`, 'success');
            }).catch(() => {});
        },
        copyFullSummary() {
            const sMeta = ANWAR_DATA.surahs.find(s => s.id === compareState.surahId) || ANWAR_DATA.surahs[0];
            const ayahTxt = document.getElementById('tcAyahTextBox')?.dataset?.ayahText || '';
            const lines = [`﴿ ${ayahTxt} ﴾ — سورة ${sMeta.name}: ${compareState.ayahNum}`, ''];
            compareState.loaded.forEach(item => {
                const snip = item.text.length > 360 ? item.text.slice(0, 358) + '...' : item.text;
                lines.push(`【${item.source.name}】 (${item.source.school})\n${snip}\n`);
            });
            lines.push('— أنوار الفرقان (https://anwar-al-furqan.surge.sh/#tafsir-compare)');
            navigator.clipboard?.writeText(lines.join('\n')).then(() => {
                if (typeof showToast === 'function') showToast('تم نسخ ملخص المقارنة كاملاً ✓', 'success');
            }).catch(() => {});
        },
        openInReader() {
            if (typeof openSurah === 'function') openSurah(compareState.surahId, compareState.ayahNum);
        },
        designInStudio() {
            const sMeta = ANWAR_DATA.surahs.find(s => s.id === compareState.surahId) || ANWAR_DATA.surahs[0];
            const ayahTxt = document.getElementById('tcAyahTextBox')?.dataset?.ayahText || '';
            if (window.AnwarStudio && ayahTxt) {
                window.AnwarStudio.openInStudio({
                    contentType: 'quran',
                    text: ayahTxt,
                    reference: `سورة ${sMeta.name} • الآية ${compareState.ayahNum}`
                });
            }
        }
    };
})();

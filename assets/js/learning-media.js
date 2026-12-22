/* Anwar Al-Furqan — Hifz, Quiz, Dictionary, Radio, Hadith, Duas, Seerah & Media */

/* ---------- Hifz (Memorization) Engine ---------- */
function initHifzPage() {
    const surahSel = document.getElementById('hifzSurahSelect');
    const recSel = document.getElementById('hifzReciterSelect');

    if (surahSel && !surahSel.options.length) {
        surahSel.innerHTML = ANWAR_DATA.surahs.map(s =>
            `<option value="${s.id}" ${s.id === 114 ? 'selected' : ''}>${s.id}. سورة ${s.name} (${s.ayahs} آية)</option>`
        ).join('');
    }
    if (recSel) {
        recSel.innerHTML = ANWAR_DATA.reciters.map(r =>
            `<option value="${r.id}" ${r.id === State.reciter ? 'selected' : ''}>${r.name}</option>`
        ).join('');
    }
    updateHifzBadges();
    loadHifzSurah();
}

function updateHifzBadges() {
    const surahId = parseInt(document.getElementById('hifzSurahSelect')?.value || '114', 10);
    const isMem = State.hifzMemorized.includes(surahId);
    const markBtn = document.getElementById('hifzMarkBtn');
    const badge = document.getElementById('hifzProgressBadge');
    if (markBtn) {
        markBtn.textContent = isMem ? '★ السورة محفوظة ✓' : '☆ تحديد السورة كمحفوظة';
        markBtn.classList.toggle('btn-gold', isMem);
    }
    if (badge) badge.textContent = `المحفوظ: ${State.hifzMemorized.length} / 114 سورة`;
}

async function loadHifzSurah() {
    const surahId = parseInt(document.getElementById('hifzSurahSelect')?.value || '114', 10);
    updateHifzBadges();
    const box = document.getElementById('hifzAyahsContainer');
    box.innerHTML = `<p class="dim" style="text-align:center;">جاري تحميل آيات الحفظ...</p>`;

    try {
        const localHifz = (typeof OfflineQuran !== 'undefined') ? await OfflineQuran.getReaderSlice('surah', surahId) : null;
        const [txtData, audData] = await Promise.all([
            localHifz ? Promise.resolve({ code: 200, data: { ayahs: localHifz } }) : fetch(`https://api.alquran.cloud/v1/surah/${surahId}/quran-uthmani`).then(r => r.json()),
            navigator.onLine === false ? Promise.resolve({ code: 0 }) : fetch(`https://api.alquran.cloud/v1/surah/${surahId}/${State.reciter}`).then(r => r.json()).catch(() => ({ code: 0 }))
        ]);
        if (txtData.code === 200) {
            State.hifzAyahs = txtData.data.ayahs.map(a => ({
                ...a,
                text: stripLeadingBismillah(a.text, surahId, a.numberInSurah)
            }));
            State.hifzAudioUrls = (audData.code === 200 && audData.data ? audData.data.ayahs : []).map(a => a.audio);
            renderHifzAyahs();
        }
    } catch {
        box.innerHTML = `<p style="color:var(--error); text-align:center;">تعذر تحميل السورة. تأكد من الاتصال بالإنترنت.</p>`;
    }
}

function renderHifzAyahs() {
    const box = document.getElementById('hifzAyahsContainer');
    box.className = `panel ${State.hifzMasked ? 'hifz-masked' : ''}`;
    box.innerHTML = State.hifzAyahs.map((a, idx) => `
        <div class="hifz-ayah-card">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                <span class="chip-btn">آية ${a.numberInSurah}</span>
                <div style="display:flex; gap:6px;">
                    <button class="btn-ghost" style="padding:4px 10px; font-size:0.78rem;" onclick="playHifzAyah(${idx}, false)">▶ سماع</button>
                    <button class="btn-ghost" style="padding:4px 10px; font-size:0.78rem;" onclick="playHifzAyah(${idx}, true)">🔁 تكرار 3× </button>
                </div>
            </div>
            <div class="hifz-ayah-text" onclick="this.classList.toggle('revealed')">${escapeHtml(a.text)}</div>
        </div>
    `).join('');
}

function toggleHifzMask() {
    State.hifzMasked = !State.hifzMasked;
    const btn = document.getElementById('hifzToggleHideBtn');
    if (btn) btn.textContent = State.hifzMasked ? '👁️ إظهار كل الآيات' : '🙈 إخفاء النص للتسميع';
    renderHifzAyahs();
}

function toggleHifzMarkSurah() {
    const surahId = parseInt(document.getElementById('hifzSurahSelect')?.value || '114', 10);
    const idx = State.hifzMemorized.indexOf(surahId);
    if (idx >= 0) State.hifzMemorized.splice(idx, 1);
    else State.hifzMemorized.push(surahId);
    localStorage.setItem('anwar_hifzMemorized', JSON.stringify(State.hifzMemorized));
    updateHifzBadges();
}

function playHifzAyah(idx, repeat3) {
    const url = State.hifzAudioUrls[idx];
    if (!url) return;
    State.hifzAudio.pause();
    let remaining = repeat3 ? 3 : 1;
    State.hifzAudio.src = url;
    State.hifzAudio.onended = () => {
        remaining--;
        if (remaining > 0) State.hifzAudio.play().catch(() => {});
    };
    State.hifzAudio.play().catch(() => {});
}

/* ---------- Quran Quiz Engine ---------- */
function initQuizPage() {
    if (!State.quizCurrent) startQuiz(State.quizType);
    else updateQuizBadge();
}

function updateQuizBadge() {
    const el = document.getElementById('quizScoreBadge');
    if (el) el.textContent = `النقاط: ${State.quizScore} | أفضل نتيجة: ${State.quizBest}`;
}

function startQuiz(type = 'mixed') {
    State.quizType = type;
    document.querySelectorAll('button[data-quiztype]').forEach(b => {
        b.classList.toggle('btn-gold', b.getAttribute('data-quiztype') === type);
    });
    nextQuizQuestion();
}

async function nextQuizQuestion() {
    State.quizLocked = false;
    updateQuizBadge();
    const body = document.getElementById('quizBody');
    body.innerHTML = `<p class="dim" style="text-align:center;">جاري تحضير سؤال جديد...</p>`;

    const useInfo = State.quizType === 'info' || (State.quizType === 'mixed' && Math.random() < 0.4);

    if (useInfo) {
        const s = ANWAR_DATA.surahs[Math.floor(Math.random() * ANWAR_DATA.surahs.length)];
        const askType = Math.random() < 0.5;
        if (askType) {
            const correct = s.type;
            State.quizCurrent = {
                prompt: `ما نوع سورة «${s.name}» من حيث النزول؟`,
                options: ['مكية', 'مدنية'],
                correctIdx: correct === 'مكية' ? 0 : 1,
                note: `سورة ${s.name} سورة ${s.type} وعدد آياتها ${s.ayahs} آية.`
            };
        } else {
            const wrong = new Set([s.ayahs]);
            while (wrong.size < 4) {
                const candidate = ANWAR_DATA.surahs[Math.floor(Math.random() * ANWAR_DATA.surahs.length)].ayahs;
                wrong.add(candidate);
            }
            const opts = Array.from(wrong).sort(() => Math.random() - 0.5);
            State.quizCurrent = {
                prompt: `كم عدد آيات سورة «${s.name}»؟`,
                options: opts.map(n => `${n} آية`),
                correctIdx: opts.indexOf(s.ayahs),
                note: `سورة ${s.name} ترتيبها رقم ${s.id} في المصحف وعدد آياتها ${s.ayahs} آية.`
            };
        }
        renderQuizQuestion();
        return;
    }

    // Verse -> Which Surah question (offline local Quran first, falling back to live API)
    try {
        let picked = null;
        if (typeof OfflineQuran !== 'undefined') {
            for (let attempt = 0; attempt < 6; attempt++) {
                const off = await OfflineQuran.getRandomAyah(48);
                if (!off) break;
                const cleanTxt = stripLeadingBismillah(off.text, off.surah.number, off.numberInSurah);
                const isRepeatedRefrain = cleanTxt.includes('فَبِأَىِّ ءَالَآءِ رَبِّكُمَا') || cleanTxt.includes('وَيْلٌۭ يَوْمَئِذٍۢ لِّلْمُكَذِّبِينَ') || cleanTxt.length < 48;
                if (!isRepeatedRefrain) {
                    picked = { data: off, cleanTxt };
                    break;
                }
            }
        }
        if (!picked && navigator.onLine !== false) {
            for (let attempt = 0; attempt < 4; attempt++) {
                const randomGlobalAyah = Math.floor(Math.random() * 6236) + 1;
                const res = await fetch(`https://api.alquran.cloud/v1/ayah/${randomGlobalAyah}/quran-uthmani`);
                const json = await res.json();
                if (json.code === 200 && json.data) {
                    const sNum = json.data.surah.number;
                    const cleanTxt = stripLeadingBismillah(json.data.text, sNum, json.data.numberInSurah);
                    const isRepeatedRefrain = cleanTxt.includes('فَبِأَىِّ ءَالَآءِ رَبِّكُمَا') || cleanTxt.includes('وَيْلٌۭ يَوْمَئِذٍۢ لِّلْمُكَذِّبِينَ') || cleanTxt.length < 48;
                    if (!isRepeatedRefrain) {
                        picked = { data: json.data, cleanTxt };
                        break;
                    }
                }
            }
        }
        if (picked) {
            const surahMeta = ANWAR_DATA.surahs.find(s => s.id === picked.data.surah.number);
            const correctName = surahMeta ? surahMeta.name : picked.data.surah.name;
            const pool = new Set([correctName]);
            while (pool.size < 4) {
                pool.add(ANWAR_DATA.surahs[Math.floor(Math.random() * ANWAR_DATA.surahs.length)].name);
            }
            const opts = Array.from(pool).sort(() => Math.random() - 0.5);
            State.quizCurrent = {
                prompt: `في أي سورة وردت هذه الآية الكريمة؟`,
                ayahText: picked.cleanTxt,
                options: opts.map(n => `سورة ${n}`),
                correctIdx: opts.indexOf(correctName),
                note: `الآية رقم ${picked.data.numberInSurah} من سورة ${correctName}.`
            };
            renderQuizQuestion();
            return;
        }
    } catch {
        // Fallback to info question if offline
    }
    startQuiz('info');
}

function renderQuizQuestion() {
    const q = State.quizCurrent;
    const body = document.getElementById('quizBody');
    body.innerHTML = `
        <h3 style="margin-bottom:12px;">${q.prompt}</h3>
        ${q.ayahText ? `<p class="quran-text" style="font-size:1.5rem; color:var(--gold); background:rgba(212,162,76,0.08); padding:16px; border-radius:16px; margin-bottom:16px; text-align:center;">${escapeHtml(q.ayahText)}</p>` : ''}
        <div style="display:grid; gap:10px;" id="quizOpts">
            ${q.options.map((o, idx) => `
                <button class="azkar-card" style="justify-content:center; font-weight:700;" onclick="answerQuiz(${idx})">${escapeHtml(o)}</button>
            `).join('')}
        </div>
        <div id="quizFeedback" style="margin-top:14px; text-align:center;"></div>
    `;
}

function answerQuiz(idx) {
    if (State.quizLocked) return;
    State.quizLocked = true;
    const q = State.quizCurrent;
    const ok = idx === q.correctIdx;

    if (ok) {
        State.quizScore += 10;
        if (State.quizScore > State.quizBest) {
            State.quizBest = State.quizScore;
            localStorage.setItem('anwar_quizBest', String(State.quizBest));
        }
    } else {
        State.quizScore = Math.max(0, State.quizScore - 5);
    }
    updateQuizBadge();

    const btns = document.querySelectorAll('#quizOpts button');
    btns.forEach((b, i) => {
        if (i === q.correctIdx) {
            b.style.borderColor = 'var(--success)';
            b.style.background = 'rgba(34,197,94,0.16)';
        } else if (i === idx && !ok) {
            b.style.borderColor = 'var(--error)';
            b.style.background = 'rgba(239,68,68,0.16)';
        }
    });

    document.getElementById('quizFeedback').innerHTML = `
        <p style="font-weight:700; color:${ok ? 'var(--success)' : 'var(--error)'};">
            ${ok ? 'أحسنت! إجابة صحيحة ✓ (+10 نقاط)' : 'إجابة غير صحيحة ✕'}
        </p>
        <p class="dim">${q.note}</p>
        <button class="btn-gold" style="margin-top:8px;" onclick="nextQuizQuestion()">السؤال التالي →</button>
    `;
}

/* ---------- Dictionary, Gharib Al-Quran & Recitation Mistakes Page ---------- */
function normalizeDictTerm(s) {
    return String(s || '')
        .replace(/[\u0640\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
        .replace(/[أإآٱ]/g, 'ا')
        .replace(/ى/g, 'ي')
        .replace(/ة/g, 'ه')
        .trim();
}

function renderDictionary() {
    const qRaw = (document.getElementById('dictSearchInput')?.value || '').trim();
    const q = normalizeDictTerm(qRaw);
    const list = ANWAR_DATA.quranGlossary.filter(item =>
        !q
        || normalizeDictTerm(item.word).includes(q)
        || normalizeDictTerm(item.meaning).includes(q)
        || normalizeDictTerm(item.surah).includes(q)
    );

    const badge = document.getElementById('dictCountBadge');
    if (badge) badge.textContent = `${list.length} / ${ANWAR_DATA.quranGlossary.length} كلمة`;

    document.getElementById('dictList').innerHTML = list.map(item => `
        <div style="background:rgba(128,128,128,0.06); border:1px solid var(--border-color); border-radius:14px; padding:14px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                <strong class="gold-text quran-text" style="font-size:1.25rem;">${item.word}</strong>
                <span class="dim" style="font-size:0.75rem;">${item.surah}</span>
            </div>
            <p style="margin:0; line-height:1.7; font-size:0.92rem;">${item.meaning}</p>
        </div>
    `).join('') || `<p class="dim">لا توجد نتائج محلية. اضغط «بحث بالآيات» للبحث في التفسير الميسر.</p>`;

    const surahSel = document.getElementById('dictSurahSelect');
    if (surahSel && !surahSel.options.length) {
        surahSel.innerHTML = ANWAR_DATA.surahs.map(s =>
            `<option value="${s.id}">${s.id}. سورة ${s.name}</option>`
        ).join('');
    }

    const mistakesBox = document.getElementById('recitationMistakesList');
    if (mistakesBox && !mistakesBox.dataset.rendered && ANWAR_DATA.recitationMistakes) {
        mistakesBox.innerHTML = ANWAR_DATA.recitationMistakes.map(m => `
            <div style="background:rgba(239,68,68,0.06); border:1px solid var(--border-color); border-radius:14px; padding:14px;">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:6px;">
                    <strong class="gold-text quran-text" style="font-size:1.2rem;">${escapeHtml(m.word)}</strong>
                    <span class="chip-btn">${escapeHtml(m.surah)} • ${escapeHtml(m.type)}</span>
                </div>
                <p style="margin:0 0 6px; font-size:0.88rem; color:#f87171;"><b>الخطأ الشائع:</b> ${escapeHtml(m.mistake)}</p>
                <p style="margin:0; font-size:0.88rem; color:#4ade80;"><b>الصواب:</b> ${escapeHtml(m.correct)}</p>
            </div>
        `).join('');
        mistakesBox.dataset.rendered = '1';
    }

    document.getElementById('tajweedRulesList').innerHTML = ANWAR_DATA.tajweedRules.map(r => `
        <div style="background:rgba(128,128,128,0.06); border-right:4px solid ${r.color}; border-radius:12px; padding:12px 14px;">
            <div style="font-weight:800; color:${r.color}; margin-bottom:4px;">${r.name}</div>
            <p class="dim" style="margin:0; line-height:1.6;">${r.desc}</p>
        </div>
    `).join('');
}

async function loadGharibSurah(surahId) {
    const sId = parseInt(surahId || '1', 10);
    const box = document.getElementById('dictGharibSurahList');
    if (!box) return;
    const surah = ANWAR_DATA.surahs.find(s => s.id === sId);
    box.innerHTML = `<p class="dim">جاري تحميل غريب ومفردات سورة ${surah ? surah.name : sId}...</p>`;
    try {
        if (!State.gharibCache[sId]) {
            const res = await fetch(`https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/asseraj-fi-bayan-gharib-alquran/${sId}.json`);
            if (!res.ok) throw new Error('fetch');
            State.gharibCache[sId] = await res.json();
        }
        const items = Array.isArray(State.gharibCache[sId]) ? State.gharibCache[sId] : [];
        box.innerHTML = items.map(item => `
            <div style="background:rgba(212,162,76,0.05); border:1px solid var(--border-color); border-radius:14px; padding:13px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                    <strong class="gold-text">سورة ${surah ? escapeHtml(surah.name) : sId} — آية ${item.ayah}</strong>
                    <button class="chip-btn" onclick="openSurah(${sId}, ${item.ayah})">فتح الآية ←</button>
                </div>
                <p style="margin:0; line-height:1.8; font-size:0.9rem; white-space:pre-line;">${escapeHtml(item.text)}</p>
            </div>
        `).join('') || `<p class="dim">لا توجد بيانات متاحة لهذه السورة.</p>`;
    } catch {
        box.innerHTML = `<p class="dim">تعذر جلب بيانات السورة حالياً. تأكد من الاتصال بالإنترنت.</p>`;
    }
}

async function searchWordByWordAPI() {
    const q = document.getElementById('dictSearchInput').value.trim();
    const box = document.getElementById('dictApiResults');
    if (!q) return;
    box.innerHTML = `<p class="dim">جاري البحث في معاني الآيات (التفسير الميسر)...</p>`;
    try {
        // Offline local search across 6,236 Muyassar entries first
        if (typeof OfflineQuran !== 'undefined') {
            const [mData, qData] = await Promise.all([OfflineQuran.getMuyassarData(), OfflineQuran.getQuranData()]);
            if (mData && qData) {
                const nQ = normalizeDictTerm(q);
                const hits = [];
                for (let sIdx = 0; sIdx < mData.length && hits.length < 15; sIdx++) {
                    const s = qData[sIdx];
                    const tArr = mData[sIdx] || [];
                    for (let aIdx = 0; aIdx < tArr.length && hits.length < 15; aIdx++) {
                        if (normalizeDictTerm(tArr[aIdx]).includes(nQ)) {
                            hits.push({
                                surahNum: s.n,
                                surahName: s.name,
                                ayahNum: aIdx + 1,
                                text: tArr[aIdx]
                            });
                        }
                    }
                }
                if (hits.length) {
                    box.innerHTML = hits.map(m => `
                        <div class="azkar-card" onclick="openSurah(${m.surahNum}, ${m.ayahNum})">
                            <div>
                                <div class="gold-text" style="font-weight:700; font-size:0.85rem;">${escapeHtml(m.surahName)} • آية ${m.ayahNum}</div>
                                <p style="margin:4px 0 0; font-size:0.88rem; line-height:1.7;">${escapeHtml(m.text)}</p>
                            </div>
                        </div>
                    `).join('');
                    return;
                }
            }
        }
        const res = await fetch(`https://api.alquran.cloud/v1/search/${encodeURIComponent(q)}/all/ar.muyassar`);
        const json = await res.json();
        if (json.code === 200 && json.data && json.data.matches && json.data.matches.length) {
            box.innerHTML = json.data.matches.slice(0, 8).map(m => `
                <div class="azkar-card" onclick="openSurah(${m.surah.number}, ${m.numberInSurah})">
                    <div>
                        <div class="gold-text" style="font-weight:700; font-size:0.85rem;">${escapeHtml(m.surah.name)} • آية ${m.numberInSurah}</div>
                        <p style="margin:4px 0 0; font-size:0.88rem; line-height:1.7;">${escapeHtml(m.text)}</p>
                    </div>
                </div>
            `).join('');
        } else {
            box.innerHTML = `<p class="dim">لم يتم العثور على الكلمة في التفسير الميسر.</p>`;
        }
    } catch {
        box.innerHTML = `<p style="color:var(--error);">تعذر البحث حالياً.</p>`;
    }
}

/* ---------- Radio & Full Surah MP3 Page (246+ Reciters via mp3quran.net) ---------- */
let radiosLoaded = false;
let allRadiosList = [];
let activeRadioCat = 'all';
let mp3RecitersLoaded = false;

async function ensureMp3RecitersLoaded() {
    if (mp3RecitersLoaded && State.mp3Reciters.length) return State.mp3Reciters;
    const fallbackList = ANWAR_DATA.reciters.map(r => ({
        id: r.id,
        name: r.name,
        moshaf: [{
            id: 1,
            name: r.sub,
            server: r.mp3Server,
            surah_list: Array.from({ length: 114 }, (_, i) => i + 1).join(',')
        }]
    }));

    try {
        const res = await fetch('https://mp3quran.net/api/v3/reciters?language=ar');
        const json = await res.json();
        if (json && Array.isArray(json.reciters) && json.reciters.length) {
            State.mp3Reciters = json.reciters.filter(r => r.moshaf && r.moshaf.length);
            mp3RecitersLoaded = true;
            return State.mp3Reciters;
        }
    } catch {
        // Fallback offline
    }
    State.mp3Reciters = fallbackList;
    return State.mp3Reciters;
}

async function initRadioPage() {
    await ensureMp3RecitersLoaded();
    const badge = document.getElementById('mp3RecitersCountBadge');
    if (badge) badge.textContent = mp3RecitersLoaded ? `${State.mp3Reciters.length} قارئ` : `${State.mp3Reciters.length} قراء (محلي)`;
    filterMp3Reciters();
    if (!radiosLoaded) loadRadios();
}

function filterMp3Reciters() {
    const q = (document.getElementById('mp3ReciterSearch')?.value || '').trim();
    const recSel = document.getElementById('mp3ReciterSelect');
    if (!recSel) return;

    const filtered = State.mp3Reciters.filter(r => !q || r.name.includes(q));
    recSel.innerHTML = filtered.map(r =>
        `<option value="${r.id}">${escapeHtml(r.name)}</option>`
    ).join('') || `<option value="">لا يوجد قارئ مطابق</option>`;

    onMp3ReciterChange();
}

function onMp3ReciterChange() {
    const recId = document.getElementById('mp3ReciterSelect')?.value;
    const rec = State.mp3Reciters.find(r => String(r.id) === String(recId));
    const moshafSel = document.getElementById('mp3MoshafSelect');
    if (!moshafSel) return;

    if (rec && rec.moshaf && rec.moshaf.length) {
        moshafSel.innerHTML = rec.moshaf.map((m, idx) =>
            `<option value="${idx}">${escapeHtml(m.name)}</option>`
        ).join('');
    } else {
        moshafSel.innerHTML = '';
    }
    renderMp3Surahs();
}

function setRadioCatFilter(cat) {
    activeRadioCat = cat || 'all';
    document.querySelectorAll('#radioCategoryFilter button[data-rcat]').forEach(b => {
        b.classList.toggle('btn-gold', b.getAttribute('data-rcat') === activeRadioCat);
    });
    renderFilteredRadios();
}

function renderFilteredRadios() {
    const box = document.getElementById('radioList');
    const badge = document.getElementById('radioCountBadge');
    if (!box) return;
    const q = (document.getElementById('radioSearchInput')?.value || '').trim();
    const tafsirKw = ['تفسير', 'أذكار', 'اذكار', 'رقية', 'رُقية', 'آيات السكينة', 'قصص', 'سيرة', 'فتاوى', 'تدبر'];

    const filtered = allRadiosList.filter(r => {
        const name = String(r.name || '');
        if (q && !name.includes(q)) return false;
        if (activeRadioCat === 'tafsir') return tafsirKw.some(k => name.includes(k));
        if (activeRadioCat === 'reciters') return !tafsirKw.some(k => name.includes(k));
        return true;
    });

    if (badge) badge.textContent = `${filtered.length} من ${allRadiosList.length} إذاعة`;
    box.innerHTML = filtered.map(r => `
        <button class="azkar-card" onclick="playRadio('${escapeHtml(r.url)}', '${escapeHtml(r.name)}')">
            <span style="font-weight:700; font-size:0.86rem;">📻 ${escapeHtml(r.name)}</span>
            <span class="gold-text">▶</span>
        </button>
    `).join('') || `<p class="dim" style="grid-column:1/-1; text-align:center;">لا توجد إذاعات مطابقة لبحثك.</p>`;
}

async function loadRadios() {
    const fallbackRadios = [
        { name: 'إذاعة مشاري العفاسي', url: 'https://backup.qurango.net/radio/mishary_alafasi' },
        { name: 'إذاعة عبد الباسط عبد الصمد', url: 'https://backup.qurango.net/radio/abdulbasit_abdulsamad_mojawwad' },
        { name: 'إذاعة ماهر المعيقلي', url: 'https://backup.qurango.net/radio/maher' },
        { name: 'إذاعة المنشاوي', url: 'https://backup.qurango.net/radio/mohammed_siddiq_alminshawi' }
    ];

    try {
        const res = await fetch('https://mp3quran.net/api/v3/radios?language=ar');
        const json = await res.json();
        allRadiosList = (json.radios && json.radios.length) ? json.radios : fallbackRadios;
        radiosLoaded = true;
    } catch {
        allRadiosList = fallbackRadios;
    }
    renderFilteredRadios();
}

function playRadio(url, name) {
    const nowEl = document.getElementById('radioNowPlaying');
    const badge = document.getElementById('radioStatusBadge');
    if (nowEl) {
        nowEl.style.display = 'block';
        nowEl.textContent = `جاري تشغيل: ${name}`;
    }
    if (badge) badge.textContent = 'بث مباشر';
    playGlobalAudio(url, name, 'إذاعة القرآن المباشرة');
}

function renderMp3Surahs() {
    const recId = document.getElementById('mp3ReciterSelect')?.value;
    const mIdx = parseInt(document.getElementById('mp3MoshafSelect')?.value || '0', 10);
    const rec = State.mp3Reciters.find(r => String(r.id) === String(recId));
    const moshaf = rec && rec.moshaf ? (rec.moshaf[mIdx] || rec.moshaf[0]) : null;
    const box = document.getElementById('mp3SurahsList');
    if (!moshaf || !box) {
        if (box) box.innerHTML = `<p class="dim">اختر قارئاً لعرض السور المتاحة.</p>`;
        return;
    }

    const availableSet = new Set(String(moshaf.surah_list || '').split(',').map(Number).filter(Boolean));
    const q = (document.getElementById('mp3SurahFilter')?.value || '').trim();
    const list = ANWAR_DATA.surahs.filter(s =>
        (!availableSet.size || availableSet.has(s.id)) &&
        (!q || s.name.includes(q) || String(s.id) === q)
    );

    const server = moshaf.server.endsWith('/') ? moshaf.server : `${moshaf.server}/`;
    box.innerHTML = list.map(s => {
        const padded = String(s.id).padStart(3, '0');
        const mp3Url = `${server}${padded}.mp3`;
        return `
            <div style="display:flex; justify-content:space-between; align-items:center; padding:10px 14px; background:rgba(128,128,128,0.06); border:1px solid var(--border-color); border-radius:12px; gap:8px;">
                <div><b>${s.id}. سورة ${s.name}</b> <span class="dim">(${s.ayahs} آية)</span></div>
                <div style="display:flex; gap:6px;">
                    <button type="button" class="btn-gold" style="padding:6px 12px; font-size:0.78rem;" onclick="playMp3Surah('${safeMediaUrl(mp3Url)}', 'سورة ${escapeHtml(s.name).replace(/'/g, '&#39;')} - ${escapeHtml(rec.name).replace(/'/g, '&#39;')}')">▶ استماع</button>
                    <a class="btn-ghost" style="padding:6px 12px; font-size:0.78rem;" href="${safeMediaUrl(mp3Url)}" target="_blank" rel="noopener">⬇ تحميل</a>
                </div>
            </div>
        `;
    }).join('') || `<p class="dim">لا توجد سور مطابقة.</p>`;
}

function playMp3Surah(url, label) {
    playGlobalAudio(url, label, 'تلاوة MP3 كاملة');
}

/* ---------- 99 Names of Allah ---------- */
function renderNamesOfAllah() {
    const q = (document.getElementById('namesSearchInput')?.value || '').trim();
    const list = ANWAR_DATA.namesOfAllah.filter(n => !q || n.name.includes(q) || n.meaning.includes(q));
    document.getElementById('namesGrid').innerHTML = list.map((n, i) => `
        <div class="name-card">
            <div class="dim" style="font-size:0.72rem; margin-bottom:4px;">${i + 1}</div>
            <div class="gold-text quran-text" style="font-size:1.55rem; font-weight:800; margin-bottom:6px;">${n.name}</div>
            <p class="dim" style="margin:0; font-size:0.8rem; line-height:1.55;">${n.meaning}</p>
        </div>
    `).join('');
}

/* ---------- Hadiths Encyclopedia, Six Books & Search ---------- */
const HADITH_CDN = 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1';

function normalizeArabicText(str) {
    return String(str || '')
        .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
        .replace(/[أإآ]/g, 'ا')
        .replace(/ى/g, 'ي')
        .replace(/ة/g, 'ه');
}

function openHadithTab(tabId) {
    const valid = ['selected', 'sahih', 'search', 'books', 'six'];
    State.hadithTab = valid.includes(tabId) ? tabId : 'selected';
    if (State.activePage === 'hadiths') {
        renderHadithsAndVirtues();
    } else {
        window.location.hash = State.hadithTab === 'selected' ? '#hadiths' : `#hadiths-${State.hadithTab}`;
    }
}

function renderHadithCardHtml(text, metaLabel, badge) {
    return `
        <div style="background:rgba(212,162,76,0.05); border:1px solid var(--border-color); border-radius:14px; padding:14px;">
            ${badge ? `<span class="chip-btn" style="margin-bottom:8px; display:inline-block;">${escapeHtml(badge)}</span>` : ''}
            <p style="line-height:1.95; font-size:1.02rem; margin:6px 0;">${escapeHtml(text)}</p>
            ${metaLabel ? `<div class="dim" style="font-size:0.78rem; color:var(--gold); margin-top:6px;">${escapeHtml(metaLabel)}</div>` : ''}
        </div>
    `;
}

function renderHadithsAndVirtues() {
    const tab = State.hadithTab || 'selected';
    document.querySelectorAll('#hadithMainTabs [data-htab]').forEach(btn => {
        btn.classList.toggle('btn-gold', btn.getAttribute('data-htab') === tab);
    });

    const panelMap = {
        selected: 'hadithPanelSelected',
        sahih: 'hadithPanelSahih',
        search: 'hadithPanelSearch',
        books: 'hadithPanelBooks',
        six: 'hadithPanelSix'
    };
    Object.entries(panelMap).forEach(([k, id]) => {
        const el = document.getElementById(id);
        if (el) el.style.display = (k === tab) ? 'block' : 'none';
    });

    const virtuesEl = document.getElementById('virtuesList');
    if (virtuesEl && !virtuesEl.dataset.rendered) {
        virtuesEl.innerHTML = ANWAR_DATA.surahVirtues.map(v => `
            <div style="background:rgba(128,128,128,0.06); border:1px solid var(--border-color); border-radius:14px; padding:14px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                    <strong class="gold-text">${v.name}</strong>
                    <button class="chip-btn" onclick="openSurah(${v.surahId})">قراءة السورة ←</button>
                </div>
                <p style="margin:0; line-height:1.75; font-size:0.9rem;">${v.virtue}</p>
            </div>
        `).join('');
        virtuesEl.dataset.rendered = '1';
    }

    const libEl = document.getElementById('hadithLibraryList');
    if (libEl && !libEl.dataset.rendered) {
        libEl.innerHTML = ANWAR_DATA.hadithLibrary.map(h => `
            <div style="background:rgba(212,162,76,0.05); border:1px solid var(--border-color); border-radius:14px; padding:14px;">
                <span class="chip-btn" style="margin-bottom:8px; display:inline-block;">${h.cat}</span>
                <p style="line-height:1.85; font-size:1rem; margin:6px 0;">${h.text}</p>
                <div class="dim" style="font-size:0.78rem; color:var(--gold);">${h.source}</div>
                <p class="dim" style="margin:6px 0 0; font-size:0.85rem;">الفائدة: ${h.lesson}</p>
            </div>
        `).join('');
        libEl.dataset.rendered = '1';
    }

    if (tab === 'sahih') {
        const sahihBox = document.getElementById('sahihHadithsList');
        if (sahihBox && !sahihBox.dataset.loaded) loadSahihSample('ara-bukhari', 1);
    }
    if (tab === 'books') renderHadithBooksGrid();
    if (tab === 'six') renderSixBooksUI();
}

async function loadSahihSample(edition, secNum) {
    const box = document.getElementById('sahihHadithsList');
    if (!box) return;
    box.innerHTML = `<p class="dim">جاري جلب الأحاديث الصحيحة...</p>`;
    try {
        const res = await fetch(`${HADITH_CDN}/editions/${edition}/sections/${secNum}.json`);
        const data = await res.json();
        const items = (data.hadiths || []).slice(0, 25);
        const bookLabel = edition === 'ara-muslim' ? 'صحيح مسلم' : 'صحيح البخاري';
        box.dataset.loaded = '1';
        box.innerHTML = items.map(h =>
            renderHadithCardHtml(h.text, `${bookLabel} — حديث رقم ${h.hadithnumber}`, `رقم ${h.hadithnumber}`)
        ).join('') || `<p class="dim">لا توجد أحاديث متاحة في هذا القسم.</p>`;
    } catch {
        box.innerHTML = ANWAR_DATA.hadithLibrary.map(h =>
            renderHadithCardHtml(h.text, `${h.source} — ${h.lesson}`, h.cat)
        ).join('');
    }
}

async function runHadithSearch() {
    const qRaw = document.getElementById('hadithSearchInput')?.value.trim() || '';
    const edition = document.getElementById('hadithSearchBook')?.value || 'ara-bukhari';
    const status = document.getElementById('hadithSearchStatus');
    const results = document.getElementById('hadithSearchResults');
    if (!qRaw || qRaw.length < 2) {
        if (status) status.textContent = 'اكتب كلمة أو جملة من الحديث للبحث (حرفين على الأقل).';
        return;
    }

    const normQ = normalizeArabicText(qRaw);
    const localHits = ANWAR_DATA.hadithLibrary.filter(h => normalizeArabicText(h.text + ' ' + h.lesson).includes(normQ));
    if (results) {
        results.innerHTML = localHits.map(h => renderHadithCardHtml(h.text, h.source, `المختارات • ${h.cat}`)).join('');
    }

    const bookMeta = ANWAR_DATA.hadithBooks.find(b => b.edition === edition) || ANWAR_DATA.hadithBooks[0];
    if (status) status.textContent = `جاري البحث في ${bookMeta.name}...`;

    try {
        if (!State.hadithFullCache[edition]) {
            const res = await fetch(`${HADITH_CDN}/editions/${edition}.min.json`);
            const data = await res.json();
            State.hadithFullCache[edition] = data.hadiths || [];
        }
        const matches = State.hadithFullCache[edition]
            .filter(h => h.text && normalizeArabicText(h.text).includes(normQ))
            .slice(0, 30);

        if (status) status.textContent = `تم العثور على ${matches.length}${matches.length === 30 ? '+' : ''} نتيجة في ${bookMeta.name}:`;
        if (results) {
            const cdnHtml = matches.map(h =>
                renderHadithCardHtml(h.text, `${bookMeta.name} — حديث رقم ${h.hadithnumber}`, `رقم ${h.hadithnumber}`)
            ).join('');
            results.innerHTML = cdnHtml || (localHits.length ? results.innerHTML : `<p class="dim">لم يتم العثور على نتائج مطابقة في ${bookMeta.name}. جرّب كلمة أخرى.</p>`);
        }
    } catch {
        if (status) status.textContent = `تعذر الاتصال بقاعدة ${bookMeta.name} حالياً (${localHits.length} نتيجة محلية).`;
    }
}

function renderHadithBooksGrid() {
    const grid = document.getElementById('hadithBooksGrid');
    if (!grid) return;
    grid.innerHTML = ANWAR_DATA.hadithBooks.map(b => `
        <div style="background:rgba(128,128,128,0.06); border:1px solid var(--border-color); border-radius:16px; padding:16px;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:6px;">
                <strong class="gold-text" style="font-size:1.08rem;">📚 ${b.name}</strong>
                <span class="chip-btn">${b.author}</span>
            </div>
            <p class="dim" style="margin:0 0 12px; font-size:0.88rem;">${b.desc}</p>
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
                <button class="btn-gold" style="padding:7px 14px; font-size:0.85rem;" onclick="openSixBookPdf('${b.id}')">📕 قراءة الكتاب PDF</button>
                <button class="btn-ghost" style="padding:7px 14px; font-size:0.85rem;" onclick="selectSixBook('${b.id}', true, 'chapters')">📑 تصفح الأبواب والأحاديث</button>
                ${b.pdfUrl ? `<a href="${b.pdfUrl}" download="${b.downloadName || (b.name + '.pdf')}" target="_blank" rel="noopener" class="btn-ghost" style="padding:7px 14px; font-size:0.85rem;">⬇ تحميل PDF</a>` : ''}
            </div>
        </div>
    `).join('');
}

function openSixBookPdf(bookId) {
    selectSixBook(bookId, true, 'pdf');
}

async function renderSixBooksUI() {
    const book = ANWAR_DATA.hadithBooks.find(b => b.id === State.sixBookId) || ANWAR_DATA.hadithBooks[0];
    State.sixBookId = book.id;

    const selBox = document.getElementById('sixBooksSelector');
    if (selBox) {
        selBox.innerHTML = ANWAR_DATA.hadithBooks.map(b => `
            <button class="btn-ghost ${State.sixBookId === b.id ? 'btn-gold' : ''}" onclick="selectSixBook('${b.id}', false, 'pdf')" style="padding:7px 14px; font-size:0.85rem;">
                ${b.name}
            </button>
        `).join('');
    }

    const titleEl = document.getElementById('sixBookActiveTitle');
    const authorEl = document.getElementById('sixBookActiveAuthor');
    const dlEl = document.getElementById('sixBookPdfDownloadBtn');
    if (titleEl) titleEl.textContent = `📕 ${book.name}`;
    if (authorEl) authorEl.textContent = book.author;
    if (dlEl && book.pdfUrl) {
        dlEl.href = book.pdfUrl;
        dlEl.setAttribute('download', book.downloadName || `${book.id}.pdf`);
    }

    await applySixBookView(book);
}

async function applySixBookView(book) {
    const mode = State.sixBookView === 'chapters' ? 'chapters' : 'pdf';
    const pdfBtn = document.getElementById('sixBookModePdfBtn');
    const chapBtn = document.getElementById('sixBookModeChaptersBtn');
    const pdfBox = document.getElementById('sixBookPdfBox');
    const chapBox = document.getElementById('sixBookChaptersBox');
    const frame = document.getElementById('sixBookPdfFrame');

    if (pdfBtn) pdfBtn.classList.toggle('btn-gold', mode === 'pdf');
    if (chapBtn) chapBtn.classList.toggle('btn-gold', mode === 'chapters');
    if (pdfBox) pdfBox.style.display = mode === 'pdf' ? 'block' : 'none';
    if (chapBox) chapBox.style.display = mode === 'chapters' ? 'block' : 'none';

    if (mode === 'pdf') {
        if (frame && book.embedUrl && State.sixBookPdfLoadedId !== book.id) {
            frame.src = book.embedUrl;
            State.sixBookPdfLoadedId = book.id;
        }
    } else if (State.sixBookChaptersLoadedId !== book.id) {
        await populateSixBookSections(book.id);
        State.sixBookChaptersLoadedId = book.id;
    }
}

function setSixBookView(mode) {
    State.sixBookView = mode === 'chapters' ? 'chapters' : 'pdf';
    const book = ANWAR_DATA.hadithBooks.find(b => b.id === State.sixBookId) || ANWAR_DATA.hadithBooks[0];
    applySixBookView(book);
}

function toggleSixBookPdfExpand() {
    const frame = document.getElementById('sixBookPdfFrame');
    const btn = document.getElementById('sixBookExpandBtn');
    if (!frame) return;
    State.sixBookExpanded = !State.sixBookExpanded;
    frame.style.height = State.sixBookExpanded ? '86vh' : '72vh';
    if (btn) btn.textContent = State.sixBookExpanded ? '🗗 تصغير شاشة القراءة' : '⛶ توسيع شاشة القراءة';
}

function selectSixBook(bookId, switchToSixTab, viewMode) {
    State.sixBookId = bookId;
    if (viewMode) State.sixBookView = viewMode;
    if (switchToSixTab) {
        openHadithTab('six');
    } else {
        renderSixBooksUI();
    }
}

async function populateSixBookSections(bookId) {
    const chapSel = document.getElementById('sixBookChapterSelect');
    const status = document.getElementById('sixBookStatus');
    const list = document.getElementById('sixBookHadithsList');
    if (!chapSel) return;

    if (status) status.textContent = 'جاري تحميل فهرس الأبواب...';
    try {
        if (!State.hadithInfoCache) {
            const res = await fetch(`${HADITH_CDN}/info.json`);
            State.hadithInfoCache = await res.json();
        }
        const sections = State.hadithInfoCache?.[bookId]?.metadata?.sections || {};
        const entries = Object.entries(sections).filter(([k, v]) => k !== '0' && v);
        chapSel.innerHTML = entries.map(([secNum, title]) =>
            `<option value="${secNum}">باب ${secNum}: ${title}</option>`
        ).join('') || `<option value="1">الباب 1</option>`;
        await loadSixBookSection(chapSel.value || '1');
    } catch {
        if (status) status.textContent = 'تعذر جلب فهرس الكتاب. تحقق من الاتصال بالإنترنت.';
        if (list) list.innerHTML = '';
    }
}

async function loadSixBookSection(secNum) {
    const book = ANWAR_DATA.hadithBooks.find(b => b.id === State.sixBookId) || ANWAR_DATA.hadithBooks[0];
    const status = document.getElementById('sixBookStatus');
    const list = document.getElementById('sixBookHadithsList');
    if (!list) return;

    if (status) status.textContent = `جاري تحميل أحاديث ${book.name} — باب ${secNum}...`;
    list.innerHTML = '';
    try {
        const res = await fetch(`${HADITH_CDN}/editions/${book.edition}/sections/${secNum}.json`);
        const data = await res.json();
        const items = (data.hadiths || []).slice(0, 40);
        if (status) status.textContent = `${book.name} — باب ${secNum} (عرض ${items.length} من ${(data.hadiths || []).length} حديث)`;
        list.innerHTML = items.map(h =>
            renderHadithCardHtml(h.text, `${book.name} • حديث رقم ${h.hadithnumber}`, `رقم ${h.hadithnumber}`)
        ).join('') || `<p class="dim">لا توجد أحاديث في هذا الباب.</p>`;
    } catch {
        if (status) status.textContent = 'تعذر تحميل أحاديث هذا الباب.';
    }
}

async function jumpToHadithNumber() {
    const num = parseInt(document.getElementById('sixBookHadithNum')?.value || '0', 10);
    if (!num) return;
    const book = ANWAR_DATA.hadithBooks.find(b => b.id === State.sixBookId) || ANWAR_DATA.hadithBooks[0];
    const status = document.getElementById('sixBookStatus');
    const list = document.getElementById('sixBookHadithsList');
    if (!list) return;

    if (status) status.textContent = `جاري جلب الحديث رقم ${num} من ${book.name}...`;
    try {
        const res = await fetch(`${HADITH_CDN}/editions/${book.edition}/${num}.json`);
        const data = await res.json();
        const h = (data.hadiths && data.hadiths[0]) ? data.hadiths[0] : data;
        if (h && h.text) {
            if (status) status.textContent = `${book.name} — حديث رقم ${h.hadithnumber || num}`;
            list.innerHTML = renderHadithCardHtml(h.text, `${book.name} • حديث رقم ${h.hadithnumber || num}`, `رقم ${h.hadithnumber || num}`);
        } else {
            if (status) status.textContent = `لم يتم العثور على الحديث رقم ${num} في ${book.name}.`;
        }
    } catch {
        if (status) status.textContent = `لم يتم العثور على الحديث رقم ${num} في ${book.name}.`;
    }
}

/* ---------- Categorized Duas Library ---------- */
function setDuasCat(id) {
    State.currentDuasCat = id;
    renderDuas();
}

function renderDuas() {
    const tabs = document.getElementById('duasTabs');
    if (tabs) {
        tabs.innerHTML = ANWAR_DATA.duasCategories.map(c => `
            <button class="btn-ghost ${State.currentDuasCat === c.id ? 'btn-gold' : ''}" onclick="setDuasCat('${c.id}')" style="white-space:nowrap;">
                ${c.icon} ${c.name}
            </button>
        `).join('');
    }
    const q = (document.getElementById('duasSearchInput')?.value || '').trim();
    const items = q
        ? Object.values(ANWAR_DATA.duasLibrary).flat().filter(d => d.text.includes(q) || d.source.includes(q) || d.note.includes(q))
        : (ANWAR_DATA.duasLibrary[State.currentDuasCat] || []);

    const listEl = document.getElementById('duasList');
    if (!listEl) return;
    listEl.innerHTML = items.map(d => `
        <div style="background:rgba(212,162,76,0.05); border:1px solid var(--border-color); border-radius:16px; padding:15px;">
            <p class="quran-text" style="font-size:1.3rem; line-height:2; margin:0 0 8px;">${escapeHtml(d.text)}</p>
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                <div>
                    <div style="font-size:0.8rem; color:var(--gold); font-weight:700;">${escapeHtml(d.source)}</div>
                    <div class="dim" style="font-size:0.78rem;">${escapeHtml(d.note)}</div>
                </div>
                <button class="chip-btn" onclick="copyText('${escapeHtml(d.text)}')">📋 نسخ الدعاء</button>
            </div>
        </div>
    `).join('') || `<p class="dim" style="text-align:center;">لا توجد أدعية مطابقة لبحثك.</p>`;
}

/* ---------- Seerah Timeline ---------- */
let activeSeerahStage = 'all';

function setSeerahStage(stage) {
    activeSeerahStage = stage || 'all';
    document.querySelectorAll('#seerahStageFilter button[data-sstage]').forEach(b => {
        b.classList.toggle('btn-gold', b.getAttribute('data-sstage') === activeSeerahStage);
    });
    renderSeerah();
}

function renderSeerah() {
    const q = (document.getElementById('seerahSearchInput')?.value || '').trim();
    const list = ANWAR_DATA.seerahEvents.filter(e => {
        if (activeSeerahStage !== 'all' && e.stage !== activeSeerahStage) return false;
        return !q || e.title.includes(q) || e.summary.includes(q) || e.era.includes(q) || e.lesson.includes(q);
    });
    const badge = document.getElementById('seerahCountBadge');
    if (badge) badge.textContent = `${list.length} / ${ANWAR_DATA.seerahEvents.length} محطة`;
    const box = document.getElementById('seerahTimeline');
    if (!box) return;
    box.innerHTML = list.map(e => `
        <div class="seerah-card">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:8px;">
                <span class="chip-btn">${escapeHtml(e.era)}</span>
                ${e.source ? `<span class="dim" style="font-size:0.74rem;">📚 ${escapeHtml(e.source)}</span>` : ''}
            </div>
            <h3 class="gold-text" style="margin-bottom:8px; font-size:1.1rem;">${escapeHtml(e.title)}</h3>
            <p style="margin:0 0 10px; line-height:1.8; font-size:0.94rem;">${escapeHtml(e.summary)}</p>
            <div style="border-right:3px solid var(--gold); padding-right:12px; font-size:0.86rem;">
                <strong class="gold-text">العبرة المستفادة:</strong> <span class="dim">${escapeHtml(e.lesson)}</span>
            </div>
        </div>
    `).join('') || `<p class="dim" style="text-align:center;">لا توجد أحداث مطابقة لبحثك.</p>`;
}


/* ---------- Persistent Global Mini-Player ---------- */
function formatAudioTime(sec) {
    if (!isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
}

function initGlobalAudioEvents() {
    const a = State.globalAudio;
    a.addEventListener('timeupdate', () => {
        const curEl = document.getElementById('miniPlayerCur');
        const durEl = document.getElementById('miniPlayerDur');
        const rng = document.getElementById('miniPlayerRange');
        if (curEl) curEl.textContent = formatAudioTime(a.currentTime);
        if (durEl) durEl.textContent = isFinite(a.duration) ? formatAudioTime(a.duration) : 'بث حي';
        if (rng && isFinite(a.duration) && a.duration > 0) {
            rng.value = Math.round((a.currentTime / a.duration) * 100);
        }
    });
    a.addEventListener('ended', () => {
        State.globalPlayer.playing = false;
        renderGlobalMiniPlayerUI();
    });
    a.addEventListener('error', () => {
        State.globalPlayer.playing = false;
        renderGlobalMiniPlayerUI();
    });
}

function renderGlobalMiniPlayerUI() {
    const bar = document.getElementById('globalMiniPlayer');
    if (!bar) return;
    if (!State.globalPlayer.active) {
        bar.style.display = 'none';
        return;
    }
    bar.style.display = 'flex';
    const tEl = document.getElementById('miniPlayerTitle');
    const sEl = document.getElementById('miniPlayerSub');
    const btn = document.getElementById('miniPlayerToggleBtn');
    if (tEl) tEl.textContent = State.globalPlayer.title || 'تشغيل الصوت';
    if (sEl) sEl.textContent = State.globalPlayer.subtitle || 'أنوار الفرقان';
    if (btn) btn.textContent = State.globalPlayer.playing ? '⏸' : '▶';
}

function playGlobalAudio(url, title, subtitle) {
    if (!url) return;
    State.globalAudio.src = url;
    State.globalPlayer = { active: true, title: title || 'تلاوة', subtitle: subtitle || '', playing: true };
    renderGlobalMiniPlayerUI();
    State.globalAudio.play().catch(() => {
        State.globalPlayer.playing = false;
        renderGlobalMiniPlayerUI();
    });
}

function toggleGlobalAudio() {
    if (!State.globalAudio.src) return;
    if (State.globalPlayer.playing) {
        State.globalAudio.pause();
        State.globalPlayer.playing = false;
    } else {
        State.globalAudio.play().catch(() => {});
        State.globalPlayer.playing = true;
    }
    renderGlobalMiniPlayerUI();
}

function skipGlobalAudio(sec) {
    if (!State.globalAudio.src) return;
    const dur = isFinite(State.globalAudio.duration) ? State.globalAudio.duration : Infinity;
    State.globalAudio.currentTime = Math.max(0, Math.min(dur, State.globalAudio.currentTime + sec));
}

function seekGlobalAudio(pct) {
    if (!isFinite(State.globalAudio.duration) || !State.globalAudio.duration) return;
    State.globalAudio.currentTime = (Number(pct) / 100) * State.globalAudio.duration;
}

function stopGlobalAudio() {
    State.globalAudio.pause();
    State.globalAudio.src = '';
    State.globalPlayer.active = false;
    State.globalPlayer.playing = false;
    renderGlobalMiniPlayerUI();
}

/* ---------- Live TV, Tadabbur, Visual Recitations & Audio Tafsir ---------- */
function openMediaTab(tabId) {
    const valid = ['live', 'tadabor', 'videos', 'audio-tafsir'];
    State.mediaTab = valid.includes(tabId) ? tabId : 'live';
    if (State.activePage === 'media') {
        renderMediaPage();
    } else {
        const hashMap = { live: '#live', tadabor: '#tadabor', videos: '#videos', 'audio-tafsir': '#tafsir-audio' };
        window.location.hash = hashMap[State.mediaTab] || '#media';
    }
}

function renderMediaPage() {
    const tab = State.mediaTab || 'live';
    document.querySelectorAll('#mediaMainTabs [data-mtab]').forEach(btn => {
        btn.classList.toggle('btn-gold', btn.getAttribute('data-mtab') === tab);
    });
    const map = {
        live: 'mediaPanelLive',
        tadabor: 'mediaPanelTadabor',
        videos: 'mediaPanelVideos',
        'audio-tafsir': 'mediaPanelAudioTafsir'
    };
    Object.entries(map).forEach(([k, id]) => {
        const el = document.getElementById(id);
        if (el) el.style.display = (k === tab) ? 'block' : 'none';
    });

    if (tab === 'live') loadLiveTvChannels();
    if (tab === 'tadabor') loadTadaborData();
    if (tab === 'videos') loadVideosData();
    if (tab === 'audio-tafsir') loadAudioTafsirData();
}

async function loadLiveTvChannels() {
    const box = document.getElementById('liveTvButtons');
    const st = document.getElementById('liveTvStatus');
    if (!box) return;
    const fallback = [
        { id: 3, name: 'قناة القرآن الكريم', url: 'https://win.holol.com/live/quran/playlist.m3u8' },
        { id: 4, name: 'قناة السنة النبوية', url: 'https://win.holol.com/live/sunnah/playlist.m3u8' }
    ];
    if (!State.mediaCache.live) {
        try {
            const res = await fetch('https://mp3quran.net/api/v3/live-tv?language=ar');
            const json = await res.json();
            State.mediaCache.live = (json.livetv && json.livetv.length) ? json.livetv : fallback;
        } catch {
            State.mediaCache.live = fallback;
        }
    }
    box.innerHTML = State.mediaCache.live.map(ch =>
        `<button type="button" class="btn-gold" onclick="playLiveTvChannel('${safeMediaUrl(ch.url)}', '${escapeHtml(ch.name).replace(/'/g, '&#39;')}')">📺 ${escapeHtml(ch.name)}</button>`
    ).join('');
    if (st && !State.hlsInstance && document.getElementById('liveTvVideo')?.style.display === 'none') {
        st.textContent = 'اختر إحدى القناتين المباركتين أعلاه لبدء البث الحي.';
    }
}

function playLiveTvChannel(url, name) {
    const video = document.getElementById('liveTvVideo');
    const st = document.getElementById('liveTvStatus');
    if (!video) return;
    video.style.display = 'block';
    if (st) st.textContent = `📡 جاري تشغيل البث المباشر: ${name}`;
    if (State.hlsInstance) {
        State.hlsInstance.destroy();
        State.hlsInstance = null;
    }
    if (window.Hls && window.Hls.isSupported()) {
        const hls = new window.Hls();
        hls.loadSource(url);
        hls.attachMedia(video);
        hls.on(window.Hls.Events.MANIFEST_PARSED, () => video.play().catch(() => {}));
        State.hlsInstance = hls;
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = url;
        video.play().catch(() => {});
    } else {
        video.src = url;
        if (st) st.innerHTML = `المتصفح لا يدعم بث HLS مباشرة، يمكنك <a href="${url}" target="_blank" rel="noopener" class="gold-text">فتح البث هنا</a>.`;
    }
}

async function loadTadaborData() {
    const box = document.getElementById('tadaborList');
    const sel = document.getElementById('tadaborSurahFilter');
    if (!box) return;
    if (!State.mediaCache.tadabor) {
        box.innerHTML = `<p class="dim">جاري تحميل الوقفات التدبرية...</p>`;
        try {
            const res = await fetch('https://mp3quran.net/api/v3/tadabor?language=ar');
            const json = await res.json();
            State.mediaCache.tadabor = json.tadabor || {};
        } catch {
            box.innerHTML = `<p class="dim">تعذر تحميل الوقفات التدبرية حالياً.</p>`;
            return;
        }
    }
    if (sel && sel.options.length <= 1) {
        const surahIds = Object.keys(State.mediaCache.tadabor).sort((a, b) => Number(a) - Number(b));
        sel.innerHTML = `<option value="all">جميع السور المتاحة (${surahIds.length})</option>` + surahIds.map(id => {
            const s = ANWAR_DATA.surahs.find(x => x.id === Number(id));
            return `<option value="${id}">${id}. سورة ${s ? s.name : id}</option>`;
        }).join('');
    }
    renderTadaborList();
}

function renderTadaborList() {
    const box = document.getElementById('tadaborList');
    const filter = document.getElementById('tadaborSurahFilter')?.value || 'all';
    const raw = State.mediaCache.tadabor || {};
    if (!box) return;
    const entries = [];
    Object.entries(raw).forEach(([sId, list]) => {
        if (filter !== 'all' && String(sId) !== String(filter)) return;
        if (Array.isArray(list)) list.forEach(item => entries.push({ ...item, sId }));
    });
    box.innerHTML = entries.slice(0, 36).map(item => `
        <div style="background:rgba(128,128,128,0.06); border:1px solid var(--border-color); border-radius:16px; padding:14px;">
            <span class="chip-btn" style="margin-bottom:6px; display:inline-block;">سورة ${escapeHtml(item.sora_name || item.sId)}</span>
            <h4 class="gold-text" style="margin:0 0 6px; font-size:0.98rem;">${escapeHtml(item.title || 'وقفة تدبرية')}</h4>
            ${item.reciter_name ? `<p class="dim" style="margin:0 0 8px; font-size:0.8rem;">🎙️ ${escapeHtml(item.reciter_name)}</p>` : ''}
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
                ${safeMediaUrl(item.video_url) ? `<button type="button" class="btn-gold" style="padding:6px 12px; font-size:0.8rem;" onclick="playTadaborVideo('${safeMediaUrl(item.video_url)}')">▶ مشاهدة الفيديو</button>` : ''}
                ${safeMediaUrl(item.audio_url) ? `<button type="button" class="btn-ghost" style="padding:6px 12px; font-size:0.8rem;" onclick="playGlobalAudio('${safeMediaUrl(item.audio_url)}', '${escapeHtml(item.title || 'وقفة تدبرية').replace(/'/g, '&#39;')}', 'سورة ${escapeHtml(item.sora_name || '').replace(/'/g, '&#39;')}')">🎧 استماع</button>` : ''}
            </div>
        </div>
    `).join('') || `<p class="dim">لا توجد وقفات تدبرية لهذه التصفية.</p>`;
}

function safeMediaUrl(raw) {
    const s = String(raw || '').trim();
    if (!/^https?:\/\//i.test(s)) return '';
    return escapeHtml(s).replace(/'/g, '&#39;');
}

function playTadaborVideo(url) {
    const v = document.getElementById('tadaborVideoPlayer');
    if (!v) return;
    v.style.display = 'block';
    v.src = url;
    v.play().catch(() => {});
    v.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

async function loadVideosData() {
    const box = document.getElementById('videosList');
    if (!box) return;
    if (!State.mediaCache.videos) {
        box.innerHTML = `<p class="dim">جاري تحميل التلاوات المرئية...</p>`;
        try {
            const res = await fetch('https://mp3quran.net/api/v3/videos?language=ar');
            const json = await res.json();
            State.mediaCache.videos = json.videos || [];
        } catch {
            box.innerHTML = `<p class="dim">تعذر تحميل التلاوات المرئية حالياً.</p>`;
            return;
        }
    }
    renderVideosList();
}

function renderVideosList() {
    const box = document.getElementById('videosList');
    const q = (document.getElementById('videosSearchInput')?.value || '').trim();
    const groups = State.mediaCache.videos || [];
    if (!box) return;
    const cards = [];
    groups.forEach(g => {
        if (q && !g.reciter_name.includes(q)) return;
        (g.videos || []).forEach(v => {
            cards.push({ reciter: g.reciter_name, ...v });
        });
    });
    box.innerHTML = cards.slice(0, 36).map(v => `
        <div style="background:rgba(128,128,128,0.06); border:1px solid var(--border-color); border-radius:16px; padding:12px;">
            ${safeMediaUrl(v.video_thumb_url) ? `<img src="${safeMediaUrl(v.video_thumb_url)}" alt="${escapeHtml(v.reciter)}" style="width:100%; height:150px; object-fit:cover; border-radius:12px; margin-bottom:8px;">` : ''}
            <div class="gold-text" style="font-weight:800; margin-bottom:8px;">🎙️ ${escapeHtml(v.reciter)}</div>
            ${safeMediaUrl(v.video_url) ? `<button type="button" class="btn-gold" style="padding:7px 14px; font-size:0.82rem; width:100%;" onclick="playRecitationVideo('${safeMediaUrl(v.video_url)}')">▶ تشغيل التلاوة المرئية</button>` : ''}
        </div>
    `).join('') || `<p class="dim">لا توجد تلاوات مرئية مطابقة.</p>`;
}

function playRecitationVideo(url) {
    const v = document.getElementById('recitationVideoPlayer');
    if (!v) return;
    v.style.display = 'block';
    v.src = url;
    v.play().catch(() => {});
    v.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

async function loadAudioTafsirData() {
    const box = document.getElementById('audioTafsirList');
    if (!box) return;
    if (!State.mediaCache.tafsir) {
        box.innerHTML = `<p class="dim">جاري تحميل التفسير الصوتي...</p>`;
        try {
            let res = await fetch('https://mp3quran.net/api/v3/tafsir?language=ar');
            if (!res.ok) {
                await new Promise(r => setTimeout(r, 700));
                res = await fetch('https://mp3quran.net/api/v3/tafsir?language=ar');
            }
            if (!res.ok) throw new Error('HTTP ' + res.status);
            const json = await res.json();
            State.mediaCache.tafsir = json.tafasir?.soar || [];
        } catch {
            box.innerHTML = `<p class="dim">تعذر تحميل التفسير الصوتي مؤقتاً. أعد المحاولة بعد لحظات.</p>`;
            return;
        }
    }
    renderAudioTafsirList();
}

function renderAudioTafsirList() {
    const box = document.getElementById('audioTafsirList');
    const q = (document.getElementById('audioTafsirSearch')?.value || '').trim();
    const list = (State.mediaCache.tafsir || []).filter(item => !q || String(item.name || '').includes(q));
    if (!box) return;
    box.innerHTML = list.slice(0, 60).map(item => `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; padding:10px 14px; background:rgba(128,128,128,0.06); border:1px solid var(--border-color); border-radius:12px;">
            <div>
                <b class="gold-text">${escapeHtml(item.name)}</b>
                <div class="dim" style="font-size:0.75rem;">الخلاصة من تفسير الطبري</div>
            </div>
            <div style="display:flex; gap:6px;">
                <button class="btn-gold" style="padding:6px 12px; font-size:0.8rem;" onclick="playGlobalAudio('${item.url}', '${escapeHtml(item.name)}', 'التفسير الصوتي - خلاصة الطبري')">🎧 استماع</button>
                <a class="btn-ghost" style="padding:6px 12px; font-size:0.8rem;" href="${item.url}" target="_blank" rel="noopener">⬇ تحميل</a>
            </div>
        </div>
    `).join('') || `<p class="dim">لا توجد نتائج مطابقة.</p>`;
}


/* Anwar Al-Furqan — Quran Reader, Tajweed, Search, Ayah Cards & Reciters */

/* ---------- Quran Reader Engine (Surah / Juz / Page + Tajweed + Audio + Multi-Tafsir) ---------- */
let _hifzPauseTimer = null;
let _lastAyahDurationSec = 4;

function getEveryAyahUrl(folder, surahNum, ayahNum) {
    const s = String(surahNum || 1).padStart(3, '0');
    const a = String(ayahNum || 1).padStart(3, '0');
    return `https://everyayah.com/data/${folder}/${s}${a}.mp3`;
}

function getReciterMeta(reciterId) {
    return (ANWAR_DATA.reciters || []).find(r => r.id === reciterId) || null;
}

function getTranslationMeta(transId) {
    return (ANWAR_DATA.translations || []).find(t => t.id === transId) || { id: 'none', dir: 'rtl', lang: 'ar' };
}

function getAudioTransMeta(id) {
    return (ANWAR_DATA.audioTranslations || []).find(t => t.id === id) || null;
}

function clearHifzPauseTimer() {
    if (_hifzPauseTimer) {
        clearTimeout(_hifzPauseTimer);
        _hifzPauseTimer = null;
    }
    if (State.hifzRepeat) {
        State.hifzRepeat.pausedForRepeat = false;
        State.hifzRepeat.waitingTrans = false;
    }
}

function updateHifzProgressBadge(customText) {
    const el = document.getElementById('hifzProgressBadgeLive');
    if (!el) return;
    if (customText) {
        el.textContent = customText;
        return;
    }
    const hr = State.hifzRepeat;
    if (!hr || !hr.enabled) {
        el.textContent = '';
        return;
    }
    const aTot = hr.ayahTimes === 0 ? '∞' : hr.ayahTimes;
    const rTot = hr.rangeTimes === 0 ? '∞' : hr.rangeTimes;
    el.textContent = `آية ${State.currentAyah} (${hr.ayahDone}/${aTot}) • مقطع (${hr.rangeDone + 1}/${rTot})`;
}

function setupAudioEvents() {
    State.audio.addEventListener('ended', () => {
        if (!State.isPlaying) return;
        if (State.audioMode === 'riwayah') {
            State.isPlaying = false;
            updatePlayBtnUI();
            return;
        }
        const hr = State.hifzRepeat;
        if (!hr.waitingTrans && isFinite(State.audio.duration) && State.audio.duration > 0.5) {
            _lastAyahDurationSec = Math.min(25, Math.max(2, State.audio.duration));
        }

        // Play linked audio translation right after Arabic ayah (KSU Ayat signature feature)
        const atMeta = getAudioTransMeta(State.audioTrans);
        const curAyahObj = State.loadedAyahs[State.currentAyah - 1];
        if (!hr.waitingTrans && atMeta && atMeta.folder && curAyahObj) {
            hr.waitingTrans = true;
            updateHifzProgressBadge('🎧 الترجمة الصوتية...');
            State.audio.src = getEveryAyahUrl(atMeta.folder, curAyahObj.surahNumber, curAyahObj.numberInSurah);
            State.audio.playbackRate = State.playbackRate || 1;
            State.audio.play().catch(() => {
                hr.waitingTrans = false;
                advanceAfterAyahEnded();
            });
            return;
        }

        hr.waitingTrans = false;
        advanceAfterAyahEnded();
    });

    State.audio.addEventListener('timeupdate', () => {
        if (!State.isPlaying || State.audioMode !== 'riwayah' || !State.activeTimings.length) return;
        const ms = State.audio.currentTime * 1000;
        const hit = State.activeTimings.find(t => ms >= Number(t.start_time) && ms <= Number(t.end_time));
        if (hit && Number(hit.ayah) && Number(hit.ayah) !== State.currentAyah) {
            highlightAyah(Number(hit.ayah), true);
        }
    });

    State.audio.addEventListener('error', () => {
        if (State.hifzRepeat && State.hifzRepeat.waitingTrans) {
            State.hifzRepeat.waitingTrans = false;
            advanceAfterAyahEnded();
            return;
        }
        State.isPlaying = false;
        updatePlayBtnUI();
    });
}

function advanceAfterAyahEnded() {
    if (!State.isPlaying) return;
    const hr = State.hifzRepeat;

    const scheduleNext = (targetIdx) => {
        const rawPause = hr.enabled ? hr.pauseSec : '0';
        const delayMs = rawPause === 'auto'
            ? Math.round(_lastAyahDurationSec * 1000)
            : Math.max(0, Number(rawPause || 0) * 1000);
        if (delayMs > 0) {
            hr.pausedForRepeat = true;
            updateHifzProgressBadge(`⏸ وقت الترديد (${Math.round(delayMs / 1000)}ث)...`);
            _hifzPauseTimer = setTimeout(() => {
                _hifzPauseTimer = null;
                hr.pausedForRepeat = false;
                if (State.isPlaying) playAyahAudio(targetIdx, true);
            }, delayMs);
        } else {
            playAyahAudio(targetIdx, true);
        }
    };

    if (hr && hr.enabled) {
        const from = Math.max(1, Math.min(State.loadedAyahs.length, hr.from));
        const to = Math.max(from, Math.min(State.loadedAyahs.length, hr.to));
        hr.ayahDone += 1;
        if (hr.ayahTimes === 0 || hr.ayahDone < hr.ayahTimes) {
            updateHifzProgressBadge();
            scheduleNext(State.currentAyah);
            return;
        }
        hr.ayahDone = 0;
        if (State.currentAyah < to) {
            updateHifzProgressBadge();
            scheduleNext(State.currentAyah + 1);
            return;
        }
        hr.rangeDone += 1;
        if (hr.rangeTimes === 0 || hr.rangeDone < hr.rangeTimes) {
            updateHifzProgressBadge();
            scheduleNext(from);
            return;
        }
        hr.enabled = false;
        hr.rangeDone = 0;
        updateHifzProgressBadge('✅ اكتملت جلسة التحفيظ');
        State.isPlaying = false;
        updatePlayBtnUI();
        if (typeof showToast === 'function') showToast('✅ اكتملت جلسة التكرار والحفظ بفضل الله', 'success');
        return;
    }

    if (State.repeatAyah) {
        playAyahAudio(State.currentAyah, true);
        return;
    }
    if (State.currentAyah < State.loadedAyahs.length) {
        playAyahAudio(State.currentAyah + 1, true);
    } else {
        State.isPlaying = false;
        updatePlayBtnUI();
    }
}

function skipReaderAudio(sec) {
    if (!State.audio.src) return;
    const dur = isFinite(State.audio.duration) ? State.audio.duration : Infinity;
    State.audio.currentTime = Math.max(0, Math.min(dur, State.audio.currentTime + sec));
}

function updatePlayBtnUI() {
    const btn = document.getElementById('playBtn');
    if (btn) btn.textContent = State.isPlaying ? '⏸' : '▶';
    const recEl = document.getElementById('audioReciterLabel');
    const ayEl = document.getElementById('audioAyahLabel');

    if (State.audioMode === 'riwayah') {
        const ctx = getSelectedSheikhAndMoshaf();
        if (recEl) recEl.textContent = ctx.reciter ? ctx.reciter.name : 'الشيخ';
        if (ayEl) ayEl.textContent = ctx.moshaf ? ctx.moshaf.name : 'تلاوة كاملة';
        return;
    }

    const rec = ANWAR_DATA.reciters.find(r => r.id === State.reciter);
    if (recEl && rec) recEl.textContent = rec.name;
    if (ayEl) ayEl.textContent = `آية ${State.currentAyah}`;
}

const VALID_TAJWEED_CODES = new Set(['a', 'b', 'c', 'd', 'f', 'g', 'h', 'i', 'l', 'm', 'n', 'o', 'p', 'q', 's', 'u', 'w']);

function parseTajweed(rawText, stripOnly = false) {
    let i = 0;
    const tagHeaderRegex = /^\[([a-z]+)(?::\d+)?\[/;

    function parseSegment() {
        let out = '';
        while (i < rawText.length) {
            const ch = rawText[i];
            if (ch === ']') {
                i++;
                return out;
            }
            if (ch === '[') {
                const match = tagHeaderRegex.exec(rawText.slice(i));
                if (match) {
                    const code = match[1];
                    i += match[0].length;
                    const inner = parseSegment();
                    if (stripOnly) {
                        out += inner;
                    } else {
                        const cls = VALID_TAJWEED_CODES.has(code) ? `tj-${code}` : 'tj-n';
                        out += `<span class="${cls}">${inner}</span>`;
                    }
                    continue;
                }
                // Handle rare malformed single brackets like [ٮٰ] without dropping letters
                const closeIdx = rawText.indexOf(']', i + 1);
                if (closeIdx !== -1) {
                    const innerLiteral = rawText.slice(i + 1, closeIdx);
                    out += stripOnly ? innerLiteral : `<span class="tj-n">${escapeHtml(innerLiteral)}</span>`;
                    i = closeIdx + 1;
                    continue;
                }
            }
            out += stripOnly ? ch : escapeHtml(ch);
            i++;
        }
        return out;
    }

    return parseSegment();
}

function stripLeadingBismillah(text, surahNum, ayahNum) {
    if (!text || surahNum === 1 || surahNum === 9 || ayahNum !== 1) return text;
    const cleaned = text.replace(/^\uFEFF/, '').trimStart();
    const parts = cleaned.split(/\s+/);
    if (parts.length <= 4) return text;
    const norm = (w) => w
        .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
        .replace(/[\u0671\u0622\u0623\u0625]/g, 'ا')
        .replace(/\u06CC/g, 'ي');
    const first4 = parts.slice(0, 4).map(norm).join(' ');
    if (first4 === 'بسم الله الرحمن الرحيم') {
        return parts.slice(4).join(' ');
    }
    return text;
}

function populateReaderSelectors() {
    const recSel = document.getElementById('reciterSelect');
    if (recSel) {
        recSel.innerHTML = ANWAR_DATA.reciters.map(r =>
            `<option value="${r.id}" ${r.id === State.reciter ? 'selected' : ''}>${r.name}</option>`
        ).join('');
    }
    const tafSel = document.getElementById('tafsirSelect');
    if (tafSel) {
        tafSel.innerHTML = ANWAR_DATA.tafsirs.map(t =>
            `<option value="${t.id}" ${t.id === State.tafsir ? 'selected' : ''}>${t.name}</option>`
        ).join('');
    }
    const edSel = document.getElementById('editionSelect');
    if (edSel) {
        edSel.innerHTML = ANWAR_DATA.quranEditions.map(e =>
            `<option value="${e.id}" ${e.id === State.edition ? 'selected' : ''}>${e.name}</option>`
        ).join('');
    }
    const trSel = document.getElementById('translationSelect');
    if (trSel && Array.isArray(ANWAR_DATA.translations)) {
        trSel.innerHTML = ANWAR_DATA.translations.map(tr =>
            `<option value="${tr.id}" ${tr.id === State.translation ? 'selected' : ''}>${tr.name}</option>`
        ).join('');
    }
    const atSel = document.getElementById('audioTransSelect');
    if (atSel && Array.isArray(ANWAR_DATA.audioTranslations)) {
        atSel.innerHTML = ANWAR_DATA.audioTranslations.map(at =>
            `<option value="${at.id}" ${at.id === State.audioTrans ? 'selected' : ''}>${at.name}</option>`
        ).join('');
    }
    const inlineChk = document.getElementById('showInlineTransChk');
    if (inlineChk) inlineChk.checked = Boolean(State.showInlineTrans);
    const speedSel = document.getElementById('audioSpeedSelect');
    if (speedSel) speedSel.value = String(State.playbackRate || 1);

    // Tajweed legend
    const legItems = document.getElementById('tajweedLegendItems');
    if (legItems) {
        legItems.innerHTML = ANWAR_DATA.tajweedRules.map(r =>
            `<span class="chip-btn" style="border-color:${r.color}; color:${r.color};">${r.name}</span>`
        ).join('');
    }
}

async function openSurah(surahId, targetAyah = 1) {
    const surah = ANWAR_DATA.surahs.find(s => s.id === surahId);
    if (!surah) return;

    stopAudio();
    State.readerMode = 'surah';
    State.readerParam = surahId;
    State.currentSurah = surah;
    State.currentAyah = targetAyah || 1;
    initReaderSheikhStrip();

    document.getElementById('readerSurahName').textContent = `سورة ${surah.name}`;
    document.getElementById('readerSurahInfo').textContent = `${surah.type} • ${surah.ayahs} آية • ص ${surah.page}`;

    // Save last read
    State.lastRead = { type: 'surah', id: surahId, name: `سورة ${surah.name}`, ayah: State.currentAyah, page: surah.page };
    localStorage.setItem('anwar_lastRead', JSON.stringify(State.lastRead));

    // Update download MP3 link
    const rec = ANWAR_DATA.reciters.find(r => r.id === State.reciter);
    const dlBtn = document.getElementById('downloadSurahBtn');
    if (dlBtn && rec && rec.mp3Server) {
        const padded = String(surahId).padStart(3, '0');
        dlBtn.href = `${rec.mp3Server}${padded}.mp3`;
        dlBtn.style.display = 'inline-flex';
    } else if (dlBtn) {
        dlBtn.style.display = 'none';
    }

    await loadReaderContent(`https://api.alquran.cloud/v1/surah/${surahId}`, targetAyah);
}

async function openJuz(juzId) {
    const juz = ANWAR_DATA.juzList.find(j => j.id === juzId);
    if (!juz) return;
    stopAudio();
    State.readerMode = 'juz';
    State.readerParam = juzId;
    State.currentSurah = null;
    State.currentAyah = 1;

    document.getElementById('readerSurahName').textContent = juz.name;
    document.getElementById('readerSurahInfo').textContent = `يبدأ من ${juz.start} • صفحة ${juz.page}`;
    const dlBtn = document.getElementById('downloadSurahBtn');
    if (dlBtn) dlBtn.style.display = 'none';

    await loadReaderContent(`https://api.alquran.cloud/v1/juz/${juzId}`, 1);
}

async function openPage(pageNum) {
    const p = Math.max(1, Math.min(604, parseInt(pageNum, 10) || 1));
    stopAudio();
    State.readerMode = 'page';
    State.readerParam = p;
    State.currentSurah = null;
    State.currentAyah = 1;

    document.getElementById('readerSurahName').textContent = `صفحة ${p} من المصحف`;
    document.getElementById('readerSurahInfo').textContent = `المصحف الشريف • صفحة ${p} / 604`;
    const dlBtn = document.getElementById('downloadSurahBtn');
    if (dlBtn) dlBtn.style.display = 'none';

    State.lastRead = { type: 'page', id: p, name: `صفحة ${p}`, ayah: 1, page: p };
    localStorage.setItem('anwar_lastRead', JSON.stringify(State.lastRead));

    await loadReaderContent(`https://api.alquran.cloud/v1/page/${p}`, 1);
}

function openTajweedMode() {
    State.edition = 'quran-tajweed';
    localStorage.setItem('anwar_edition', State.edition);
    const surahId = State.lastRead && State.lastRead.type === 'surah' ? State.lastRead.id : 1;
    openSurah(surahId, 1);
}

async function getLocalJalalaynMap() {
    if (State.jalalaynMap) return State.jalalaynMap;
    try {
        const res = await fetch('assets/data/jalalayn.json');
        const json = await res.json();
        if (json && json.data && Array.isArray(json.data.surahs)) {
            const map = new Map();
            for (const s of json.data.surahs) {
                for (const a of s.ayahs) {
                    map.set(a.number, a.text);
                }
            }
            State.jalalaynMap = map;
            return map;
        }
    } catch {
        // Fallback to remote API if local file unavailable
    }
    return null;
}

const QURAN_COM_TAFSIR_IDS = {
    'ar-tafsir-ibn-kathir': 14,
    'ar-tafsir-al-tabari': 15
};

function stripHtmlTagsPlain(html) {
    return String(html || '')
        .replace(/<\/p>\s*<p[^>]*>/gi, '\n\n')
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+\n/g, '\n')
        .replace(/[ \t]{2,}/g, ' ')
        .trim();
}

async function getCdnTafsirMap(slug, surahNums) {
    const map = new Map();
    const qcomId = QURAN_COM_TAFSIR_IDS[slug];
    await Promise.all(surahNums.map(async (sNum) => {
        const key = `${slug}_${sNum}`;
        if (!State.cdnTafsirCache[key]) {
            const sMap = new Map();
            let loaded = false;
            if (qcomId) {
                try {
                    const qRes = await fetch(`https://api.quran.com/api/v4/tafsirs/${qcomId}/by_chapter/${sNum}?per_page=300`);
                    if (qRes.ok) {
                        const qJson = await qRes.json();
                        if (Array.isArray(qJson.tafsirs) && qJson.tafsirs.length) {
                            qJson.tafsirs.forEach(item => {
                                const parts = String(item.verse_key || '').split(':');
                                const ayNum = Number(parts[1]);
                                if (ayNum && item.text) sMap.set(ayNum, stripHtmlTagsPlain(item.text));
                            });
                            loaded = sMap.size > 0;
                        }
                    }
                } catch {
                    // Fallback to CDN below
                }
            }
            if (!loaded) {
                try {
                    const res = await fetch(`https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/${slug}/${sNum}.json`);
                    if (res.ok) {
                        const list = await res.json();
                        if (Array.isArray(list)) {
                            list.forEach(item => sMap.set(Number(item.ayah), item.text));
                            loaded = sMap.size > 0;
                        }
                    }
                } catch {
                    // Leave uncached on transient network failure
                }
            }
            if (loaded) State.cdnTafsirCache[key] = sMap;
        }
        const cached = State.cdnTafsirCache[key];
        if (cached) {
            cached.forEach((txt, ayNum) => map.set(`${sNum}:${ayNum}`, txt));
        }
    }));
    return map;
}

function openSurahWithTafsir(tafsirId) {
    State.tafsir = tafsirId;
    localStorage.setItem('anwar_tafsir', tafsirId);
    const activeSurah = (State.activePage === 'quran-reader' && State.currentSurah)
        ? State.currentSurah.id
        : ((State.lastRead && State.lastRead.type === 'surah' && State.lastRead.id) ? State.lastRead.id : 1);
    openSurah(activeSurah, 1);
}

async function loadReaderContent(baseEndpoint, targetAyah = 1) {
    populateReaderSelectors();
    updateBookmarkBtnUI();
    updatePlayBtnUI();

    const tajLegend = document.getElementById('tajweedLegend');
    if (tajLegend) tajLegend.style.display = State.edition === 'quran-tajweed' ? 'block' : 'none';

    const container = document.getElementById('quranText');
    container.style.fontSize = `${State.fontSize}rem`;
    container.innerHTML = `
        <div style="padding: 80px 20px; text-align: center;">
            <div class="animate-glow" style="font-size: 3rem; margin-bottom: 16px;">📖</div>
            <div class="gold-text" style="font-size: 1.15rem;">جاري جلب الآيات والتفسير...</div>
        </div>
    `;

    window.location.hash = '#quran-reader';

    try {
        const useLocalJalalayn = State.tafsir === 'ar.jalalayn';
        const useLocalMuyassar = State.tafsir === 'ar.muyassar';
        const useCdnTafsir = State.tafsir.startsWith('cdn:');
        const cdnSlug = useCdnTafsir ? State.tafsir.slice(4) : '';
        const jalMapPromise = useLocalJalalayn ? getLocalJalalaynMap() : Promise.resolve(null);
        const muyassarPromise = (useLocalMuyassar && typeof OfflineQuran !== 'undefined') ? OfflineQuran.getMuyassarData() : Promise.resolve(null);
        const preCdnPromise = (useCdnTafsir && State.readerMode === 'surah')
            ? getCdnTafsirMap(cdnSlug, [State.readerParam])
            : Promise.resolve(null);

        // Read complete Uthmani Quran locally offline first when edition is quran-uthmani
        let offlineSlice = null;
        if (State.edition === 'quran-uthmani' && typeof OfflineQuran !== 'undefined') {
            offlineSlice = await OfflineQuran.getReaderSlice(
                State.readerMode,
                State.readerParam,
                State.readerViewMode === 'spread'
            );
        }

        const safeJsonFetch = (url) => fetch(url).then(r => (r.ok ? r.json() : null)).catch(() => null);
        const companionPagePromise = (!offlineSlice && State.readerMode === 'page' && State.readerViewMode === 'spread' && State.readerParam < 604)
            ? safeJsonFetch(`https://api.alquran.cloud/v1/page/${State.readerParam + 1}/${State.edition}`)
            : Promise.resolve(null);
        const companionTafPromise = (State.readerMode === 'page' && State.readerViewMode === 'spread' && State.readerParam < 604 && !useLocalJalalayn && !useLocalMuyassar && !useCdnTafsir)
            ? safeJsonFetch(`https://api.alquran.cloud/v1/page/${State.readerParam + 1}/${State.tafsir}`)
            : Promise.resolve(null);

        const recMeta = getReciterMeta(State.reciter);
        const useEveryAyah = Boolean(recMeta && recMeta.everyAyah);
        const needTrans = State.translation && State.translation !== 'none';

        const [textDataNet, tafseerDataNet, audioData, jalMap, muyassarData, preCdnMap, compPageData, compTafData, transDataNet, compTransData] = await Promise.all([
            offlineSlice ? Promise.resolve(null) : safeJsonFetch(`${baseEndpoint}/${State.edition}`),
            (useLocalJalalayn || useLocalMuyassar || useCdnTafsir) ? Promise.resolve(null) : safeJsonFetch(`${baseEndpoint}/${State.tafsir}`),
            (navigator.onLine === false || useEveryAyah) ? Promise.resolve(null) : safeJsonFetch(`${baseEndpoint}/${State.reciter}`),
            jalMapPromise,
            muyassarPromise,
            preCdnPromise,
            companionPagePromise,
            companionTafPromise,
            (needTrans && navigator.onLine !== false) ? safeJsonFetch(`${baseEndpoint}/${State.translation}`) : Promise.resolve(null),
            (needTrans && navigator.onLine !== false && State.readerMode === 'page' && State.readerViewMode === 'spread' && State.readerParam < 604)
                ? safeJsonFetch(`https://api.alquran.cloud/v1/page/${State.readerParam + 1}/${State.translation}`)
                : Promise.resolve(null)
        ]);

        let ayahs = offlineSlice;
        if (!ayahs && textDataNet && textDataNet.code === 200 && textDataNet.data && textDataNet.data.ayahs) {
            ayahs = textDataNet.data.ayahs.slice();
            if (compPageData && compPageData.code === 200 && compPageData.data && Array.isArray(compPageData.data.ayahs)) {
                ayahs = ayahs.concat(compPageData.data.ayahs);
            }
        }
        // Offline fallback even if user was viewing Tajweed/other edition when internet dropped
        if (!ayahs && typeof OfflineQuran !== 'undefined') {
            ayahs = await OfflineQuran.getReaderSlice(
                State.readerMode,
                State.readerParam,
                State.readerViewMode === 'spread'
            );
        }

        let tafseerData = tafseerDataNet;
        if (useLocalJalalayn && !jalMap && navigator.onLine !== false) {
            tafseerData = await safeJsonFetch(`${baseEndpoint}/ar.jalalayn`);
        }

        if (ayahs && ayahs.length) {
            let tafsirs = (tafseerData && tafseerData.code === 200 && tafseerData.data) ? tafseerData.data.ayahs.slice() : [];
            const audios = (audioData && audioData.code === 200 && audioData.data) ? audioData.data.ayahs : [];
            let translations = (transDataNet && transDataNet.code === 200 && transDataNet.data) ? transDataNet.data.ayahs.slice() : [];
            if (compTransData && compTransData.code === 200 && compTransData.data && Array.isArray(compTransData.data.ayahs)) {
                translations = translations.concat(compTransData.data.ayahs);
            }

            if (compTafData && compTafData.code === 200 && compTafData.data && Array.isArray(compTafData.data.ayahs)) {
                tafsirs = tafsirs.concat(compTafData.data.ayahs);
            }

            let cdnMap = preCdnMap;
            if (useCdnTafsir && !cdnMap) {
                const surahNums = [...new Set(ayahs.map(a => a.surah ? a.surah.number : State.readerParam))];
                cdnMap = await getCdnTafsirMap(cdnSlug, surahNums);
            }

            State.loadedAyahs = ayahs.map((a, idx) => {
                const sNum = a.surah ? a.surah.number : State.readerParam;
                const cleanText = stripLeadingBismillah(a.text, sNum, a.numberInSurah);
                let tafText = 'التفسير متاح عند الاتصال (أو اختر التفسير الميسر / الجلالين للعمل أوفلاين).';
                if (useLocalMuyassar && muyassarData && muyassarData[sNum - 1]) {
                    tafText = muyassarData[sNum - 1][a.numberInSurah - 1] || tafText;
                } else if (useLocalJalalayn && jalMap) {
                    tafText = jalMap.get(a.number) || tafText;
                } else if (useCdnTafsir && cdnMap) {
                    tafText = cdnMap.get(`${sNum}:${a.numberInSurah}`) || tafText;
                } else if (tafsirs[idx]) {
                    tafText = tafsirs[idx].text;
                } else if (muyassarData && muyassarData[sNum - 1]) {
                    tafText = muyassarData[sNum - 1][a.numberInSurah - 1] || tafText;
                }
                const audioUrl = useEveryAyah
                    ? getEveryAyahUrl(recMeta.everyAyah, sNum, a.numberInSurah)
                    : (audios[idx] && audios[idx].audio ? audios[idx].audio : `https://cdn.islamic.network/quran/audio/128/${State.reciter}/${a.number}.mp3`);
                return {
                    index: idx + 1,
                    numberInSurah: a.numberInSurah,
                    surahNumber: sNum,
                    page: a.page || (State.readerMode === 'page' ? State.readerParam : (State.currentSurah?.page || 1)),
                    globalNumber: a.number,
                    surahName: a.surah ? a.surah.name : (State.currentSurah ? State.currentSurah.name : ''),
                    text: cleanText,
                    tafseer: tafText,
                    translation: translations[idx] ? translations[idx].text : '',
                    audio: audioUrl
                };
            });

            // Sync Hifz range bounds to loaded ayahs
            const fInp = document.getElementById('hifzFromInput');
            const tInp = document.getElementById('hifzToInput');
            if (fInp) fInp.max = String(State.loadedAyahs.length);
            if (tInp) {
                tInp.max = String(State.loadedAyahs.length);
                if (!State.hifzRepeat.enabled) {
                    State.hifzRepeat.to = Math.min(7, State.loadedAyahs.length);
                    tInp.value = String(State.hifzRepeat.to);
                }
            }

            renderReaderLoadedAyahs(targetAyah);
        } else {
            throw new Error('Offline data unavailable');
        }
    } catch {
        container.innerHTML = `<div class="panel" style="color: var(--error); text-align: center;">عذراً، تعذر جلب الآيات. تأكد من الاتصال بالإنترنت ثم أعد المحاولة.</div>`;
    }
}

function detectAyahTheme(text) {
    if (!State.thematicColoring || !ANWAR_DATA.thematicThemes) return null;
    const norm = normalizeArabicText(text);
    for (const theme of ANWAR_DATA.thematicThemes) {
        if (theme.keywords.some(kw => norm.includes(normalizeArabicText(kw)))) {
            return theme;
        }
    }
    return null;
}

function buildAyahSpanHtml(ayah, idx) {
    const renderedText = State.edition === 'quran-tajweed' ? parseTajweed(ayah.text, false) : escapeHtml(ayah.text);
    const theme = detectAyahTheme(ayah.text);
    const themeAttr = theme ? `style="background:${theme.bg}; border-bottom:2px solid ${theme.color};"` : '';
    const themeCls = theme ? 'thematic-active' : '';
    const themeBadge = theme ? `<small title="${escapeHtml(theme.name)}" style="color:${theme.color}; font-size:0.55em; margin-left:2px;">●</small>` : '';
    const showTrans = State.readerViewMode === 'list' && State.showInlineTrans && State.translation !== 'none' && ayah.translation;
    const transMeta = showTrans ? getTranslationMeta(State.translation) : null;
    const transHtml = showTrans
        ? `<span class="ayah-inline-trans" dir="${transMeta.dir}" lang="${transMeta.lang}">${escapeHtml(ayah.translation)}</span>`
        : '';
    return `
        <span class="ayah ${themeCls}" ${themeAttr} id="ayah-node-${ayah.index}" data-id="${ayah.index}" onclick="selectAyahByIndex(${idx})">
            ${themeBadge}${renderedText} <span class="ayah-num" style="color: var(--gold); font-family: serif; font-size: 0.72em; margin: 0 3px;">﴿${ayah.numberInSurah}﴾</span>
        </span>${transHtml}
    `;
}

function updateMainSpreadLayout() {
    const mainEl = document.getElementById('main-content');
    if (mainEl) {
        mainEl.classList.toggle('spread-active', State.activePage === 'quran-reader' && State.readerViewMode === 'spread');
    }
    document.querySelectorAll('#readerViewModeBtns [data-vmode]').forEach(btn => {
        btn.classList.toggle('btn-gold', btn.getAttribute('data-vmode') === State.readerViewMode);
    });
    const thBtn = document.getElementById('thematicColorBtn');
    if (thBtn) thBtn.classList.toggle('btn-gold', State.thematicColoring);
    const thLegend = document.getElementById('thematicLegend');
    const thItems = document.getElementById('thematicLegendItems');
    if (thItems && !thItems.dataset.built && ANWAR_DATA.thematicThemes) {
        thItems.innerHTML = ANWAR_DATA.thematicThemes.map(t =>
            `<span class="chip-btn" style="background:${t.bg}; border-color:${t.color}; color:var(--text-primary);">${escapeHtml(t.name)}</span>`
        ).join('');
        thItems.dataset.built = '1';
    }
    if (thLegend) thLegend.style.display = State.thematicColoring ? 'block' : 'none';
}

function setReaderViewMode(mode) {
    State.readerViewMode = ['list', 'page', 'spread'].includes(mode) ? mode : 'list';
    localStorage.setItem('anwar_readerViewMode', State.readerViewMode);
    updateMainSpreadLayout();
    if (State.readerMode === 'page') {
        openPage(State.readerParam);
    } else if (State.loadedAyahs.length) {
        renderReaderLoadedAyahs(State.currentAyah || 1);
    }
}

function toggleThematicColoring(forceVal) {
    State.thematicColoring = typeof forceVal === 'boolean' ? forceVal : !State.thematicColoring;
    localStorage.setItem('anwar_thematicColoring', String(State.thematicColoring));
    updateMainSpreadLayout();
    if (State.loadedAyahs.length) {
        renderReaderLoadedAyahs(State.currentAyah || 1);
    }
}

function renderReaderLoadedAyahs(targetAyah = 1) {
    const container = document.getElementById('quranText');
    if (!container) return;
    updateMainSpreadLayout();

    let html = '';
    const vMode = State.readerViewMode || 'list';

    if (vMode === 'list') {
        if (State.readerMode === 'surah' && State.readerParam !== 1 && State.readerParam !== 9) {
            html += `<div class="bismillah quran-text" style="font-size: 2.2rem; margin-bottom: 26px; color: var(--gold); text-align: center;">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</div>`;
        }
        html += `<div class="surah-content quran-text" style="text-align: justify; text-align-last: center; direction: rtl; padding: 0 10px;">`;
        let lastSurahInView = '';
        State.loadedAyahs.forEach((ayah, idx) => {
            if (State.readerMode !== 'surah' && ayah.surahName && ayah.surahName !== lastSurahInView) {
                lastSurahInView = ayah.surahName;
                html += `<div class="gold-text" style="font-size:1.35rem; margin:20px 0 8px; font-weight:800;">✦ ${escapeHtml(ayah.surahName)} ✦</div>`;
                if (ayah.numberInSurah === 1 && ayah.surahNumber !== 1 && ayah.surahNumber !== 9) {
                    html += `<div class="bismillah quran-text" style="font-size: 1.8rem; margin-bottom: 14px; color: var(--gold); text-align: center;">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</div>`;
                }
            }
            html += buildAyahSpanHtml(ayah, idx);
        });
        html += `</div>`;
    } else {
        // Group ayahs by Mushaf Page (for both 'page' single frame & 'spread' 2 facing pages!)
        const pageMap = new Map();
        State.loadedAyahs.forEach((ayah, idx) => {
            const pKey = ayah.page || 1;
            if (!pageMap.has(pKey)) pageMap.set(pKey, []);
            pageMap.get(pKey).push({ ayah, idx });
        });

        const wrapClass = vMode === 'spread' ? 'mushaf-spread-grid' : '';
        html += `<div class="${wrapClass}" style="${vMode === 'page' ? 'display:grid; gap:18px;' : ''}">`;
        pageMap.forEach((entries, pageNum) => {
            const firstSurah = entries[0]?.ayah?.surahName || (State.currentSurah ? `سورة ${State.currentSurah.name}` : '');
            let inner = '';
            let lastSurah = '';
            entries.forEach(({ ayah, idx }) => {
                if (ayah.surahName && ayah.surahName !== lastSurah) {
                    lastSurah = ayah.surahName;
                    if (ayah.numberInSurah === 1) {
                        inner += `<div class="gold-text" style="font-size:1.25rem; margin:10px 0 6px; font-weight:800;">✦ ${escapeHtml(ayah.surahName)} ✦</div>`;
                        if (ayah.surahNumber !== 1 && ayah.surahNumber !== 9) {
                            inner += `<div class="bismillah quran-text" style="font-size: 1.65rem; margin-bottom: 10px; color: var(--gold); text-align: center;">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</div>`;
                        }
                    }
                }
                inner += buildAyahSpanHtml(ayah, idx);
            });
            html += `
                <div class="mushaf-page-frame">
                    <div>
                        <div class="mushaf-page-meta">
                            <span>📖 ${escapeHtml(firstSurah)}</span>
                            <span>صفحة ${pageNum}</span>
                        </div>
                        <div class="surah-content quran-text" style="text-align: justify; text-align-last: center; direction: rtl; font-size:0.9em;">
                            ${inner}
                        </div>
                    </div>
                    <div class="mushaf-page-foot">— ${pageNum} —</div>
                </div>
            `;
        });
        html += `</div>`;
    }

    if (State.readerMode === 'page') {
        const p = State.readerParam;
        const step = vMode === 'spread' ? 2 : 1;
        html += `
            <div style="display:flex; justify-content:space-between; margin-top:25px; gap:10px;">
                <button class="btn-ghost" onclick="openPage(${Math.max(1, p - step)})" ${p <= 1 ? 'disabled' : ''}>← ${step === 2 ? 'الصفحتان السابقتان' : 'الصفحة السابقة'}</button>
                <button class="btn-gold" onclick="openPage(${Math.min(604, p + step)})" ${p >= 604 ? 'disabled' : ''}>${step === 2 ? 'الصفحتان التاليتان' : 'الصفحة التالية'} →</button>
            </div>
        `;
    }

    html += `
        <div id="ayahDetail" class="panel" style="margin-top: 30px; border-top: 2px solid var(--gold); display: none; text-align: right;">
            <div style="display:flex; justify-content: space-between; align-items: center; margin-bottom: 12px; gap:8px; flex-wrap:wrap;">
                <h3 class="gold-text" style="font-size:1.05rem;">تفسير الآية <span id="detailNum"></span></h3>
                <div style="display:flex; gap:6px; flex-wrap:wrap;">
                    <button class="btn-ghost" style="padding:5px 10px; font-size:0.8rem;" onclick="compareCurrentAyahTafsirs()">⚖️ مقارنة التفاسير</button>
                    <button class="btn-ghost" style="padding:5px 10px; font-size:0.8rem;" onclick="playCurrentSelectedAyah()">🔊 استماع</button>
                    <button class="btn-ghost" style="padding:5px 10px; font-size:0.8rem;" onclick="openCurrentAyahCard()">🖼️ بطاقة صورة</button>
                    <button class="btn-ghost" style="padding:5px 10px; font-size:0.8rem;" onclick="copyCurrentAyah()">📋 نسخ</button>
                    <button class="btn-ghost" style="padding:5px 10px;" onclick="closeAyahDetail()">✕</button>
                </div>
            </div>
            <p id="detailText" class="quran-text" style="font-size: 1.35rem; margin-bottom: 12px; color: var(--gold);"></p>
            <div class="ayah-detail-tabs" id="ayahDetailTabs">
                <button type="button" class="chip-btn btn-gold" data-dtab="tafsir" onclick="switchAyahDetailTab('tafsir')">📖 التفسير</button>
                <button type="button" class="chip-btn" data-dtab="trans" onclick="switchAyahDetailTab('trans')">🌍 الترجمة</button>
                <button type="button" class="chip-btn" data-dtab="irab" onclick="switchAyahDetailTab('irab')">⚖️ الإعراب</button>
            </div>
            <div id="detailTabTafsir" style="background: rgba(128,128,128,0.08); padding: 16px; border-radius: 14px;">
                <p id="detailTafseer" style="line-height: 1.85; font-size: 1rem; margin:0;"></p>
            </div>
            <div id="detailTabTrans" style="display:none; background: rgba(212,162,76,0.08); padding: 16px; border-radius: 14px;">
                <p id="detailTranslation" style="line-height: 1.85; font-size: 1rem; margin:0;"></p>
            </div>
            <div id="detailTabIrab" style="display:none; background: rgba(128,128,128,0.08); padding: 16px; border-radius: 14px;">
                <p id="detailIrab" style="line-height: 1.85; font-size: 0.96rem; margin:0;"></p>
            </div>
            <div id="ayahCompareBox" style="display:none; margin-top:14px;"></div>
        </div>
    `;

    container.innerHTML = html;

    if (State.readerMode === 'page' && typeof recordMushafPageVisit === 'function') {
        recordMushafPageVisit(State.readerParam);
        if (vMode === 'spread' && State.readerParam < 604) recordMushafPageVisit(State.readerParam + 1);
    }

    if (targetAyah > 1) {
        const foundIdx = State.loadedAyahs.findIndex(a => a.numberInSurah === targetAyah || a.index === targetAyah);
        if (foundIdx >= 0) highlightAyah(foundIdx + 1);
    }
}

async function compareCurrentAyahTafsirs() {
    const ayah = State.loadedAyahs[State.currentAyah - 1];
    const box = document.getElementById('ayahCompareBox');
    if (!ayah || !box) return;

    if (box.style.display === 'block' && box.dataset.ayahKey === `${ayah.surahNumber}:${ayah.numberInSurah}`) {
        box.style.display = 'none';
        return;
    }

    box.style.display = 'block';
    box.dataset.ayahKey = `${ayah.surahNumber}:${ayah.numberInSurah}`;
    box.innerHTML = `<p class="dim">جاري جلب التفاسير للمقارنة (ابن كثير، السعدي، الميسر، الإعراب)...</p>`;

    const sources = [
        { slug: 'ar-tafsir-ibn-kathir', label: '📙 تفسير ابن كثير' },
        { slug: 'ar-tafseer-al-saddi', label: '🌿 تفسير السعدي' },
        { slug: 'ar-tafsir-muyassar', label: '📖 التفسير الميسر' },
        { slug: 'al-i-rab-al-muyassar', label: '⚖️ إعراب القرآن الميسر' }
    ];

    const maps = await Promise.all(sources.map(s => getCdnTafsirMap(s.slug, [ayah.surahNumber])));
    const key = `${ayah.surahNumber}:${ayah.numberInSurah}`;
    box.innerHTML = `
        <h4 class="gold-text" style="margin:0 0 8px; font-size:0.95rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <span>⚖️ مقارنة التفاسير للآية ${ayah.numberInSurah} (${escapeHtml(ayah.surahName)})</span>
            <button type="button" class="chip-btn" style="font-size:0.76rem; padding:4px 10px;" onclick="window.TafsirCompare && TafsirCompare.openForAyah(${ayah.surahNumber}, ${ayah.numberInSurah})">🔎 مقارنة موسّعة (10 تفاسير + تحليل الاتفاق والفروق)</button>
        </h4>
        <div class="tafsir-compare-grid">
            ${sources.map((s, i) => `
                <div class="tafsir-compare-card">
                    <strong class="gold-text" style="display:block; margin-bottom:6px; font-size:0.88rem;">${s.label}</strong>
                    <p style="margin:0; font-size:0.88rem; line-height:1.75;">${escapeHtml(maps[i]?.get(key) || 'غير متوفر لهذه الآية.')}</p>
                </div>
            `).join('')}
        </div>
    `;
}

function selectAyahByIndex(idx) {
    const ayah = State.loadedAyahs[idx];
    if (!ayah) return;
    State.currentAyah = ayah.index;
    highlightAyah(ayah.index, false);

    const detail = document.getElementById('ayahDetail');
    const compareBox = document.getElementById('ayahCompareBox');
    if (compareBox) compareBox.style.display = 'none';
    document.getElementById('detailNum').textContent = `${ayah.numberInSurah}${ayah.surahName ? ' - ' + ayah.surahName : ''}`;
    document.getElementById('detailText').textContent = State.edition === 'quran-tajweed' ? parseTajweed(ayah.text, true) : ayah.text;
    document.getElementById('detailTafseer').textContent = ayah.tafseer;
    const transEl = document.getElementById('detailTranslation');
    if (transEl) {
        const tm = getTranslationMeta(State.translation);
        transEl.dir = tm.dir;
        transEl.lang = tm.lang;
        transEl.textContent = ayah.translation || 'اختر لغة من قائمة «ترجمة المعاني» داخل إعدادات القراءة (⚙️) لعرض الترجمة هنا.';
    }
    const irabEl = document.getElementById('detailIrab');
    if (irabEl) {
        irabEl.dataset.key = '';
        irabEl.textContent = 'اضغط «الإعراب» لجلب إعراب الآية.';
    }
    switchAyahDetailTab('tafsir');
    detail.style.display = 'block';
    updatePlayBtnUI();
    if (ayah.page && typeof recordMushafPageVisit === 'function') {
        recordMushafPageVisit(ayah.page);
    }
    detail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function playCurrentSelectedAyah() {
    playAyahAudio(State.currentAyah);
}

function copyCurrentAyah() {
    const text = document.getElementById('detailText').textContent;
    const taf = document.getElementById('detailTafseer').textContent;
    if (navigator.clipboard) {
        navigator.clipboard.writeText(`${text}\n\nالتفسير: ${taf}`).catch(() => {});
    }
}

function closeAyahDetail() {
    const detail = document.getElementById('ayahDetail');
    if (detail) detail.style.display = 'none';
}

function highlightAyah(indexNum, shouldScroll = true) {
    if (!State.loadedAyahs.length) return;
    const clamped = Math.max(1, Math.min(State.loadedAyahs.length, indexNum));
    State.currentAyah = clamped;

    document.querySelectorAll('.ayah').forEach(el => {
        el.classList.toggle('playing', Number(el.dataset.id) === clamped);
    });

    const node = document.getElementById(`ayah-node-${clamped}`);
    if (node && shouldScroll) {
        node.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    updatePlayBtnUI();
}

function playAyahAudio(indexNum, keepHifzCounters = false) {
    const ayah = State.loadedAyahs[indexNum - 1];
    if (!ayah || !ayah.audio) return;

    clearHifzPauseTimer();
    if (!keepHifzCounters && State.hifzRepeat && State.hifzRepeat.enabled) {
        State.hifzRepeat.ayahDone = 0;
    }
    State.audioMode = 'ayah';
    highlightAyah(indexNum, true);
    State.audio.src = ayah.audio;
    State.audio.playbackRate = State.playbackRate || 1;
    State.isPlaying = true;
    updatePlayBtnUI();
    updateHifzProgressBadge();
    State.audio.play().catch(() => {
        State.isPlaying = false;
        updatePlayBtnUI();
    });
}

function stopAudio() {
    clearHifzPauseTimer();
    State.isPlaying = false;
    State.audio.pause();
    updatePlayBtnUI();
}

function toggleAudio() {
    if (State.audioMode === 'riwayah') {
        if (State.isPlaying) {
            stopAudio();
        } else if (State.audio.src) {
            State.isPlaying = true;
            updatePlayBtnUI();
            State.audio.play().catch(() => stopAudio());
        } else {
            playReaderRiwayah();
        }
        return;
    }

    if (!State.loadedAyahs.length) return;
    if (State.isPlaying) {
        stopAudio();
    } else {
        if (State.audio.src && State.audio.paused && State.audio.currentTime > 0) {
            State.isPlaying = true;
            updatePlayBtnUI();
            State.audio.play().catch(() => stopAudio());
        } else {
            playAyahAudio(State.currentAyah || 1);
        }
    }
}

function prevAyah() {
    if (State.audioMode === 'riwayah') {
        if (State.audio.src) State.audio.currentTime = Math.max(0, State.audio.currentTime - 15);
        return;
    }
    if (!State.loadedAyahs.length) return;
    const target = Math.max(1, State.currentAyah - 1);
    if (State.isPlaying) playAyahAudio(target);
    else highlightAyah(target);
}

function nextAyah() {
    if (State.audioMode === 'riwayah') {
        if (State.audio.src && State.audio.duration) State.audio.currentTime = Math.min(State.audio.duration, State.audio.currentTime + 15);
        return;
    }
    if (!State.loadedAyahs.length) return;
    const target = Math.min(State.loadedAyahs.length, State.currentAyah + 1);
    if (State.isPlaying) playAyahAudio(target);
    else highlightAyah(target);
}

function toggleRepeatAyah() {
    State.repeatAyah = !State.repeatAyah;
    const btn = document.getElementById('repeatAyahBtn');
    const mini = document.getElementById('repeatMiniBtn');
    if (btn) btn.textContent = `🔁 تكرار الآية: ${State.repeatAyah ? 'مفعّل' : 'إيقاف'}`;
    if (mini) mini.classList.toggle('btn-gold', State.repeatAyah);
}

function toggleReaderOptions() {
    const panel = document.getElementById('readerOptionsPanel');
    panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
}

function changeReciter(reciterId) {
    State.reciter = reciterId;
    localStorage.setItem('anwar_reciter', reciterId);
    if (State.activePage === 'quran-reader') {
        if (State.readerMode === 'surah') openSurah(State.readerParam, State.currentAyah);
        else if (State.readerMode === 'juz') openJuz(State.readerParam);
        else openPage(State.readerParam);
    } else if (State.activePage === 'hifz') {
        loadHifzSurah();
    }
}

function changeTafsir(tafsirId) {
    State.tafsir = tafsirId;
    localStorage.setItem('anwar_tafsir', tafsirId);
    if (State.readerMode === 'surah') openSurah(State.readerParam, State.currentAyah);
    else if (State.readerMode === 'juz') openJuz(State.readerParam);
    else openPage(State.readerParam);
}

function changeEdition(editionId) {
    State.edition = editionId;
    localStorage.setItem('anwar_edition', editionId);
    if (State.readerMode === 'surah') openSurah(State.readerParam, State.currentAyah);
    else if (State.readerMode === 'juz') openJuz(State.readerParam);
    else openPage(State.readerParam);
}

function adjustFontSize(delta) {
    State.fontSize = Math.max(1.2, Math.min(3.0, +(State.fontSize + delta).toFixed(2)));
    localStorage.setItem('anwar_fontSize', String(State.fontSize));
    const el = document.getElementById('quranText');
    if (el) el.style.fontSize = `${State.fontSize}rem`;
}

function reloadCurrentReader() {
    if (State.readerMode === 'surah') openSurah(State.readerParam, State.currentAyah);
    else if (State.readerMode === 'juz') openJuz(State.readerParam);
    else openPage(State.readerParam);
}

function changeTranslation(transId) {
    State.translation = transId || 'none';
    localStorage.setItem('anwar_translation', State.translation);
    if (State.translation !== 'none' && !State.showInlineTrans) {
        State.showInlineTrans = true;
        localStorage.setItem('anwar_showInlineTrans', 'true');
        const chk = document.getElementById('showInlineTransChk');
        if (chk) chk.checked = true;
    }
    reloadCurrentReader();
}

function toggleInlineTranslation(val) {
    State.showInlineTrans = Boolean(val);
    localStorage.setItem('anwar_showInlineTrans', String(State.showInlineTrans));
    if (State.loadedAyahs.length) renderReaderLoadedAyahs(State.currentAyah || 1);
}

function changeAudioTranslation(id) {
    State.audioTrans = id || 'none';
    localStorage.setItem('anwar_audioTrans', State.audioTrans);
}

function changePlaybackSpeed(val) {
    const rate = Math.max(0.5, Math.min(2, parseFloat(val) || 1));
    State.playbackRate = rate;
    localStorage.setItem('anwar_playbackRate', String(rate));
    if (State.audio) State.audio.playbackRate = rate;
}

function toggleHifzRepeatPanel() {
    const panel = document.getElementById('readerHifzPanel');
    const btn = document.getElementById('readerHifzToggleBtn');
    if (!panel) return;
    const opening = panel.style.display === 'none';
    panel.style.display = opening ? 'block' : 'none';
    if (btn) btn.classList.toggle('btn-gold', opening || State.hifzRepeat.enabled);
    if (opening && State.loadedAyahs.length) {
        const fInp = document.getElementById('hifzFromInput');
        const tInp = document.getElementById('hifzToInput');
        if (fInp && !State.hifzRepeat.enabled) fInp.value = String(State.currentAyah || 1);
        if (tInp && !State.hifzRepeat.enabled) tInp.value = String(Math.min(State.loadedAyahs.length, (State.currentAyah || 1) + 4));
        syncHifzInputs();
    }
}

function syncHifzInputs() {
    const maxLen = Math.max(1, State.loadedAyahs.length || 286);
    const fInp = document.getElementById('hifzFromInput');
    const tInp = document.getElementById('hifzToInput');
    const aSel = document.getElementById('hifzAyahTimesSelect');
    const rSel = document.getElementById('hifzRangeTimesSelect');
    const pSel = document.getElementById('hifzPauseSelect');
    const from = Math.max(1, Math.min(maxLen, parseInt(fInp?.value || '1', 10) || 1));
    const to = Math.max(from, Math.min(maxLen, parseInt(tInp?.value || String(from), 10) || from));
    State.hifzRepeat.from = from;
    State.hifzRepeat.to = to;
    State.hifzRepeat.ayahTimes = parseInt(aSel?.value ?? '3', 10);
    State.hifzRepeat.rangeTimes = parseInt(rSel?.value ?? '1', 10);
    State.hifzRepeat.pauseSec = pSel?.value || '3';
}

function startHifzRepeatSession() {
    if (!State.loadedAyahs.length) return;
    syncHifzInputs();
    State.hifzRepeat.enabled = true;
    State.hifzRepeat.ayahDone = 0;
    State.hifzRepeat.rangeDone = 0;
    const btn = document.getElementById('readerHifzToggleBtn');
    if (btn) btn.classList.add('btn-gold');
    playAyahAudio(State.hifzRepeat.from, true);
}

function stopHifzRepeatSession() {
    State.hifzRepeat.enabled = false;
    State.hifzRepeat.ayahDone = 0;
    State.hifzRepeat.rangeDone = 0;
    stopAudio();
    updateHifzProgressBadge('');
    const btn = document.getElementById('readerHifzToggleBtn');
    const panel = document.getElementById('readerHifzPanel');
    if (btn) btn.classList.toggle('btn-gold', Boolean(panel && panel.style.display !== 'none'));
}

async function switchAyahDetailTab(tab) {
    document.querySelectorAll('#ayahDetailTabs [data-dtab]').forEach(btn => {
        btn.classList.toggle('btn-gold', btn.getAttribute('data-dtab') === tab);
    });
    const tTaf = document.getElementById('detailTabTafsir');
    const tTr = document.getElementById('detailTabTrans');
    const tIr = document.getElementById('detailTabIrab');
    if (tTaf) tTaf.style.display = tab === 'tafsir' ? 'block' : 'none';
    if (tTr) tTr.style.display = tab === 'trans' ? 'block' : 'none';
    if (tIr) tIr.style.display = tab === 'irab' ? 'block' : 'none';

    if (tab === 'irab') {
        const ayah = State.loadedAyahs[State.currentAyah - 1];
        const irabEl = document.getElementById('detailIrab');
        if (!ayah || !irabEl) return;
        const key = `${ayah.surahNumber}:${ayah.numberInSurah}`;
        if (irabEl.dataset.key === key) return;
        irabEl.textContent = 'جاري جلب إعراب الآية...';
        const map = await getCdnTafsirMap('al-i-rab-al-muyassar', [ayah.surahNumber]);
        irabEl.dataset.key = key;
        irabEl.textContent = map?.get(key) || 'الإعراب غير متوفر حالياً أوفلاين.';
    }
}

async function downloadCurrentSurahPack() {
    if (!State.loadedAyahs.length || typeof caches === 'undefined') {
        if (typeof showToast === 'function') showToast('التخزين الأوفلاين غير مدعوم في هذا المتصفح', 'error');
        return;
    }
    const sName = State.currentSurah?.name || 'المقطع الحالي';
    const count = State.loadedAyahs.length;
    const estMb = Math.max(1, Math.round(count * 0.14));
    const ok = typeof showConfirmDialog === 'function'
        ? await showConfirmDialog(`حفظ حزمة «${sName}» (${count} آية + صوت، تقريباً ${estMb} MB) للاستماع بدون إنترنت؟`)
        : true;
    if (!ok) return;

    const btn = document.getElementById('offlineSurahPackBtn');
    const origTxt = btn ? btn.textContent : '';
    try {
        const cache = await caches.open('anwar-surah-packs');
        let done = 0;
        for (const a of State.loadedAyahs) {
            if (a.audio) {
                try {
                    const res = await fetch(a.audio, { mode: 'no-cors' });
                    await cache.put(a.audio, res);
                } catch { /* skip single failed clip */ }
            }
            done++;
            if (btn && (done % 3 === 0 || done === count)) {
                btn.textContent = `⏳ جاري الحفظ ${done}/${count}...`;
            }
        }
        if (typeof showToast === 'function') showToast(`✅ تم حفظ ${count} تلاوة من «${sName}» أوفلاين`, 'success');
    } finally {
        if (btn) btn.textContent = origTxt;
    }
}

function stripArabicDiacriticsForSearch(s) {
    return String(s || '').replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, '');
}

function highlightSearchMatch(rawText, query) {
    const safeText = escapeHtml(rawText);
    const cleanQ = String(query || '').trim();
    if (!cleanQ) return safeText;
    const qNoTashkeel = stripArabicDiacriticsForSearch(cleanQ);
    if (!qNoTashkeel) return safeText;
    // Direct exact substring highlight (fast & safe for plain or diacritized matches)
    const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const directRe = new RegExp(`(${escRe(escapeHtml(cleanQ))})`, 'gi');
    if (directRe.test(safeText)) {
        return safeText.replace(directRe, '<mark class="q-search-hl">$1</mark>');
    }
    // Diacritic-insensitive highlight pattern
    const marks = '[\\u0610-\\u061A\\u064B-\\u065F\\u0670\\u06D6-\\u06ED]*';
    const flexPattern = [...qNoTashkeel].map(ch => {
        if (/[اأإآ]/.test(ch)) return `[اأإآ]${marks}`;
        if (/[ةه]/.test(ch)) return `[ةه]${marks}`;
        if (/[يىئ]/.test(ch)) return `[يىئ]${marks}`;
        return `${escRe(ch)}${marks}`;
    }).join('');
    try {
        const re = new RegExp(`(${flexPattern})`, 'gi');
        return safeText.replace(re, '<mark class="q-search-hl">$1</mark>');
    } catch {
        return safeText;
    }
}

// KSU Ayat PC Keyboard Shortcuts (only on #page-quran-reader, ignored in inputs)
document.addEventListener('keydown', (ev) => {
    if (State.activePage !== 'quran-reader') return;
    const tag = (ev.target && ev.target.tagName) ? ev.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if (ev.code === 'Space') {
        ev.preventDefault();
        toggleAudio();
    } else if (ev.key === 'ArrowRight') {
        ev.preventDefault();
        if (document.documentElement.dir === 'ltr') nextAyah();
        else prevAyah();
    } else if (ev.key === 'ArrowLeft') {
        ev.preventDefault();
        if (document.documentElement.dir === 'ltr') prevAyah();
        else nextAyah();
    } else if (ev.key === 'r' || ev.key === 'R') {
        toggleRepeatAyah();
    } else if (ev.key === 'b' || ev.key === 'B') {
        toggleBookmarkCurrent();
    }
});

/* ---------- Bookmarks ---------- */
function toggleBookmarkCurrent() {
    const label = document.getElementById('readerSurahName').textContent;
    const item = {
        mode: State.readerMode,
        param: State.readerParam,
        label: `${label} (آية ${State.currentAyah})`,
        ayah: State.currentAyah
    };
    const idx = State.bookmarks.findIndex(b => b.mode === item.mode && b.param === item.param);
    if (idx >= 0) {
        State.bookmarks.splice(idx, 1);
    } else {
        State.bookmarks.unshift(item);
        if (State.bookmarks.length > 15) State.bookmarks.pop();
    }
    localStorage.setItem('anwar_bookmarks', JSON.stringify(State.bookmarks));
    updateBookmarkBtnUI();
}

function updateBookmarkBtnUI() {
    const btn = document.getElementById('bookmarkBtn');
    if (!btn) return;
    const exists = State.bookmarks.some(b => b.mode === State.readerMode && b.param === State.readerParam);
    btn.classList.toggle('btn-gold', exists);
    btn.title = exists ? 'إزالة العلامة المرجعية' : 'حفظ علامة مرجعية';
}

/* ---------- Quran Search Modal ---------- */
function openSearch() {
    openModal('searchModal');
    setTimeout(() => {
        const inp = document.getElementById('quranSearchQuery');
        if (inp) inp.focus();
    }, 100);
}

async function runQuranSearch() {
    const q = document.getElementById('quranSearchQuery').value.trim();
    const resBox = document.getElementById('quranSearchResults');
    if (!q) return;

    resBox.innerHTML = `<p class="dim" style="text-align:center;">جاري البحث في القرآن الكريم عن "${escapeHtml(q)}"...</p>`;

    // Local Surah name match first
    const matchedSurahs = ANWAR_DATA.surahs.filter(s => s.name.includes(q) || String(s.id) === q);

    try {
        let searchData = null;
        if (typeof OfflineQuran !== 'undefined') {
            searchData = await OfflineQuran.search(q);
        }
        if (!searchData) {
            const res = await fetch(`https://api.alquran.cloud/v1/search/${encodeURIComponent(q)}/all/quran-simple-clean`);
            const json = await res.json();
            if (json.code === 200 && json.data) searchData = json.data;
        }
        let html = '';

        let shamIdx = null;
        if (typeof ensureShammarliIndexLoaded === 'function') {
            shamIdx = await ensureShammarliIndexLoaded();
        }
        const getShPage = (sNum) => shamIdx?.surahs?.find(x => x.id === Number(sNum))?.page || null;

        if (matchedSurahs.length) {
            html += `<div class="dim" style="font-weight:700;">سور مطابقة:</div>`;
            html += matchedSurahs.slice(0, 5).map(s => {
                const sp = getShPage(s.id);
                const shBtn = sp ? `<button type="button" class="chip-btn" style="font-size:0.74rem; padding:3px 8px;" onclick="event.stopPropagation(); closeModal('searchModal'); localStorage.setItem('anwar_pdfPage_shammarli','${sp}'); openPdfBook('shammarli');">📕 الشمرلي ص ${sp}</button>` : '';
                return `
                <div class="azkar-card" onclick="closeModal('searchModal'); openSurah(${s.id})">
                    <div><b>سورة ${s.name}</b> <span class="dim">(${s.type} • ${s.ayahs} آية)</span></div>
                    <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">${shBtn}<span class="gold-text">فتح ←</span></div>
                </div>
            `;
            }).join('');
        }

        if (searchData && searchData.matches && searchData.matches.length) {
            const matches = searchData.matches.slice(0, 30);
            html += `<div class="dim" style="font-weight:700; margin-top:6px;">نتائج الآيات (${searchData.count}):</div>`;
            html += matches.map(m => {
                const sp = getShPage(m.surah.number);
                const shBtn = sp ? `<button type="button" class="chip-btn" style="font-size:0.72rem; padding:3px 8px;" onclick="event.stopPropagation(); closeModal('searchModal'); localStorage.setItem('anwar_pdfPage_shammarli','${sp}'); openPdfBook('shammarli');">📕 فتح في الشمرلي (ص ${sp})</button>` : '';
                return `
                <div class="azkar-card" onclick="closeModal('searchModal'); openSurah(${m.surah.number}, ${m.numberInSurah})">
                    <div style="flex:1;">
                        <p class="quran-text" style="font-size:1.15rem; margin:0 0 6px;">${highlightSearchMatch(m.text, q)}</p>
                        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px;">
                            <span class="dim" style="color:var(--gold);">${escapeHtml(m.surah.name)} • آية ${m.numberInSurah}</span>
                            ${shBtn}
                        </div>
                    </div>
                </div>
            `;
            }).join('');
        } else if (!matchedSurahs.length) {
            html = `<p class="dim" style="text-align:center;">لم يتم العثور على نتائج مطابقة لـ "${escapeHtml(q)}". جرب البحث بدون تشكيل.</p>`;
        }

        resBox.innerHTML = html;
    } catch {
        resBox.innerHTML = `<p style="color:var(--error); text-align:center;">تعذر الاتصال بمحرك البحث القرآني حالياً.</p>`;
    }
}


/* ---------- Ayah Card Image Generator (Canvas) ---------- */
function openCurrentAyahCard() {
    const txt = document.getElementById('detailText')?.textContent || '';
    const ref = document.getElementById('detailNum')?.textContent || '';
    const sName = State.currentSurah ? `سورة ${State.currentSurah.name} • آية ${ref}` : `آية ${ref}`;
    openAyahCard(txt, sName);
}

function openDailyAyahCard() {
    const content = getDailyContentItem();
    openAyahCard(content.ayah.text.replace(/[﴿﴾]/g, ''), content.ayah.surah);
}

function openAyahCard(ayahText, refLabel, opts = {}) {
    const canvas = document.getElementById('ayahCardCanvas');
    if (!canvas) return;
    const modalTitle = opts.modalTitle || '🖼️ بطاقة الآية للمشاركة';
    const downloadName = opts.downloadName || 'ayah-anwar-alfurqan.png';
    const titleHead = document.querySelector('#ayahCardModal .modal-header h3');
    if (titleHead) titleHead.textContent = modalTitle;

    const dlLink = document.getElementById('ayahCardDownload');
    const previewImg = document.getElementById('ayahCardPreview');
    if (dlLink) dlLink.setAttribute('download', downloadName);
    openModal('ayahCardModal');

    if (window.AnwarStudio && window.AnwarStudio.renderQuickModalCard) {
        window.AnwarStudio.renderQuickModalCard(canvas, ayahText, refLabel, opts).then((dataUrl) => {
            if (previewImg && dataUrl) previewImg.src = dataUrl;
            if (dlLink && dataUrl) dlLink.href = dataUrl;
        }).catch(() => {});
        return;
    }

    const ctx = canvas.getContext('2d');
    const W = 1080;
    const H = 1080;
    const isQuran = opts.isQuran !== false;
    const bg = ctx.createRadialGradient(W / 2, H / 2, 80, W / 2, H / 2, 720);
    bg.addColorStop(0, '#1e1a12');
    bg.addColorStop(1, '#0d0c0a');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#d4a24c';
    ctx.lineWidth = 4;
    ctx.strokeRect(48, 48, W - 96, H - 96);
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#d4a24c';
    ctx.font = 'bold 34px Cairo, Arial, sans-serif';
    ctx.fillText('✦ أنوار الفرقان ✦', W / 2, 140);
    const raw = String(ayahText || '').trim().replace(/\s+/g, ' ');
    const cleanText = isQuran ? `﴿ ${raw.replace(/[﴿﴾]/g, '')} ﴾` : raw;
    ctx.font = `44px Amiri, serif`;
    ctx.fillStyle = '#f3ede1';
    ctx.fillText(cleanText.slice(0, 120), W / 2, H / 2);
    const dataUrl = canvas.toDataURL('image/png');
    if (previewImg) previewImg.src = dataUrl;
    if (dlLink) dlLink.href = dataUrl;
}

async function shareAyahCardImage() {
    const canvas = document.getElementById('ayahCardCanvas');
    if (!canvas) return;
    canvas.toBlob(async (blob) => {
        if (!blob) return;
        const file = new File([blob], 'ayah-anwar-alfurqan.png', { type: 'image/png' });
        if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
            try {
                await navigator.share({ title: 'آية من القرآن الكريم', files: [file] });
                return;
            } catch {
                // User cancelled or fallback to download
            }
        }
        document.getElementById('ayahCardDownload').click();
    }, 'image/png');
}

function copyText(txt) {
    if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(() => {});
}

function shareSite() {
    const url = 'https://anwar-al-furqan.surge.sh';
    if (navigator.share) {
        navigator.share({
            title: 'أنوار الفرقان | المصحف الشريف والأذكار',
            text: 'تصفح القرآن الكريم بالرسم العثماني والتجويد الملون والأذكار ومواقيت الصلاة.',
            url
        }).catch(() => {});
    } else {
        copySiteLink();
    }
}

function copySiteLink() {
    const url = 'https://anwar-al-furqan.surge.sh';
    const fb = document.getElementById('shareFeedback');
    if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(() => {
            if (fb) {
                fb.textContent = 'تم نسخ رابط الموقع بنجاح ✓';
                setTimeout(() => { fb.textContent = ''; }, 3000);
            }
        }).catch(() => {});
    }
}

/* ---------- Quran Page (Surahs / Juz / Pages / Bookmarks) ---------- */
function renderQuran() {
    if (!State.khatma || typeof State.khatma !== 'object') State.khatma = { pagesRead: 0, total: 604 };
    if (typeof State.khatma.autoTrack !== 'boolean') State.khatma.autoTrack = true;
    if (!State.khatma.planDays) State.khatma.planDays = 30;
    const total = State.khatma.total || 604;
    const read = Math.min(total, State.khatma.pagesRead || 0);
    const pct = Math.min(100, Math.round((read / total) * 100));
    const pctEl = document.getElementById('khatmaPercent');
    const pagesEl = document.getElementById('khatmaPages');
    const barEl = document.getElementById('khatmaBar');
    if (pctEl) pctEl.textContent = pct + '%';
    if (pagesEl) pagesEl.textContent = `${read} / ${total} صفحة`;
    if (barEl) barEl.style.width = pct + '%';

    const autoBtn = document.getElementById('khatmaAutoBtn');
    if (autoBtn) {
        autoBtn.classList.toggle('btn-gold', State.khatma.autoTrack);
        autoBtn.textContent = State.khatma.autoTrack ? '✅ احتساب تلقائي عند القراءة' : '⏸️ الاحتساب التلقائي متوقف';
    }
    const planSel = document.getElementById('khatmaPlanSelect');
    if (planSel) planSel.value = String(State.khatma.planDays);
    const planGuide = document.getElementById('khatmaPlanGuide');
    if (planGuide) {
        const remaining = Math.max(0, total - read);
        const daily = Math.max(1, Math.ceil(total / State.khatma.planDays));
        const perSalah = Math.max(1, Math.round(daily / 5));
        planGuide.textContent = remaining === 0
            ? '🎉 ما شاء الله! أتممت الختمة المباركة.'
            : `الورد اليومي: ${daily} صفحة (~${perSalah} صفحات بعد كل صلاة) • المتبقي: ${remaining} صفحة`;
    }

    // Bookmarks & Last Read
    const bmBox = document.getElementById('quranBookmarksBox');
    if (bmBox) {
        if (State.bookmarks.length || State.lastRead) {
            bmBox.innerHTML = `
                <div class="panel">
                    <h3 class="gold-text" style="margin-bottom:10px;">🔖 آخر قراءة والعلامات المرجعية</h3>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                        ${State.lastRead ? `<button class="btn-gold" style="padding:7px 14px; font-size:0.82rem;" onclick="${State.lastRead.type === 'page' ? `openPage(${State.lastRead.id})` : `openSurah(${State.lastRead.id}, ${State.lastRead.ayah || 1})`}">متابعة: ${escapeHtml(State.lastRead.name)}</button>` : ''}
                        ${State.bookmarks.map(b => `
                            <button class="chip-btn" onclick="${b.mode === 'page' ? `openPage(${b.param})` : b.mode === 'juz' ? `openJuz(${b.param})` : `openSurah(${b.param}, ${b.ayah || 1})`}">
                                🔖 ${escapeHtml(b.label)}
                            </button>
                        `).join('')}
                    </div>
                </div>
            `;
        } else {
            bmBox.innerHTML = '';
        }
    }

    renderQuranIndex();
    initQuranSheikhSection();
}

/* ---------- Quran Section: Sheikh & Recorded Riwayat Selector ---------- */
function getSelectedSheikhAndMoshaf() {
    const reciter = State.mp3Reciters.find(r => String(r.id) === String(State.selectedSheikhId)) || State.mp3Reciters[0] || null;
    const moshafs = reciter && reciter.moshaf ? reciter.moshaf : [];
    const idx = Math.max(0, Math.min(moshafs.length - 1, State.selectedMoshafIdx || 0));
    const moshaf = moshafs[idx] || null;
    return { reciter, moshaf, moshafIdx: idx };
}

async function initQuranSheikhSection() {
    await ensureMp3RecitersLoaded();
    const badge = document.getElementById('quranRecitersBadge');
    if (badge) badge.textContent = `${State.mp3Reciters.length} قارئ`;
    if (!State.selectedSheikhId && State.mp3Reciters.length) {
        State.selectedSheikhId = String(State.mp3Reciters[0].id);
    }
    filterQuranSheikhs();
}

function filterQuranSheikhs() {
    const q = (document.getElementById('quranReciterSearch')?.value || '').trim();
    const sel = document.getElementById('quranReciterSelect');
    if (!sel) return;

    const list = State.mp3Reciters.filter(r => !q || r.name.includes(q));
    sel.innerHTML = list.map(r =>
        `<option value="${r.id}" ${String(r.id) === String(State.selectedSheikhId) ? 'selected' : ''}>${escapeHtml(r.name)} (${r.moshaf.length} رواية)</option>`
    ).join('') || `<option value="">لا يوجد قارئ مطابق</option>`;

    if (list.length && !list.some(r => String(r.id) === String(State.selectedSheikhId))) {
        State.selectedSheikhId = String(list[0].id);
        State.selectedMoshafIdx = 0;
    }
    renderQuranRiwayatChips();
    renderQuranIndex();
}

function onQuranSheikhChange() {
    const sel = document.getElementById('quranReciterSelect');
    if (!sel) return;
    State.selectedSheikhId = sel.value;
    State.selectedMoshafIdx = 0;
    localStorage.setItem('anwar_selectedSheikhId', State.selectedSheikhId);
    localStorage.setItem('anwar_selectedMoshafIdx', '0');
    renderQuranRiwayatChips();
    renderQuranIndex();
}

function selectQuranRiwayah(idx) {
    State.selectedMoshafIdx = idx;
    localStorage.setItem('anwar_selectedMoshafIdx', String(idx));
    renderQuranRiwayatChips();
    renderQuranIndex();
}

function renderQuranRiwayatChips() {
    const box = document.getElementById('quranRiwayatChips');
    if (!box) return;
    const { reciter, moshafIdx } = getSelectedSheikhAndMoshaf();
    if (!reciter || !reciter.moshaf || !reciter.moshaf.length) {
        box.innerHTML = `<span class="dim">لا توجد روايات مسجلة.</span>`;
        return;
    }
    box.innerHTML = reciter.moshaf.map((m, idx) => {
        const surahCount = String(m.surah_list || '').split(',').filter(Boolean).length || m.surah_total || 114;
        return `
            <button class="btn-ghost ${idx === moshafIdx ? 'btn-gold' : ''}" style="padding:7px 12px; font-size:0.8rem;" onclick="selectQuranRiwayah(${idx})">
                📜 ${escapeHtml(m.name)} (${surahCount} سورة)
            </button>
        `;
    }).join('');
}

function playQuranIndexSurah(surahId, ev) {
    if (ev) ev.stopPropagation();
    const { reciter, moshaf } = getSelectedSheikhAndMoshaf();
    const surah = ANWAR_DATA.surahs.find(s => s.id === surahId);
    if (!reciter || !moshaf || !surah) return;

    const server = moshaf.server.endsWith('/') ? moshaf.server : `${moshaf.server}/`;
    const padded = String(surahId).padStart(3, '0');
    const audio = document.getElementById('quranSheikhAudio');
    const lbl = document.getElementById('quranNowPlayingLabel');
    if (lbl) {
        lbl.style.display = 'block';
        lbl.textContent = `🎧 سورة ${surah.name} — ${reciter.name} (${moshaf.name})`;
    }
    if (audio) {
        audio.style.display = 'block';
        audio.src = `${server}${padded}.mp3`;
        audio.play().catch(() => {});
    }
}

async function initReaderSheikhStrip() {
    await ensureMp3RecitersLoaded();
    ensureTimingReadsLoaded().then(() => populateReaderRiwayatSelect()).catch(() => {});
    const sel = document.getElementById('readerSheikhSelect');
    if (!sel) return;
    if (!State.selectedSheikhId && State.mp3Reciters.length) {
        State.selectedSheikhId = String(State.mp3Reciters[0].id);
    }
    sel.innerHTML = State.mp3Reciters.map(r =>
        `<option value="${r.id}" ${String(r.id) === String(State.selectedSheikhId) ? 'selected' : ''}>🎙️ ${escapeHtml(r.name)} (${r.moshaf.length})</option>`
    ).join('');
    populateReaderRiwayatSelect();
}

function findTimingReadMatch(serverUrl, moshafId) {
    if (!Array.isArray(State.timingReads)) return null;
    const normUrl = (u) => String(u || '').replace(/^https?:\/\//i, '').replace(/\/+$/, '');
    const targetSrv = normUrl(serverUrl);
    return State.timingReads.find(r =>
        (targetSrv && normUrl(r.folder_url) === targetSrv) ||
        (moshafId && Number(r.id) === Number(moshafId))
    ) || null;
}

function populateReaderRiwayatSelect() {
    const rSel = document.getElementById('readerRiwayahSelect');
    const status = document.getElementById('readerRiwayahStatus');
    const { reciter, moshaf, moshafIdx } = getSelectedSheikhAndMoshaf();
    if (!rSel || !reciter) return;

    rSel.innerHTML = reciter.moshaf.map((m, idx) => {
        const hasTiming = !!findTimingReadMatch(m.server, m.id);
        return `<option value="${idx}" ${idx === moshafIdx ? 'selected' : ''}>${hasTiming ? '✨ ' : '📜 '}${escapeHtml(m.name)}</option>`;
    }).join('');

    if (status && moshaf) {
        const sId = State.readerMode === 'surah' ? State.readerParam : null;
        const avail = String(moshaf.surah_list || '').split(',').map(Number).filter(Boolean);
        const hasCurrent = !sId || !avail.length || avail.includes(sId);
        status.textContent = hasCurrent
            ? `الرواية المختارة: ${moshaf.name} (${avail.length || 114} سورة مسجلة)`
            : `تنبيه: الشيخ لم يسجل هذه السورة برواية «${moshaf.name}» — اختر رواية أخرى أو استخدم «آية بآية».`;
    }
}

function onReaderSheikhChange() {
    const sel = document.getElementById('readerSheikhSelect');
    if (!sel) return;
    State.selectedSheikhId = sel.value;
    State.selectedMoshafIdx = 0;
    localStorage.setItem('anwar_selectedSheikhId', State.selectedSheikhId);
    localStorage.setItem('anwar_selectedMoshafIdx', '0');
    populateReaderRiwayatSelect();
    if (State.audioMode === 'riwayah' && State.isPlaying) playReaderRiwayah();
}

function onReaderRiwayahChange() {
    const rSel = document.getElementById('readerRiwayahSelect');
    if (!rSel) return;
    State.selectedMoshafIdx = parseInt(rSel.value || '0', 10);
    localStorage.setItem('anwar_selectedMoshafIdx', String(State.selectedMoshafIdx));
    populateReaderRiwayatSelect();
    if (State.audioMode === 'riwayah' && State.isPlaying) playReaderRiwayah();
}

async function ensureTimingReadsLoaded() {
    if (!State.timingReads) {
        const res = await fetch('https://mp3quran.net/api/v3/ayat_timing/reads');
        if (res.ok) State.timingReads = await res.json();
    }
    return State.timingReads;
}

async function loadSurahTimingSync(surahId, serverUrl, moshafId) {
    State.activeTimings = [];
    const badge = document.getElementById('readerTimingBadge');
    if (badge) badge.style.display = 'none';
    try {
        await ensureTimingReadsLoaded();
        const matched = findTimingReadMatch(serverUrl, moshafId);
        if (!matched) return;
        const tRes = await fetch(`https://mp3quran.net/api/v3/ayat_timing?surah=${surahId}&read=${matched.id}`);
        if (!tRes.ok) return;
        const timings = await tRes.json();
        if (Array.isArray(timings) && timings.length) {
            State.activeTimings = timings;
            if (badge) badge.style.display = 'inline-block';
        }
    } catch {
        // Timing sync is progressive enhancement; playback continues smoothly
    }
}

function playReaderRiwayah() {
    if (State.readerMode !== 'surah') {
        showToast('التلاوة بالرواية متوفرة عند فتح سورة كاملة. افتح أي سورة من الفهرس للاستماع.', 'warn');
        return;
    }
    const { reciter, moshaf } = getSelectedSheikhAndMoshaf();
    if (!reciter || !moshaf) return;

    const avail = String(moshaf.surah_list || '').split(',').map(Number).filter(Boolean);
    if (avail.length && !avail.includes(State.readerParam)) {
        showToast(`عذراً، الشيخ ${reciter.name} لم يسجل هذه السورة برواية «${moshaf.name}».`, 'warn');
        return;
    }

    const server = moshaf.server.endsWith('/') ? moshaf.server : `${moshaf.server}/`;
    const padded = String(State.readerParam).padStart(3, '0');
    State.audioMode = 'riwayah';
    State.audio.src = `${server}${padded}.mp3`;
    State.isPlaying = true;
    updatePlayBtnUI();
    loadSurahTimingSync(State.readerParam, server, moshaf.id);
    State.audio.play().catch(() => {
        State.isPlaying = false;
        updatePlayBtnUI();
    });
}

function switchToAyahAudioMode() {
    stopAudio();
    State.audioMode = 'ayah';
    State.audio.src = '';
    playAyahAudio(State.currentAyah || 1);
}

function setQuranTab(tab) {
    State.quranTab = tab;
    document.querySelectorAll('#quranIndexTabs button[data-qtab]').forEach(btn => {
        btn.classList.toggle('btn-gold', btn.getAttribute('data-qtab') === tab);
    });
    const filterRow = document.getElementById('quranFilterRow');
    if (filterRow) filterRow.style.display = tab === 'surahs' ? 'flex' : 'none';
    renderQuranIndex();
    initQuranSheikhSection();
}

function renderQuranIndex() {
    const index = document.getElementById('surahIndex');
    if (!index) return;

    if (State.quranTab === 'juz') {
        index.style.gridTemplateColumns = 'repeat(auto-fill, minmax(220px, 1fr))';
        index.innerHTML = ANWAR_DATA.juzList.map(j => `
            <div class="azkar-card" onclick="openJuz(${j.id})">
                <div>
                    <div style="font-weight:800;">${j.name}</div>
                    <div class="dim" style="font-size:0.75rem;">يبدأ: ${j.start} • ص ${j.page}</div>
                </div>
                <div class="azkar-counter">${j.id}</div>
            </div>
        `).join('');
        return;
    }

    if (State.quranTab === 'pages') {
        index.style.gridTemplateColumns = '1fr';
        let html = `
            <div style="display:flex; gap:10px; margin-bottom:12px;">
                <input type="number" id="jumpPageInput" class="form-input" min="1" max="604" placeholder="انتقل مباشرة إلى صفحة (1 - 604)...">
                <button class="btn-gold" onclick="openPage(document.getElementById('jumpPageInput').value)">فتح</button>
            </div>
            <div style="display:grid; grid-template-columns: repeat(auto-fill, minmax(75px, 1fr)); gap:8px;">
        `;
        for (let p = 1; p <= 604; p++) {
            html += `<button class="btn-ghost" style="padding:8px 4px; font-size:0.82rem;" onclick="openPage(${p})">ص ${p}</button>`;
        }
        html += `</div>`;
        index.innerHTML = html;
        return;
    }

    // Surahs tab
    index.style.gridTemplateColumns = '1fr';
    const q = (document.getElementById('surahFilterInput')?.value || '').trim();
    const typeF = document.getElementById('surahTypeFilter')?.value || 'all';
    const { moshaf } = getSelectedSheikhAndMoshaf();
    const recordedSet = moshaf ? new Set(String(moshaf.surah_list || '').split(',').map(Number).filter(Boolean)) : null;

    const list = ANWAR_DATA.surahs.filter(s => {
        const matchQ = !q || s.name.includes(q) || String(s.id) === q || s.englishName.toLowerCase().includes(q.toLowerCase());
        const matchT = typeF === 'all' || s.type === typeF;
        return matchQ && matchT;
    });

    index.innerHTML = list.map(s => {
        const canPlay = moshaf && (!recordedSet || !recordedSet.size || recordedSet.has(s.id));
        return `
        <div class="azkar-card" onclick="openSurah(${s.id})">
            <div style="display: flex; gap: 14px; align-items: center;">
                <div style="width: 36px; height: 36px; background: var(--grad-gold); color: #1a1408; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 0.82rem;">${s.id}</div>
                <div>
                    <div style="font-weight: 800;">سورة ${s.name}</div>
                    <div class="dim" style="font-size: 0.72rem;">${s.type} • ${s.ayahs} آية • ص ${s.page}</div>
                </div>
            </div>
            <div style="display:flex; align-items:center; gap:10px;">
                ${canPlay ? `<button class="btn-gold" style="padding:5px 11px; font-size:0.75rem;" onclick="playQuranIndexSurah(${s.id}, event)" title="استماع بالشيخ والرواية المختارة">▶ استماع</button>` : ''}
                <div class="gold-text" style="font-family: 'Amiri', serif; font-size: 1.25rem;">${s.name}</div>
            </div>
        </div>
    `}).join('');
}

function saveKhatmaState() {
    localStorage.setItem('anwar_khatma', JSON.stringify(State.khatma));
}

function recordMushafPageVisit(mushafPage) {
    const p = parseInt(mushafPage, 10);
    if (!Number.isFinite(p) || p < 1 || p > 604) return;
    if (!State.khatma || typeof State.khatma !== 'object') State.khatma = { pagesRead: 0, total: 604 };
    if (State.khatma.autoTrack === false) return;
    if (!Array.isArray(State.khatma.visitedPages)) State.khatma.visitedPages = [];
    if (!State.khatma.visitedPages.includes(p)) {
        State.khatma.visitedPages.push(p);
        const nextCount = Math.min(State.khatma.total || 604, (State.khatma.pagesRead || 0) + 1);
        State.khatma.pagesRead = Math.max(nextCount, State.khatma.visitedPages.length);
        saveKhatmaState();
        renderQuran();
        if (typeof renderHome === 'function') renderHome();
        if (typeof renderProfileUI === 'function') renderProfileUI();
    }
}

function setKhatmaPlan(days) {
    if (!State.khatma || typeof State.khatma !== 'object') State.khatma = { pagesRead: 0, total: 604 };
    State.khatma.planDays = parseInt(days, 10) || 30;
    saveKhatmaState();
    renderQuran();
}

function toggleKhatmaAutoTrack() {
    if (!State.khatma || typeof State.khatma !== 'object') State.khatma = { pagesRead: 0, total: 604 };
    State.khatma.autoTrack = State.khatma.autoTrack === false;
    saveKhatmaState();
    renderQuran();
}

function addKhatmaPages() {
    const input = document.getElementById('khatmaInput');
    const val = parseInt(input.value, 10);
    if (val > 0) {
        State.khatma.pagesRead = Math.min(State.khatma.total, (State.khatma.pagesRead || 0) + val);
        saveKhatmaState();
        input.value = '';
        renderQuran();
        renderHome();
    }
}

function resetKhatma() {
    State.khatma.pagesRead = 0;
    State.khatma.visitedPages = [];
    saveKhatmaState();
    renderQuran();
    renderHome();
}


/* Anwar Al-Furqan — Prayer Times, Qibla Compass, Adhan & Interactive World Map */

/* ---------- Prayer Engine (AlAdhan API + Geolocation + Qibla) ---------- */
let prayerTimerId = null;

function computeQiblaBearing(lat, lng) {
    const kaabaLat = 21.4225 * Math.PI / 180;
    const kaabaLng = 39.8262 * Math.PI / 180;
    const uLat = lat * Math.PI / 180;
    const dLng = kaabaLng - (lng * Math.PI / 180);
    const y = Math.sin(dLng);
    const x = Math.cos(uLat) * Math.tan(kaabaLat) - Math.sin(uLat) * Math.cos(dLng);
    const deg = (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
    return Math.round(deg);
}

async function fetchPrayerTimes() {
    const today = getTodayKey();
    const { lat, lng, method, name } = State.location;

    if (State.prayerCache &&
        State.prayerCache.date === today &&
        State.prayerCache.method === (method || 5) &&
        Math.abs(State.prayerCache.lat - lat) < 0.05 &&
        Math.abs(State.prayerCache.lng - lng) < 0.05) {
        return State.prayerCache.timings;
    }

    try {
        const url = `https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lng}&method=${method || 5}`;
        const res = await fetch(url);
        const json = await res.json();
        if (json.code === 200 && json.data && json.data.timings) {
            const t = json.data.timings;
            const clean = (s) => String(s).split(' ')[0];
            const timings = [
                { name: 'الفجر', time: clean(t.Fajr) },
                { name: 'الشروق', time: clean(t.Sunrise), isSunrise: true },
                { name: 'الظهر', time: clean(t.Dhuhr) },
                { name: 'العصر', time: clean(t.Asr) },
                { name: 'المغرب', time: clean(t.Maghrib) },
                { name: 'العشاء', time: clean(t.Isha) }
            ];
            State.prayerCache = { date: today, lat, lng, method: (method || 5), name, timings };
            localStorage.setItem('anwar_prayerCache', JSON.stringify(State.prayerCache));
            return timings;
        }
    } catch {
        // Fallback timings if offline
    }

    return [
        { name: 'الفجر', time: '05:11' },
        { name: 'الشروق', time: '06:43', isSunrise: true },
        { name: 'الظهر', time: '11:55' },
        { name: 'العصر', time: '14:40' },
        { name: 'المغرب', time: '17:00' },
        { name: 'العشاء', time: '18:22' }
    ];
}

async function startPrayerCountdown() {
    if (prayerTimerId) clearInterval(prayerTimerId);

    const locBtn = document.getElementById('locationBtn');
    if (locBtn) locBtn.textContent = `📍 ${State.location.name} ▾`;
    const qiblaLbl = document.getElementById('qiblaLabel');
    if (qiblaLbl) qiblaLbl.textContent = `🧭 القبلة: ${computeQiblaBearing(State.location.lat, State.location.lng)}°`;
    const srcLbl = document.getElementById('prayerSourceLabel');
    if (srcLbl) {
        const methodName = getPrayerMethodLabel(State.location.method);
        srcLbl.textContent = `مواقيت الصلاة الدقيقة · ${methodName}`;
    }

    const allSlots = await fetchPrayerTimes();
    const fardPrayers = allSlots.filter(p => !p.isSunrise);

    const grid = document.getElementById('prayerGrid');

    function updateCountdown() {
        const now = new Date();
        const currentMins = now.getHours() * 60 + now.getMinutes();

        let nextP = fardPrayers.find(p => {
            const [h, m] = p.time.split(':').map(Number);
            return (h * 60 + m) > currentMins;
        });
        if (!nextP) nextP = fardPrayers[0];

        document.getElementById('nextPrayerName').textContent = nextP.name;

        grid.innerHTML = allSlots.map(p => `
            <div class="prayer-card ${p.name === nextP.name ? 'next-prayer' : ''}">
                <div class="dim" style="font-size: 0.72rem;">${p.name}</div>
                <div style="font-weight: 800; font-size: 0.92rem; margin-top: 3px;">${p.time}</div>
            </div>
        `).join('');

        const [nh, nm] = nextP.time.split(':').map(Number);
        let diffMs = new Date(now.getFullYear(), now.getMonth(), now.getDate(), nh, nm, 0).getTime() - now.getTime();
        if (diffMs < 0) diffMs += 24 * 60 * 60 * 1000;

        const totalSecs = Math.floor(diffMs / 1000);
        const h = Math.floor(totalSecs / 3600);
        const m = Math.floor((totalSecs % 3600) / 60);
        const s = totalSecs % 60;

        document.getElementById('countdown').textContent =
            `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;

        checkAdhanTrigger(now, fardPrayers);
    }

    updateCountdown();
    prayerTimerId = setInterval(updateCountdown, 1000);
}

/* ---------- Qibla Compass & Adhan Notifications ---------- */
function computeDistanceToMakkah(lat, lng) {
    const R = 6371;
    const toRad = (d) => d * Math.PI / 180;
    const dLat = toRad(21.4225 - lat);
    const dLng = toRad(39.8262 - lng);
    const a = Math.sin(dLat / 2) ** 2 +
        Math.cos(toRad(lat)) * Math.cos(toRad(21.4225)) * Math.sin(dLng / 2) ** 2;
    return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

function updateCompassVisual() {
    const bearing = computeQiblaBearing(State.location.lat, State.location.lng);
    const needle = document.getElementById('qiblaNeedle');
    const dial = document.getElementById('compassDial');
    if (State.compassHeading !== null && dial && needle) {
        dial.style.transform = `rotate(${-State.compassHeading}deg)`;
        needle.style.transform = `rotate(${bearing}deg)`;
    } else if (needle && dial) {
        dial.style.transform = 'rotate(0deg)';
        needle.style.transform = `rotate(${bearing}deg)`;
    }
}

function openQiblaModal() {
    const bearing = computeQiblaBearing(State.location.lat, State.location.lng);
    const dist = computeDistanceToMakkah(State.location.lat, State.location.lng);
    document.getElementById('qiblaCityInfo').textContent = `الموقع الحالي: ${State.location.name}`;
    document.getElementById('qiblaAngleBig').textContent = `${bearing}° من الشمال`;
    document.getElementById('qiblaDistanceInfo').textContent = `المسافة إلى الكعبة المشرفة: نحو ${dist.toLocaleString('ar-EG')} كم`;
    updateCompassVisual();
    openModal('qiblaModal');
}

function enableCompassSensor() {
    const msg = document.getElementById('compassStatusMsg');
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
        DeviceOrientationEvent.requestPermission().then(res => {
            if (res === 'granted') attachCompassListener();
            else if (msg) msg.textContent = 'لم يتم منح إذن البوصلة. يمكنك الاعتماد على الزاوية الموضحة من الشمال.';
        }).catch(() => {
            if (msg) msg.textContent = 'تعذر تفعيل حساس البوصلة على هذا الجهاز.';
        });
    } else if ('ondeviceorientationabsolute' in window || 'ondeviceorientation' in window) {
        attachCompassListener();
    } else if (msg) {
        msg.textContent = 'حساس الاتجاه غير متوفر على هذا المتصفح (يعمل على الهواتف الذكية).';
    }
}

function attachCompassListener() {
    if (State.compassActive) return;
    State.compassActive = true;
    const handler = (e) => {
        let heading = null;
        if (typeof e.webkitCompassHeading === 'number') heading = e.webkitCompassHeading;
        else if (typeof e.alpha === 'number') heading = (360 - e.alpha) % 360;
        if (heading !== null) {
            State.compassHeading = heading;
            updateCompassVisual();
            const msg = document.getElementById('compassStatusMsg');
            if (msg) msg.textContent = 'البوصلة الحية مفعّلة — وجّه الهاتف حتى يتجه سهم الكعبة للأمام.';
        }
    };
    window.addEventListener('deviceorientationabsolute', handler, true);
    window.addEventListener('deviceorientation', handler, true);
    const btn = document.getElementById('compassSensorBtn');
    if (btn) btn.textContent = '✓ حساس البوصلة مفعّل';
}

function initAdhanControls() {
    const sel = document.getElementById('adhanVoiceSelect');
    if (sel) {
        sel.innerHTML = ANWAR_DATA.adhanOptions.map(a =>
            `<option value="${a.id}" ${a.id === State.adhanVoice ? 'selected' : ''}>${a.name}</option>`
        ).join('');
    }
    State.adhanAudio.addEventListener('ended', () => {
        State.adhanPlaying = false;
        updateAdhanBtnUI();
    });
    updateAdhanBtnUI();
}

function updateAdhanBtnUI() {
    const btn = document.getElementById('adhanAlertBtn');
    if (btn) {
        btn.textContent = State.adhanEnabled ? '🔔 تنبيه الأذان: مفعّل' : '🔕 تنبيه الأذان: إيقاف';
        btn.classList.toggle('btn-gold', State.adhanEnabled);
    }
    const prevBtn = document.getElementById('adhanPreviewBtn');
    if (prevBtn) {
        prevBtn.textContent = State.adhanPlaying ? '⏹ إيقاف الأذان' : '🔊 تجربة الأذان';
    }
}

function toggleAdhanAlert() {
    State.adhanEnabled = !State.adhanEnabled;
    localStorage.setItem('anwar_adhanEnabled', String(State.adhanEnabled));
    if (State.adhanEnabled && 'Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission().catch(() => {});
    }
    updateAdhanBtnUI();
}

function changeAdhanVoice(voiceId) {
    State.adhanVoice = voiceId;
    localStorage.setItem('anwar_adhanVoice', voiceId);
    if (State.adhanPlaying) previewAdhan();
}

function playAdhanSound() {
    const voice = ANWAR_DATA.adhanOptions.find(a => a.id === State.adhanVoice) || ANWAR_DATA.adhanOptions[0];
    State.adhanAudio.src = voice.url;
    State.adhanPlaying = true;
    updateAdhanBtnUI();
    State.adhanAudio.play().catch(() => {
        State.adhanPlaying = false;
        updateAdhanBtnUI();
    });
}

function previewAdhan() {
    if (State.adhanPlaying) {
        State.adhanAudio.pause();
        State.adhanAudio.currentTime = 0;
        State.adhanPlaying = false;
        updateAdhanBtnUI();
    } else {
        playAdhanSound();
    }
}

function checkAdhanTrigger(now, fardPrayers) {
    checkAzkarDailyAlert(now, fardPrayers);
    if (!State.adhanEnabled) return;
    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const today = getTodayKey();
    const match = fardPrayers.find(p => p.time === hhmm);
    if (match) {
        const triggerKey = `${today}_${match.name}`;
        if (State.lastAdhanTriggered === triggerKey) return;
        State.lastAdhanTriggered = triggerKey;
        playAdhanSound();
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification(`حان الآن موعد صلاة ${match.name}`, {
                body: `حيّ على الصلاة — ${State.location.name}`,
                icon: 'assets/images/logo.png'
            });
        }
    }
}

let worldMapInstance = null;
let worldMapMarker = null;
let pendingMapLocation = null;
let locationSearchTimer = null;

function getPrayerMethodLabel(method) {
    const methods = ANWAR_DATA.prayerMethods || {};
    return methods[Number(method)] || methods[3] || 'رابطة العالم الإسلامي';
}

function inferPrayerMethod(countryCode, lat, lng) {
    const cc = String(countryCode || '').toUpperCase();
    const mapByCountry = {
        EG: 5, SD: 5, LY: 5,
        SA: 4, YE: 4,
        AE: 8, BH: 8, OM: 8,
        KW: 9,
        QA: 10,
        JO: 23, PS: 23,
        MA: 21,
        DZ: 19,
        TN: 18,
        TR: 13,
        FR: 12,
        RU: 14,
        SG: 11,
        MY: 17,
        ID: 20,
        US: 2, CA: 2
    };
    if (mapByCountry[cc]) return mapByCountry[cc];
    // Geographic box fallback for Egypt & Saudi Arabia if countryCode unavailable
    if (lat >= 22.0 && lat <= 31.7 && lng >= 25.0 && lng <= 36.0) return 5;
    if (lat >= 16.0 && lat <= 32.0 && lng >= 34.5 && lng <= 55.0) return 4;
    return 3;
}

function computeDistanceKm(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const rad = (d) => d * Math.PI / 180;
    const dLat = rad(lat2 - lat1);
    const dLng = rad(lng2 - lng1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function findNearestPresetCity(lat, lng, maxKm = 25) {
    let best = null;
    let bestDist = maxKm;
    (ANWAR_DATA.cities || []).forEach(c => {
        const d = computeDistanceKm(lat, lng, c.lat, c.lng);
        if (d < bestDist) {
            bestDist = d;
            best = c;
        }
    });
    return best;
}

function formatArabicPlaceName(city, country) {
    const cleanCity = String(city || '').trim();
    const cleanCountry = String(country || '').trim();
    if (cleanCity && cleanCountry && cleanCity !== cleanCountry) return `${cleanCity}، ${cleanCountry}`;
    return cleanCity || cleanCountry || '';
}

async function reverseGeocodeCoords(lat, lng) {
    let countryCode = '';
    try {
        const bdcUrl = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=ar`;
        const res = await fetch(bdcUrl);
        if (res.ok) {
            const d = await res.json();
            countryCode = d.countryCode || '';
            const city = d.city || d.locality || d.principalSubdivision || '';
            const country = d.countryName || '';
            const formatted = formatArabicPlaceName(city, country);
            if (formatted) {
                return { name: formatted, countryCode, method: inferPrayerMethod(countryCode, lat, lng) };
            }
        }
    } catch { /* fallback below */ }

    try {
        const nomUrl = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&accept-language=ar&zoom=10`;
        const res = await fetch(nomUrl);
        if (res.ok) {
            const d = await res.json();
            const addr = d.address || {};
            countryCode = addr.country_code || '';
            const city = addr.city || addr.town || addr.village || addr.state || '';
            const country = addr.country || '';
            const formatted = formatArabicPlaceName(city, country);
            if (formatted) {
                return { name: formatted, countryCode, method: inferPrayerMethod(countryCode, lat, lng) };
            }
        }
    } catch { /* fallback below */ }

    const nearest = findNearestPresetCity(lat, lng, 35);
    if (nearest) {
        return { name: nearest.name, countryCode: '', method: nearest.method };
    }
    return {
        name: `موقع (${Number(lat).toFixed(3)}, ${Number(lng).toFixed(3)})`,
        countryCode: '',
        method: inferPrayerMethod('', lat, lng)
    };
}

function applyResolvedLocation(locObj, closeModalAfter = false) {
    const lat = Number(locObj.lat);
    const lng = Number(locObj.lng);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;

    State.location = {
        name: locObj.name || `موقع (${lat.toFixed(3)}, ${lng.toFixed(3)})`,
        lat,
        lng,
        method: Number(locObj.method) || inferPrayerMethod(locObj.countryCode, lat, lng),
        source: locObj.source || 'map',
        updatedAt: Date.now()
    };
    State.prayerCache = null;
    localStorage.setItem('anwar_location', JSON.stringify(State.location));
    localStorage.removeItem('anwar_prayerCache');
    if (typeof syncActiveProfileSnapshot === 'function') syncActiveProfileSnapshot();
    if (closeModalAfter) closeModal('locationModal');
    startPrayerCountdown();
}

function populateLocationMethodSelect(selectedMethod) {
    const sel = document.getElementById('locationMethodSelect');
    if (!sel) return;
    const methods = ANWAR_DATA.prayerMethods || {};
    sel.innerHTML = Object.entries(methods).map(([id, label]) =>
        `<option value="${id}" ${Number(id) === Number(selectedMethod) ? 'selected' : ''}>${label}</option>`
    ).join('');
}

function onLocationMethodChange(val) {
    if (!pendingMapLocation) return;
    pendingMapLocation.method = Number(val) || 3;
    updatePendingLocationPreview();
}

function setLocationStatusMsg(text, isError = false) {
    const el = document.getElementById('locationStatusMsg');
    if (!el) return;
    el.textContent = text || '';
    el.style.color = isError ? '#f87171' : 'var(--text-dim)';
}

function updatePendingLocationPreview() {
    if (!pendingMapLocation) return;
    const nameEl = document.getElementById('locPreviewName');
    const coordsEl = document.getElementById('locPreviewCoords');
    const bearing = computeQiblaBearing(pendingMapLocation.lat, pendingMapLocation.lng);
    const dist = computeDistanceToMakkah(pendingMapLocation.lat, pendingMapLocation.lng);
    if (nameEl) nameEl.textContent = `📍 ${pendingMapLocation.name}`;
    if (coordsEl) {
        coordsEl.textContent = `الإحداثيات: ${Number(pendingMapLocation.lat).toFixed(4)}, ${Number(pendingMapLocation.lng).toFixed(4)} • 🧭 القبلة: ${bearing}° (${dist.toLocaleString('ar-EG')} كم)`;
    }
    populateLocationMethodSelect(pendingMapLocation.method);
}

function initWorldLocationMap() {
    const container = document.getElementById('worldLocationMap');
    if (!container) return;

    if (typeof L === 'undefined') {
        container.innerHTML = '<div style="padding:20px; text-align:center;" class="dim">🗺️ تعذر تحميل خريطة العالم التفاعلية حالياً. يمكنك البحث عن مدينتك أو اختيارها من القائمة أدناه.</div>';
        return;
    }

    const lat = Number(pendingMapLocation?.lat ?? State.location.lat ?? 30.0444);
    const lng = Number(pendingMapLocation?.lng ?? State.location.lng ?? 31.2357);

    if (!worldMapInstance) {
        worldMapInstance = L.map('worldLocationMap', { worldCopyJump: true }).setView([lat, lng], 9);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 18,
            attribution: '&copy; OpenStreetMap'
        }).addTo(worldMapInstance);

        const pinIcon = L.divIcon({
            className: 'anwar-map-pin',
            html: '📍',
            iconSize: [28, 28],
            iconAnchor: [14, 26]
        });

        worldMapMarker = L.marker([lat, lng], { draggable: true, icon: pinIcon }).addTo(worldMapInstance);

        worldMapInstance.on('click', (e) => {
            setPendingLocationFromCoords(e.latlng.lat, e.latlng.lng, null, 'map');
        });
        worldMapMarker.on('dragend', () => {
            const p = worldMapMarker.getLatLng();
            setPendingLocationFromCoords(p.lat, p.lng, null, 'map');
        });
    } else {
        worldMapInstance.setView([lat, lng], Math.max(worldMapInstance.getZoom(), 9));
        if (worldMapMarker) worldMapMarker.setLatLng([lat, lng]);
    }

    setTimeout(() => {
        if (worldMapInstance) worldMapInstance.invalidateSize();
    }, 180);
}

async function setPendingLocationFromCoords(lat, lng, presetName = null, source = 'map', explicitMethod = null) {
    const cleanLat = Number(lat);
    const cleanLng = Number(lng);
    if (!Number.isFinite(cleanLat) || !Number.isFinite(cleanLng)) return;

    const method = explicitMethod || inferPrayerMethod('', cleanLat, cleanLng);
    pendingMapLocation = {
        name: presetName || 'جاري التعرف على اسم المكان...',
        lat: cleanLat,
        lng: cleanLng,
        method,
        source
    };
    if (worldMapMarker) worldMapMarker.setLatLng([cleanLat, cleanLng]);
    if (worldMapInstance) worldMapInstance.panTo([cleanLat, cleanLng]);
    updatePendingLocationPreview();

    if (!presetName) {
        setLocationStatusMsg('جاري جلب اسم المدينة وطريقة الحساب المناسبة...');
        const resolved = await reverseGeocodeCoords(cleanLat, cleanLng);
        // Guard against race condition if user clicked another spot
        if (pendingMapLocation && Math.abs(pendingMapLocation.lat - cleanLat) < 0.0001) {
            pendingMapLocation.name = resolved.name;
            pendingMapLocation.method = explicitMethod || resolved.method;
            updatePendingLocationPreview();
            setLocationStatusMsg('تم تحديد الموقع على الخريطة. اضغط "اعتماد هذا الموقع" للحفظ.');
        }
    } else {
        setLocationStatusMsg('اضغط "اعتماد هذا الموقع" لتحديث المواقيت والقبلة.');
    }
}

function renderPresetCitiesList(filterText = '') {
    const list = document.getElementById('cityPresetsList');
    if (!list) return;
    const q = String(filterText || '').trim().toLowerCase();
    const filtered = (ANWAR_DATA.cities || []).filter(c => !q || c.name.toLowerCase().includes(q));
    if (!filtered.length) {
        list.innerHTML = '<div class="dim" style="grid-column:1/-1; font-size:0.82rem; padding:6px;">لا توجد مدينة مطابقة في القائمة السريعة — اضغط زر "بحث" أعلاه للبحث في خريطة العالم كلها.</div>';
        return;
    }
    list.innerHTML = filtered.map(c => {
        const isActive = (pendingMapLocation?.name || State.location.name) === c.name;
        return `<button type="button" class="btn-ghost ${isActive ? 'btn-gold' : ''}" onclick="selectCity('${c.id}')" style="font-size:0.8rem; padding:8px;">${c.name}</button>`;
    }).join('');
}

function filterPresetCities(val) {
    renderPresetCitiesList(val);
    clearTimeout(locationSearchTimer);
    const trimmed = String(val || '').trim();
    const resultsBox = document.getElementById('locationSearchResults');
    if (!trimmed) {
        if (resultsBox) {
            resultsBox.style.display = 'none';
            resultsBox.innerHTML = '';
        }
        return;
    }
    if (trimmed.length >= 3) {
        locationSearchTimer = setTimeout(() => searchGlobalLocations(true), 450);
    }
}

async function searchGlobalLocations(isAutoTyping = false) {
    const input = document.getElementById('locationSearchInput');
    const resultsBox = document.getElementById('locationSearchResults');
    if (!input || !resultsBox) return;
    const q = input.value.trim();
    if (!q) {
        resultsBox.style.display = 'none';
        return;
    }

    const qLower = q.toLowerCase();
    const localMatches = (ANWAR_DATA.cities || []).filter(c => c.name.toLowerCase().includes(qLower)).map(c => ({
        name: c.name,
        lat: c.lat,
        lng: c.lng,
        method: c.method,
        tag: 'مدينة معتمدة'
    }));

    if (!isAutoTyping) setLocationStatusMsg('جاري البحث في خريطة العالم...');

    let remoteMatches = [];
    try {
        const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=6&accept-language=ar&q=${encodeURIComponent(q)}`;
        const res = await fetch(url);
        if (res.ok) {
            const items = await res.json();
            remoteMatches = (items || []).map(it => {
                const addr = it.address || {};
                const cc = addr.country_code || '';
                const shortCity = addr.city || addr.town || addr.village || addr.state || it.name || '';
                const label = formatArabicPlaceName(shortCity, addr.country) || it.display_name.split(',').slice(0, 2).join('،');
                return {
                    name: label,
                    lat: parseFloat(it.lat),
                    lng: parseFloat(it.lon),
                    method: inferPrayerMethod(cc, parseFloat(it.lat), parseFloat(it.lon)),
                    tag: 'خريطة العالم'
                };
            });
        }
    } catch { /* keep local matches if network fails */ }

    const merged = [...localMatches, ...remoteMatches.filter(r => !localMatches.some(l => l.name === r.name))].slice(0, 8);
    resultsBox.innerHTML = '';
    if (!merged.length) {
        resultsBox.style.display = 'block';
        const empty = document.createElement('div');
        empty.className = 'dim';
        empty.style.fontSize = '0.8rem';
        empty.textContent = 'لم يتم العثور على نتائج. يمكنك الضغط مباشرة على موقعك على الخريطة.';
        resultsBox.appendChild(empty);
        if (!isAutoTyping) setLocationStatusMsg('');
        return;
    }

    merged.forEach(item => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'loc-search-item';
        const titleSpan = document.createElement('span');
        titleSpan.textContent = `📍 ${item.name}`;
        const tagSpan = document.createElement('span');
        tagSpan.className = 'dim';
        tagSpan.style.fontSize = '0.72rem';
        tagSpan.textContent = item.tag;
        btn.appendChild(titleSpan);
        btn.appendChild(tagSpan);
        btn.onclick = () => {
            if (worldMapInstance) worldMapInstance.setView([item.lat, item.lng], 11);
            setPendingLocationFromCoords(item.lat, item.lng, item.name, 'map', item.method);
            resultsBox.style.display = 'none';
        };
        resultsBox.appendChild(btn);
    });
    resultsBox.style.display = 'block';
    if (!isAutoTyping) setLocationStatusMsg('');
}

function openLocationModal() {
    pendingMapLocation = { ...State.location };
    const searchInput = document.getElementById('locationSearchInput');
    const resultsBox = document.getElementById('locationSearchResults');
    if (searchInput) searchInput.value = '';
    if (resultsBox) { resultsBox.style.display = 'none'; resultsBox.innerHTML = ''; }
    setLocationStatusMsg('');
    updatePendingLocationPreview();
    renderPresetCitiesList('');
    openModal('locationModal');
    initWorldLocationMap();
}

function confirmPendingLocation() {
    if (!pendingMapLocation) return;
    applyResolvedLocation({ ...pendingMapLocation, source: pendingMapLocation.source || 'map' }, true);
}

function selectCity(cityId) {
    const city = ANWAR_DATA.cities.find(c => c.id === cityId);
    if (!city) return;
    if (worldMapInstance) worldMapInstance.setView([city.lat, city.lng], 11);
    pendingMapLocation = { name: city.name, lat: city.lat, lng: city.lng, method: city.method, source: 'city' };
    if (worldMapMarker) worldMapMarker.setLatLng([city.lat, city.lng]);
    updatePendingLocationPreview();
    applyResolvedLocation(pendingMapLocation, true);
}

async function autoDetectLocationByIp(showFeedback = false) {
    if (showFeedback) setLocationStatusMsg('🌐 جاري تحديد موقعك تلقائياً عبر الشبكة...');
    const providers = [
        async () => {
            const r = await fetch('https://ipwho.is/?lang=ar');
            if (!r.ok) return null;
            const d = await r.json();
            if (!d || d.success === false || !d.latitude || !d.longitude) return null;
            return { lat: Number(d.latitude), lng: Number(d.longitude), countryCode: d.country_code, city: d.city, country: d.country };
        },
        async () => {
            const r = await fetch('https://get.geojs.io/v1/ip/geo.json');
            if (!r.ok) return null;
            const d = await r.json();
            if (!d || !d.latitude || !d.longitude) return null;
            return { lat: Number(d.latitude), lng: Number(d.longitude), countryCode: d.country_code, city: d.city, country: d.country };
        },
        async () => {
            const r = await fetch('https://ipapi.co/json/');
            if (!r.ok) return null;
            const d = await r.json();
            if (!d || !d.latitude || !d.longitude) return null;
            return { lat: Number(d.latitude), lng: Number(d.longitude), countryCode: d.country_code, city: d.city, country: d.country_name };
        }
    ];

    for (const fetchGeo of providers) {
        try {
            const geo = await fetchGeo();
            if (!geo) continue;
            const resolved = await reverseGeocodeCoords(geo.lat, geo.lng);
            const locName = resolved.name || formatArabicPlaceName(geo.city, geo.country) || State.location.name;
            const method = inferPrayerMethod(geo.countryCode || resolved.countryCode, geo.lat, geo.lng);
            const nextLoc = { name: locName, lat: geo.lat, lng: geo.lng, method, source: 'ip' };
            if (showFeedback) {
                if (worldMapInstance) worldMapInstance.setView([geo.lat, geo.lng], 10);
                setPendingLocationFromCoords(geo.lat, geo.lng, locName, 'ip', method);
                setLocationStatusMsg(`🌐 تم التعرف على موقعك: ${locName}. اضغط "اعتماد هذا الموقع" للحفظ.`);
            } else {
                applyResolvedLocation(nextLoc, false);
            }
            return nextLoc;
        } catch { /* try next provider */ }
    }

    if (showFeedback) {
        setLocationStatusMsg('تعذر الكشف التلقائي عبر الشبكة. يمكنك تحديد موقعك على الخريطة أو البحث أعلاه.', true);
    }
    return null;
}

async function autoDetectUserLocationOnStartup() {
    const saved = safeParse('anwar_location', null);
    const hasManualPin = saved && (saved.source === 'gps' || saved.source === 'map' || saved.source === 'city');
    if (hasManualPin) return;

    // Refresh auto-detected location if default or older than 6 hours
    const isFreshAuto = saved && saved.source === 'ip' && saved.updatedAt && (Date.now() - saved.updatedAt) < 6 * 3600 * 1000;
    if (isFreshAuto) return;

    if (navigator.permissions && navigator.geolocation) {
        try {
            const perm = await navigator.permissions.query({ name: 'geolocation' });
            if (perm && perm.state === 'granted') {
                navigator.geolocation.getCurrentPosition(
                    async (pos) => {
                        const res = await reverseGeocodeCoords(pos.coords.latitude, pos.coords.longitude);
                        applyResolvedLocation({
                            name: res.name,
                            lat: pos.coords.latitude,
                            lng: pos.coords.longitude,
                            method: res.method,
                            source: 'gps'
                        }, false);
                    },
                    () => autoDetectLocationByIp(false),
                    { enableHighAccuracy: true, timeout: 8000, maximumAge: 120000 }
                );
                return;
            }
        } catch { /* permissions API unsupported -> proceed to IP detection */ }
    }

    autoDetectLocationByIp(false);
}

function detectUserLocation() {
    if (!navigator.geolocation) {
        setLocationStatusMsg('المتصفح لا يدعم GPS. جاري المحاولة عبر الشبكة...');
        autoDetectLocationByIp(true);
        return;
    }
    setLocationStatusMsg('📡 جاري تحديد موقعك بدقة عبر GPS...');
    navigator.geolocation.getCurrentPosition(
        async (pos) => {
            const lat = pos.coords.latitude;
            const lng = pos.coords.longitude;
            const resolved = await reverseGeocodeCoords(lat, lng);
            const locObj = { name: resolved.name, lat, lng, method: resolved.method, source: 'gps' };
            if (worldMapInstance) worldMapInstance.setView([lat, lng], 12);
            pendingMapLocation = locObj;
            if (worldMapMarker) worldMapMarker.setLatLng([lat, lng]);
            updatePendingLocationPreview();
            applyResolvedLocation(locObj, true);
        },
        async () => {
            setLocationStatusMsg('تعذر تفعيل GPS أو تم رفض الإذن. جاري الكشف التلقائي بالشبكة...');
            const ipRes = await autoDetectLocationByIp(true);
            if (!ipRes) {
                setLocationStatusMsg('يمكنك اختيار موقعك مباشرة بالضغط على الخريطة أو البحث باسم المدينة.', true);
            }
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
}


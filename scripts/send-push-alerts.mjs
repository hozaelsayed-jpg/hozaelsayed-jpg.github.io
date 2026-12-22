/**
 * Anwar Al-Furqan — Zero-Cost Background Web Push Dispatcher (GitHub Actions + Firebase FCM v1)
 * Runs using Node built-ins only (no npm install required).
 * Expects FIREBASE_SERVICE_ACCOUNT env var containing Firebase Service Account JSON.
 */
import crypto from 'node:crypto';

const saRaw = process.env.FIREBASE_SERVICE_ACCOUNT;
if (!saRaw) {
  console.log('FIREBASE_SERVICE_ACCOUNT secret not configured; skipping.');
  process.exit(0);
}

const sa = JSON.parse(saRaw);
const projectId = sa.project_id;

function base64url(input) {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

async function getGoogleAccessToken() {
  const now = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = base64url(JSON.stringify({
    iss: sa.client_email,
    scope: 'https://www.googleapis.com/auth/datastore https://www.googleapis.com/auth/firebase.messaging',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600
  }));
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(`${header}.${claim}`);
  const sig = base64url(signer.sign(sa.private_key));
  const jwt = `${header}.${claim}.${sig}`;

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=${encodeURIComponent(jwt)}`
  });
  const json = await res.json();
  if (!json.access_token) throw new Error('OAuth token error: ' + JSON.stringify(json));
  return json.access_token;
}

function getLocalClock(timeZone) {
  const now = new Date();
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone: timeZone || 'Africa/Cairo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
  const parts = Object.fromEntries(fmt.formatToParts(now).map(p => [p.type, p.value]));
  const dateKey = `${parts.year}-${parts.month}-${parts.day}`;
  const mins = (Number(parts.hour) % 24) * 60 + Number(parts.minute);
  return { dateKey, mins };
}

function fromFirestoreField(val) {
  if (!val) return undefined;
  if ('stringValue' in val) return val.stringValue;
  if ('booleanValue' in val) return val.booleanValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return Number(val.doubleValue);
  if ('nullValue' in val) return null;
  if ('mapValue' in val) {
    const out = {};
    for (const [k, v] of Object.entries(val.mapValue.fields || {})) out[k] = fromFirestoreField(v);
    return out;
  }
  return undefined;
}

function toMins(hhmm) {
  const [h, m] = String(hhmm || '').split(' ')[0].split(':').map(Number);
  return Number.isFinite(h) && Number.isFinite(m) ? (h * 60 + m) : -999;
}

async function fetchSubscribers(accessToken) {
  const all = [];
  let pageToken = '';
  do {
    const qs = pageToken ? `?pageSize=200&pageToken=${encodeURIComponent(pageToken)}` : '?pageSize=200';
    const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/push_subscribers${qs}`;
    const res = await fetch(url, { headers: { Authorization: `Bearer ${accessToken}` } });
    const json = await res.json();
    if (!res.ok) throw new Error('Firestore list error: ' + JSON.stringify(json));
    if (Array.isArray(json.documents)) all.push(...json.documents);
    pageToken = json.nextPageToken || '';
  } while (pageToken);
  return all;
}

async function patchLastPush(accessToken, docName, key) {
  const url = `https://firestore.googleapis.com/v1/${docName}?updateMask.fieldPaths=lastSentKey`;
  await fetch(url, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields: { lastSentKey: { stringValue: key } } })
  }).catch(() => {});
}

async function deleteSubscriber(accessToken, docName) {
  await fetch(`https://firestore.googleapis.com/v1/${docName}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${accessToken}` }
  }).catch(() => {});
}

async function sendFcm(accessToken, token, title, body, hash) {
  const url = `https://fcm.googleapis.com/v1/projects/${projectId}/messages:send`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: {
        token,
        notification: { title, body },
        webpush: {
          fcm_options: { link: `https://anwar-al-furqan.surge.sh/${hash}` },
          notification: { icon: 'https://anwar-al-furqan.surge.sh/assets/images/logo.png', dir: 'rtl', lang: 'ar' }
        },
        data: { url: `./${hash}` }
      }
    })
  });
  if (res.ok) return { ok: true, unregistered: false };
  const errText = await res.text().catch(() => '');
  const unregistered = res.status === 404 || errText.includes('UNREGISTERED');
  return { ok: false, unregistered, errText };
}

const prayerCache = new Map();
async function getTimings(dateKey, lat, lng, method) {
  const key = `${dateKey}_${lat.toFixed(2)}_${lng.toFixed(2)}_${method}`;
  if (prayerCache.has(key)) return prayerCache.get(key);
  const [y, m, d] = dateKey.split('-');
  const res = await fetch(`https://api.aladhan.com/v1/timings/${d}-${m}-${y}?latitude=${lat}&longitude=${lng}&method=${method}`);
  const json = await res.json();
  const timings = json?.data?.timings || null;
  if (timings) prayerCache.set(key, timings);
  return timings;
}

(async () => {
  const accessToken = await getGoogleAccessToken();
  const docs = await fetchSubscribers(accessToken);
  let sentCount = 0;
  let prunedCount = 0;

  for (const doc of docs) {
    const f = doc.fields || {};
    const token = fromFirestoreField(f.token);
    if (!token) continue;
    const adhanEnabled = Boolean(fromFirestoreField(f.adhanEnabled));
    const azkarEnabled = Boolean(fromFirestoreField(f.azkarAlertsEnabled));
    if (!adhanEnabled && !azkarEnabled) continue;

    const tz = fromFirestoreField(f.timezone) || 'Africa/Cairo';
    const loc = fromFirestoreField(f.location) || { lat: 30.0444, lng: 31.2357, method: 5, name: 'القاهرة' };
    const { dateKey, mins } = getLocalClock(tz);
    const timings = await getTimings(dateKey, Number(loc.lat || 30.0444), Number(loc.lng || 31.2357), Number(loc.method || 5));
    if (!timings) continue;

    const lastSentKey = fromFirestoreField(f.lastSentKey) || '';
    const alerts = [];

    if (adhanEnabled) {
      for (const [k, label] of [['Fajr', 'الفجر'], ['Dhuhr', 'الظهر'], ['Asr', 'العصر'], ['Maghrib', 'المغرب'], ['Isha', 'العشاء']]) {
        const pm = toMins(timings[k]);
        if (mins >= pm && mins - pm < 12) {
          alerts.push({ key: `${dateKey}_adhan_${k}`, title: `🕌 حان الآن موعد صلاة ${label}`, body: `حيّ على الصلاة — ${loc.name || ''}`, hash: '#home' });
        }
      }
    }

    if (azkarEnabled) {
      const fajrM = toMins(timings.Fajr);
      const asrM = toMins(timings.Asr);
      if (mins >= fajrM + 15 && mins < fajrM + 30) {
        alerts.push({ key: `${dateKey}_azkar_morning`, title: '🌅 أذكار الصباح', body: 'ابدأ يومك بحفظ الله وذكره من حصن المسلم.', hash: '#azkar' });
      }
      if (mins >= asrM + 15 && mins < asrM + 30) {
        alerts.push({ key: `${dateKey}_azkar_evening`, title: '🌇 أذكار المساء', body: 'لا تنس ورد أذكار المساء اليومي.', hash: '#azkar' });
      }
    }

    for (const a of alerts) {
      if (lastSentKey === a.key) continue;
      const result = await sendFcm(accessToken, token, a.title, a.body, a.hash);
      if (result.ok) {
        await patchLastPush(accessToken, doc.name, a.key);
        sentCount++;
        break;
      } else if (result.unregistered) {
        await deleteSubscriber(accessToken, doc.name);
        prunedCount++;
        break;
      }
    }
  }
  console.log(`Processed ${docs.length} subscribers, sent ${sentCount} push alert(s), pruned ${prunedCount} stale token(s).`);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});

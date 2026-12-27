// Last.fm scrobbling. You use your own Last.fm API account (key + shared secret, made at
// last.fm/api/account/create), so nothing goes through anyone else's server.
// The rules match Last.fm's: "now playing" when a song starts, and a scrobble once you've heard
// half of it (or 4 minutes), for songs longer than 30 seconds. Scrobbles wait in a queue when
// you're offline and go out (up to 50 at a time) when you're back.
// The desktop app does the same (main.py: LastFm).

const KEY = 'kurukuru-lastfm';
const QUEUE = 'kurukuru-lastfm-queue';
const API = () => localStorage.getItem('kurukuru-lastfm-api') || 'https://ws.audioscrobbler.com/2.0/';
const AUTH = () => localStorage.getItem('kurukuru-lastfm-auth') || 'https://www.last.fm/api/auth/';

let cfg = {};
try { cfg = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { cfg = {}; }
const save = () => localStorage.setItem(KEY, JSON.stringify(cfg));
let queue = [];
try { queue = JSON.parse(localStorage.getItem(QUEUE) || '[]'); } catch { queue = []; }
const saveQueue = () => localStorage.setItem(QUEUE, JSON.stringify(queue.slice(-2000)));

export const lastfm = {
  get connected() { return !!(cfg.key && cfg.secret && cfg.session); },
  get user() { return cfg.user || ''; },
  get key() { return cfg.key || ''; },
  get enabled() { return cfg.enabled !== false; },
  set enabled(on) { cfg.enabled = !!on; save(); },
  get waiting() { return queue.length; },
  get lastError() { return cfg.lastError || ''; },
  get lastSent() { return cfg.lastSent || 0; },
  get lastNowPlaying() { return cfg.lastNp || null; },     // { at, title, ok, error }
};

// ---------------------------------------------------------------- md5 (for request signatures)
export function md5(text) {
  const bytes = new TextEncoder().encode(text);
  const n = ((bytes.length + 8) >>> 6) + 1, words = new Uint32Array(n * 16);
  for (let i = 0; i < bytes.length; i++) words[i >> 2] |= bytes[i] << ((i % 4) * 8);
  words[bytes.length >> 2] |= 0x80 << ((bytes.length % 4) * 8);
  words[n * 16 - 2] = (bytes.length * 8) >>> 0;
  words[n * 16 - 1] = Math.floor(bytes.length / 0x20000000);
  const S = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21];
  const K = Array.from({ length: 64 }, (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 2 ** 32) >>> 0);
  let a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476;
  for (let off = 0; off < words.length; off += 16) {
    let a = a0, b = b0, c = c0, d = d0;
    for (let i = 0; i < 64; i++) {
      let f, g;
      if (i < 16) { f = (b & c) | (~b & d); g = i; }
      else if (i < 32) { f = (d & b) | (~d & c); g = (5 * i + 1) % 16; }
      else if (i < 48) { f = b ^ c ^ d; g = (3 * i + 5) % 16; }
      else { f = c ^ (b | ~d); g = (7 * i) % 16; }
      const s = S[(i >> 4) * 4 + (i % 4)];
      const t = (a + f + K[i] + words[off + g]) >>> 0;
      a = d; d = c; c = b;
      b = (b + ((t << s) | (t >>> (32 - s)))) >>> 0;
    }
    a0 = (a0 + a) >>> 0; b0 = (b0 + b) >>> 0; c0 = (c0 + c) >>> 0; d0 = (d0 + d) >>> 0;
  }
  return [a0, b0, c0, d0].map(w => [0, 8, 16, 24].map(sh => ((w >>> sh) & 255).toString(16).padStart(2, '0')).join('')).join('');
}

function signed(params) {
  const p = { ...params, api_key: cfg.key };
  const base = Object.keys(p).filter(k => k !== 'format' && k !== 'callback').sort().map(k => k + p[k]).join('');
  p.api_sig = md5(base + cfg.secret);
  p.format = 'json';
  return p;
}

async function call(params, post = false) {
  const p = signed(params);
  const body = new URLSearchParams(p);
  const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 20000);
  try {
    const res = post ? await fetch(API(), { method: 'POST', body, signal: ctrl.signal })
                     : await fetch(API() + '?' + body, { signal: ctrl.signal });
    const data = await res.json().catch(() => ({}));
    if (data.error) { const e = new Error(data.message || `Last.fm error ${data.error}`); e.code = data.error; throw e; }
    if (!res.ok) { const e = new Error(`Last.fm answered ${res.status}`); e.code = res.status; throw e; }
    return data;
  } finally { clearTimeout(timer); }
}

// ---------------------------------------------------------------- connecting
// 1. CONNECT: remember the key and secret, and get a one-time token from Last.fm.
// 2. You open the Last.fm page (a link you tap, so iPhone doesn't block it) and allow Kurukuru.
// 3. DONE: trade the token for a session that lasts until you disconnect.
// (No redirect back to the app: that's unreliable for Home Screen apps on iPhone.)
export async function startConnect(key, secret) {
  cfg = { key: key.trim(), secret: secret.trim(), enabled: true };
  const data = await call({ method: 'auth.getToken' });
  cfg.pendingToken = data.token; cfg.pendingAt = Date.now();
  save();
  return `${AUTH()}?api_key=${encodeURIComponent(cfg.key)}&token=${encodeURIComponent(data.token)}`;
}
export const pendingConnect = () => !!(cfg.pendingToken && !cfg.session && Date.now() - (cfg.pendingAt || 0) < 55 * 60 * 1000);
export function authUrl() { return pendingConnect() ? `${AUTH()}?api_key=${encodeURIComponent(cfg.key)}&token=${encodeURIComponent(cfg.pendingToken)}` : ''; }
export async function finishConnect() {
  if (!pendingConnect()) return null;
  try {
    const data = await call({ method: 'auth.getSession', token: cfg.pendingToken });
    cfg.session = data.session.key; cfg.user = data.session.name; cfg.lastError = '';
    delete cfg.pendingToken; delete cfg.pendingAt;
    save();
    return cfg.user;
  } catch (e) {
    if (e.code === 14) { const n = new Error('Last.fm hasn’t been told yes yet: open the Last.fm page, tap “Yes, allow access”, then come back.'); n.code = 14; throw n; }
    throw e;
  }
}
export function cancelConnect() { delete cfg.pendingToken; delete cfg.pendingAt; save(); }
export function disconnect() { cfg = { key: cfg.key, secret: cfg.secret }; save(); }

// ---------------------------------------------------------------- now playing + scrobbling
const fields = t => {
  const o = { artist: t.artist || 'Unknown Artist', track: t.title || 'Untitled' };
  if (t.album) o.album = t.album;
  if (t.albumArtist && t.albumArtist !== o.artist) o.albumArtist = t.albumArtist;
  if (t.duration) o.duration = String(Math.round(t.duration));
  if (t.number) o.trackNumber = String(t.number);
  return o;
};

export async function nowPlaying(track) {
  if (!lastfm.connected || !lastfm.enabled) return;
  try {
    await call({ method: 'track.updateNowPlaying', sk: cfg.session, ...fields(track) }, true);
    cfg.lastNp = { at: Date.now(), title: track.title, ok: true }; cfg.lastError = ''; save();
  } catch (e) { note(e); cfg.lastNp = { at: Date.now(), title: track.title, ok: false, error: cfg.lastError || e.message }; save(); }
}

// startedAt: when the song started playing (ms). Songs of 30 seconds or less don't count.
export function scrobble(track, startedAt) {
  if (!lastfm.connected || !lastfm.enabled) return;
  if (track.duration && track.duration <= 30) return;
  queue.push({ ...fields(track), timestamp: String(Math.floor(startedAt / 1000)) });
  saveQueue();
  flush();
}

let flushing = null;
export function flush() {
  if (flushing || !queue.length || !lastfm.connected || !lastfm.enabled) return flushing;
  flushing = (async () => {
    try {
      // Last.fm ignores scrobbles older than two weeks; don't keep trying those
      const cutoff = Date.now() / 1000 - 13.5 * 86400;
      queue = queue.filter(s => +s.timestamp > cutoff); saveQueue();
      while (queue.length) {
        const batch = queue.slice(0, 50), params = { method: 'track.scrobble', sk: cfg.session };
        batch.forEach((s, i) => { for (const [k, v] of Object.entries(s)) params[`${k}[${i}]`] = v; });
        await call(params, true);
        queue = queue.slice(batch.length); saveQueue();
        cfg.lastSent = Date.now(); cfg.lastError = ''; save();
      }
    } catch (e) { note(e); }
    finally { flushing = null; }
  })();
  return flushing;
}

function note(e) {
  // 9 = the session was revoked on Last.fm's side: you'll need to connect again
  console.warn('Last.fm:', e.code, e.message);
  if (e.code === 9 || e.code === 14) { cfg.session = ''; cfg.lastError = 'Last.fm disconnected this app: connect again in Settings.'; }
  else if (e.name === 'AbortError' || e instanceof TypeError) cfg.lastError = 'Can’t reach Last.fm right now; scrobbles will wait.';
  else if (e.code >= 500 || [11, 16, 29].includes(e.code)) cfg.lastError = 'Last.fm is busy or having trouble right now; scrobbles will wait.';
  else cfg.lastError = e.message;
  save();
}

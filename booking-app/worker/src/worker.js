// MantaAlam bookings: one Cloudflare Worker + one D1 database (binding name: DB).
// - POST /api/book        public: the site's booking form sends a request here
// - /                     the team app (install it on the phone, get a push alert per booking)
// - /test                 a test copy of the site's booking form (not linked anywhere)
// Everything else is under /api and needs a staff login.
import { ASSETS } from "./assets.js";

const ALLOWED_ORIGINS = [
  "https://mantaalam.com",
  "https://www.mantaalam.com",
];
const SNORKEL_MAX = 15;
const STATUSES = ["new", "confirmed", "cancelled"];
const SESSION_DAYS = 60;

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ref TEXT, created_at INTEGER, status TEXT DEFAULT 'new',
    trip_id TEXT, trip TEXT, date TEXT, name TEXT, phone TEXT, hotel TEXT, room TEXT,
    adults INTEGER, kids INTEGER, infants INTEGER, swim TEXT, note TEXT, total TEXT,
    lang TEXT, page TEXT, ip_hash TEXT, updated_by TEXT, updated_at INTEGER)`,
  `CREATE INDEX IF NOT EXISTS bookings_date ON bookings(date)`,
  `CREATE TABLE IF NOT EXISTS staff (
    id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT UNIQUE COLLATE NOCASE,
    role TEXT, salt TEXT, pin_hash TEXT, fails INTEGER DEFAULT 0, locked_until INTEGER DEFAULT 0,
    created_at INTEGER)`,
  `CREATE TABLE IF NOT EXISTS sessions (token_hash TEXT PRIMARY KEY, staff_id INTEGER, expires INTEGER)`,
  `CREATE TABLE IF NOT EXISTS subs (endpoint TEXT PRIMARY KEY, staff_id INTEGER, p256dh TEXT, auth TEXT, created_at INTEGER)`,
  `CREATE TABLE IF NOT EXISTS settings (k TEXT PRIMARY KEY, v TEXT)`,
];

let schemaReady = false;
async function ensureSchema(env) {
  if (schemaReady) return;
  if (!env.DB) throw new HttpError(500, "no_db");
  await env.DB.batch(SCHEMA.map((s) => env.DB.prepare(s)));
  schemaReady = true;
}

class HttpError extends Error {
  constructor(status, code) { super(code); this.status = status; this.code = code; }
}

// ---------- small helpers ----------
const enc = new TextEncoder();
function b64u(buf) {
  const b = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let s = "";
  for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function unb64u(str) {
  const s = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
function concat(...arrs) {
  const len = arrs.reduce((n, a) => n + a.length, 0);
  const out = new Uint8Array(len);
  let o = 0;
  for (const a of arrs) { out.set(a, o); o += a.length; }
  return out;
}
async function sha256hex(s) {
  const h = await crypto.subtle.digest("SHA-256", enc.encode(s));
  return [...new Uint8Array(h)].map((x) => x.toString(16).padStart(2, "0")).join("");
}
function randomToken(n = 32) { return b64u(crypto.getRandomValues(new Uint8Array(n))); }
function str(v, max) { return typeof v === "string" ? v.trim().slice(0, max) : ""; }
function int(v, min, max) {
  const n = parseInt(v, 10);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}
function now() { return Date.now(); }

function corsHeaders(req, env) {
  const origin = req.headers.get("Origin") || "";
  const self = new URL(req.url).origin;
  const extra = (env.EXTRA_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
  const ok = origin === self || ALLOWED_ORIGINS.includes(origin) || extra.includes(origin);
  return ok ? {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type,Authorization",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  } : { "Vary": "Origin" };
}
function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...headers },
  });
}
async function body(req) {
  try { return await req.json(); } catch { throw new HttpError(400, "bad_json"); }
}

// ---------- PIN hashing ----------
async function hashPin(pin, salt) {
  const key = await crypto.subtle.importKey("raw", enc.encode(pin), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: enc.encode(salt), iterations: 10000 }, key, 256);
  return b64u(bits);
}
function validPin(pin) { return typeof pin === "string" && /^\d{4,8}$/.test(pin); }

// ---------- sessions ----------
async function createSession(env, staffId) {
  const token = randomToken();
  await env.DB.prepare("INSERT INTO sessions (token_hash, staff_id, expires) VALUES (?,?,?)")
    .bind(await sha256hex(token), staffId, now() + SESSION_DAYS * 864e5).run();
  return token;
}
async function auth(req, env) {
  const h = req.headers.get("Authorization") || "";
  const token = h.startsWith("Bearer ") ? h.slice(7) : "";
  if (!token) throw new HttpError(401, "login");
  const row = await env.DB.prepare(
    "SELECT s.staff_id, s.expires, st.name, st.role FROM sessions s JOIN staff st ON st.id = s.staff_id WHERE s.token_hash = ?")
    .bind(await sha256hex(token)).first();
  if (!row || row.expires < now()) throw new HttpError(401, "login");
  return { id: row.staff_id, name: row.name, role: row.role, tokenHash: await sha256hex(token) };
}
function ownerOnly(me) { if (me.role !== "owner") throw new HttpError(403, "owner_only"); }

// ---------- Web Push (VAPID + aes128gcm, RFC 8291/8292) ----------
async function vapidKeys(env) {
  const row = await env.DB.prepare("SELECT v FROM settings WHERE k = 'vapid'").first();
  if (row) return JSON.parse(row.v);
  const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
  const priv = await crypto.subtle.exportKey("jwk", kp.privateKey);
  const pub = b64u(await crypto.subtle.exportKey("raw", kp.publicKey));
  const keys = { priv, pub };
  await env.DB.prepare("INSERT OR IGNORE INTO settings (k, v) VALUES ('vapid', ?)").bind(JSON.stringify(keys)).run();
  const again = await env.DB.prepare("SELECT v FROM settings WHERE k = 'vapid'").first();
  return JSON.parse(again.v);
}
export async function vapidAuthHeader(endpoint, keys) {
  const aud = new URL(endpoint).origin;
  const header = b64u(enc.encode(JSON.stringify({ typ: "JWT", alg: "ES256" })));
  const claims = b64u(enc.encode(JSON.stringify({
    aud, exp: Math.floor(now() / 1000) + 12 * 3600, sub: "https://mantaalam.com",
  })));
  const key = await crypto.subtle.importKey("jwk", keys.priv, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, enc.encode(header + "." + claims));
  return `vapid t=${header}.${claims}.${b64u(sig)}, k=${keys.pub}`;
}
async function hkdf(salt, ikm, info, bytes) {
  const key = await crypto.subtle.importKey("raw", ikm, "HKDF", false, ["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt, info }, key, bytes * 8));
}
export async function encryptPayload(payload, p256dhB64, authB64, opts = {}) {
  const uaPublic = unb64u(p256dhB64);
  const authSecret = unb64u(authB64);
  const asKeys = opts.asKeys || await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]);
  const asPublic = new Uint8Array(await crypto.subtle.exportKey("raw", asKeys.publicKey));
  const uaKey = await crypto.subtle.importKey("raw", uaPublic, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const ecdh = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: uaKey }, asKeys.privateKey, 256));
  const salt = opts.salt || crypto.getRandomValues(new Uint8Array(16));
  const keyInfo = concat(enc.encode("WebPush: info\0"), uaPublic, asPublic);
  const ikm = await hkdf(authSecret, ecdh, keyInfo, 32);
  const cek = await hkdf(salt, ikm, enc.encode("Content-Encoding: aes128gcm\0"), 16);
  const nonce = await hkdf(salt, ikm, enc.encode("Content-Encoding: nonce\0"), 12);
  const aesKey = await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["encrypt"]);
  const plain = concat(enc.encode(payload), new Uint8Array([2]));
  const cipher = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, aesKey, plain));
  const rs = new Uint8Array([0, 0, 16, 0]); // 4096
  return concat(salt, rs, new Uint8Array([asPublic.length]), asPublic, cipher);
}
async function pushAll(env, message) {
  const subs = (await env.DB.prepare("SELECT endpoint, p256dh, auth FROM subs").all()).results || [];
  if (!subs.length) return { sent: 0, failed: 0 };
  const keys = await vapidKeys(env);
  const payload = JSON.stringify(message);
  let sent = 0, failed = 0;
  await Promise.all(subs.map(async (s) => {
    try {
      const res = await fetch(s.endpoint, {
        method: "POST",
        headers: {
          "Authorization": await vapidAuthHeader(s.endpoint, keys),
          "TTL": "86400",
          "Urgency": "high",
          "Content-Encoding": "aes128gcm",
          "Content-Type": "application/octet-stream",
        },
        body: await encryptPayload(payload, s.p256dh, s.auth),
      });
      if (res.status === 404 || res.status === 410) {
        await env.DB.prepare("DELETE FROM subs WHERE endpoint = ?").bind(s.endpoint).run();
        failed++;
      } else if (res.ok) sent++;
      else failed++;
    } catch { failed++; }
  }));
  return { sent, failed };
}

// ---------- bookings ----------
function cleanBooking(b) {
  const date = str(b.date, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new HttpError(400, "date");
  const name = str(b.name, 60);
  const phone = str(b.phone, 25);
  const hotel = str(b.hotel, 80);
  if (!name) throw new HttpError(400, "name");
  if (!hotel) throw new HttpError(400, "hotel");
  if (!/^\+?[0-9 ()\-]{6,25}$/.test(phone)) throw new HttpError(400, "phone");
  return {
    ref: str(b.ref, 20) || "MA-" + randomToken(3).toUpperCase(),
    trip_id: str(b.trip_id, 30) || "other",
    trip: str(b.trip, 100) || "Trip",
    date, name, phone, hotel,
    room: str(b.room, 10),
    adults: int(b.adults, 1, 40),
    kids: int(b.kids, 0, 20),
    infants: int(b.infants, 0, 20),
    swim: str(b.swim, 20),
    note: str(b.note, 300),
    total: str(b.total, 40),
    lang: str(b.lang, 5).toLowerCase(),
    page: str(b.page, 200),
  };
}
const FLAGS = { en: "🇬🇧", de: "🇩🇪", pl: "🇵🇱", it: "🇮🇹", cs: "🇨🇿", fr: "🇫🇷", nl: "🇳🇱", ru: "🇷🇺", uk: "🇺🇦" };
const AR_MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
function arDate(d) { const p = d.split("-"); return `${+p[2]} ${AR_MONTHS[+p[1] - 1]}`; }

async function createBooking(req, env) {
  const b = await body(req);
  if (b.website) return { response: json({ ok: true, ref: "MA-OK" }), push: Promise.resolve() }; // honeypot: bots fill hidden fields
  const bk = cleanBooking(b);
  const ip = req.headers.get("CF-Connecting-IP") || "";
  const ipHash = (await sha256hex("ma:" + ip)).slice(0, 24);
  const recent = await env.DB.prepare("SELECT COUNT(*) AS n FROM bookings WHERE ip_hash = ? AND created_at > ?")
    .bind(ipHash, now() - 3600e3).first();
  if (recent && recent.n >= 8) throw new HttpError(429, "too_many");
  const r = await env.DB.prepare(`INSERT INTO bookings
    (ref, created_at, status, trip_id, trip, date, name, phone, hotel, room, adults, kids, infants, swim, note, total, lang, page, ip_hash)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`)
    .bind(bk.ref, now(), "new", bk.trip_id, bk.trip, bk.date, bk.name, bk.phone, bk.hotel, bk.room,
      bk.adults, bk.kids, bk.infants, bk.swim, bk.note, bk.total, bk.lang, bk.page, ipHash).run();
  const id = r.meta && r.meta.last_row_id;
  const people = bk.adults + bk.kids + bk.infants;
  const msg = {
    title: `🐢 حجز جديد: ${bk.trip}`.slice(0, 90),
    body: `${arDate(bk.date)} · ${people} ${people === 1 ? "فرد" : "أفراد"} · ${bk.name} ${FLAGS[bk.lang] || ""}\n🏨 ${bk.hotel}`,
    id,
  };
  const push = pushAll(env, msg);
  return { response: json({ ok: true, ref: bk.ref, id }), push };
}

async function listBookings(req, env) {
  const url = new URL(req.url);
  const view = url.searchParams.get("view") || "upcoming";
  const today = new Date(now() + 2 * 3600e3).toISOString().slice(0, 10); // Cairo
  let q;
  if (view === "all") q = env.DB.prepare("SELECT * FROM bookings ORDER BY date DESC, id DESC LIMIT 300");
  else if (view === "past") q = env.DB.prepare("SELECT * FROM bookings WHERE date < ? ORDER BY date DESC, id DESC LIMIT 300").bind(today);
  else q = env.DB.prepare("SELECT * FROM bookings WHERE date >= ? ORDER BY date ASC, id ASC LIMIT 500").bind(today);
  const rows = (await q.all()).results || [];
  rows.forEach((r) => { delete r.ip_hash; });
  const newCount = await env.DB.prepare("SELECT COUNT(*) AS n FROM bookings WHERE status = 'new'").first();
  return json({ bookings: rows, today, snorkelMax: SNORKEL_MAX, newCount: newCount ? newCount.n : 0 });
}

async function setStatus(req, env, me, id) {
  const b = await body(req);
  if (!STATUSES.includes(b.status)) throw new HttpError(400, "status");
  const r = await env.DB.prepare("UPDATE bookings SET status = ?, updated_by = ?, updated_at = ? WHERE id = ?")
    .bind(b.status, me.name, now(), id).run();
  if (!r.meta || !r.meta.changes) throw new HttpError(404, "not_found");
  return json({ ok: true });
}

// ---------- staff ----------
async function staffCount(env) {
  const r = await env.DB.prepare("SELECT COUNT(*) AS n FROM staff").first();
  return r ? r.n : 0;
}
async function addStaff(env, name, pin, role) {
  name = str(name, 30);
  if (!name) throw new HttpError(400, "name");
  if (!validPin(pin)) throw new HttpError(400, "pin");
  const salt = randomToken(12);
  try {
    const r = await env.DB.prepare("INSERT INTO staff (name, role, salt, pin_hash, created_at) VALUES (?,?,?,?,?)")
      .bind(name, role, salt, await hashPin(pin, salt), now()).run();
    return r.meta.last_row_id;
  } catch (e) {
    if (String(e).includes("UNIQUE")) throw new HttpError(409, "name_taken");
    throw e;
  }
}
async function login(req, env) {
  const b = await body(req);
  const name = str(b.name, 30);
  const st = await env.DB.prepare("SELECT * FROM staff WHERE name = ?").bind(name).first();
  if (!st) throw new HttpError(401, "wrong");
  if (st.locked_until > now()) throw new HttpError(429, "locked");
  const ok = validPin(b.pin) && (await hashPin(b.pin, st.salt)) === st.pin_hash;
  if (!ok) {
    const fails = st.fails + 1;
    await env.DB.prepare("UPDATE staff SET fails = ?, locked_until = ? WHERE id = ?")
      .bind(fails >= 5 ? 0 : fails, fails >= 5 ? now() + 15 * 60e3 : 0, st.id).run();
    throw new HttpError(401, "wrong");
  }
  await env.DB.prepare("UPDATE staff SET fails = 0 WHERE id = ?").bind(st.id).run();
  return json({ token: await createSession(env, st.id), name: st.name, role: st.role });
}

// ---------- router ----------
async function api(req, env, ctx, path) {
  const method = req.method;
  if (path === "/api/book" && method === "POST") {
    const { response, push } = await createBooking(req, env);
    ctx.waitUntil(push);
    return response;
  }
  if (path === "/api/status" && method === "GET") {
    return json({ setup: (await staffCount(env)) === 0 });
  }
  if (path === "/api/setup" && method === "POST") {
    if ((await staffCount(env)) > 0) throw new HttpError(403, "already_setup");
    const b = await body(req);
    const id = await addStaff(env, b.name, b.pin, "owner");
    return json({ token: await createSession(env, id), name: str(b.name, 30), role: "owner" });
  }
  if (path === "/api/login" && method === "POST") return login(req, env);
  if (path === "/api/vapid" && method === "GET") return json({ key: (await vapidKeys(env)).pub });

  const me = await auth(req, env);
  if (path === "/api/me" && method === "GET") return json({ name: me.name, role: me.role });
  if (path === "/api/logout" && method === "POST") {
    await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(me.tokenHash).run();
    return json({ ok: true });
  }
  if (path === "/api/bookings" && method === "GET") return listBookings(req, env);
  let m = path.match(/^\/api\/bookings\/(\d+)\/status$/);
  if (m && method === "POST") return setStatus(req, env, me, +m[1]);
  m = path.match(/^\/api\/bookings\/(\d+)\/delete$/);
  if (m && method === "POST") {
    ownerOnly(me);
    const r = await env.DB.prepare("DELETE FROM bookings WHERE id = ?").bind(+m[1]).run();
    if (!r.meta || !r.meta.changes) throw new HttpError(404, "not_found");
    return json({ ok: true });
  }
  if (path === "/api/subscribe" && method === "POST") {
    const b = await body(req);
    const s = b.subscription || {};
    const endpoint = str(s.endpoint, 1000);
    if (!/^https:\/\//.test(endpoint) || !s.keys || !s.keys.p256dh || !s.keys.auth) throw new HttpError(400, "subscription");
    await env.DB.prepare("INSERT OR REPLACE INTO subs (endpoint, staff_id, p256dh, auth, created_at) VALUES (?,?,?,?,?)")
      .bind(endpoint, me.id, str(s.keys.p256dh, 200), str(s.keys.auth, 100), now()).run();
    return json({ ok: true });
  }
  if (path === "/api/test-push" && method === "POST") {
    const r = await pushAll(env, { title: "🔔 تجربة إشعار MantaAlam", body: `الإشعارات شغالة يا ${me.name} ✅`, id: 0 });
    return json(r);
  }
  if (path === "/api/staff" && method === "GET") {
    ownerOnly(me);
    const rows = (await env.DB.prepare(
      "SELECT st.id, st.name, st.role, (SELECT COUNT(*) FROM subs WHERE staff_id = st.id) AS devices FROM staff st ORDER BY st.id").all()).results;
    return json({ staff: rows });
  }
  if (path === "/api/staff" && method === "POST") {
    ownerOnly(me);
    const b = await body(req);
    await addStaff(env, b.name, b.pin, b.role === "owner" ? "owner" : "guide");
    return json({ ok: true });
  }
  m = path.match(/^\/api\/staff\/(\d+)\/delete$/);
  if (m && method === "POST") {
    ownerOnly(me);
    if (+m[1] === me.id) throw new HttpError(400, "self");
    await env.DB.batch([
      env.DB.prepare("DELETE FROM sessions WHERE staff_id = ?").bind(+m[1]),
      env.DB.prepare("DELETE FROM subs WHERE staff_id = ?").bind(+m[1]),
      env.DB.prepare("DELETE FROM staff WHERE id = ?").bind(+m[1]),
    ]);
    return json({ ok: true });
  }
  throw new HttpError(404, "not_found");
}

function asset(path, origin) {
  if (path === "/" || path === "/index.html") path = "/index.html";
  const a = ASSETS[path];
  if (!a) return null;
  const bodyData = a.b64 ? unb64u(a.b64) : a.text.split("__ORIGIN__").join(origin);
  const headers = {
    "Content-Type": a.type,
    "Cache-Control": path === "/sw.js" || path.endsWith(".html") || path.endsWith(".js") || path.endsWith(".css") || path.endsWith(".webmanifest") ? "no-cache" : "public, max-age=86400",
    "X-Content-Type-Options": "nosniff",
    "X-Robots-Tag": "noindex, nofollow",
  };
  if (path.endsWith(".html")) headers["X-Frame-Options"] = "DENY";
  return new Response(bodyData, { headers });
}

// Test page: today's live homepage in that language, with its assets from mantaalam.com,
// without the trackers, plus the direct-booking script. Not linked from anywhere.
const HOME = { en: "", de: "de.html", pl: "pl.html", it: "it.html", cs: "cs.html", fr: "fr.html", nl: "nl.html", ru: "ru.html", uk: "uk.html" };
async function testPage(lang, origin) {
  if (!(lang in HOME)) return new Response("Not found", { status: 404 });
  let res;
  try { res = await fetch("https://mantaalam.com/" + HOME[lang], { cf: { cacheTtl: 60 } }); } catch { res = null; }
  if (!res || !res.ok) return new Response("Could not load mantaalam.com", { status: 502 });
  let h = await res.text();
  h = h.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/i, "");
  h = h.replace(/<script[^>]*src="https:\/\/www\.rampify\.dev\/tracker\.js"[^>]*><\/script>/i, "");
  h = h.replace(/<script src="site\.js[^"]*"[^>]*><\/script>/i, "");
  h = h.replace(/<link rel="canonical"[^>]*>/i, "");
  h = h.replace(/<head>/i, '<head><base href="https://mantaalam.com/"><meta name="robots" content="noindex,nofollow">');
  h = h.replace(/<body([^>]*)>/i, '<body$1><div style="background:#E9705E;color:#fff;text-align:center;font:700 15px system-ui;padding:8px">TEST PAGE · booking form → MantaAlam team app</div>');
  // keep in-page links (#book, ./#book-snorkel) on this test page instead of jumping to the live site
  const keep = `<script>document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;var m=a.getAttribute("href").match(/^(?:\\.\\/|\\/)?(#.+)$/);if(m){e.preventDefault();if(location.hash===m[1]){window.dispatchEvent(new HashChangeEvent("hashchange"));}else{location.hash=m[1];}}},true);</script>`;
  h = h.replace(/<\/body>/i, `${keep}<script src="${origin}/booking-direct.js" data-api="${origin}/api/book" defer></script></body>`);
  return new Response(h, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } });
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    const path = url.pathname;
    const cors = corsHeaders(req, env);
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (path.startsWith("/api/")) {
      try {
        await ensureSchema(env);
        const res = await api(req, env, ctx, path);
        for (const [k, v] of Object.entries(cors)) res.headers.set(k, v);
        return res;
      } catch (e) {
        const status = e instanceof HttpError ? e.status : 500;
        const code = e instanceof HttpError ? e.code : "server";
        if (status === 500) console.error(e && e.stack || e);
        return json({ error: code }, status, cors);
      }
    }
    const tm = path.match(/^\/test(?:[-\/]([a-z]{2}))?$/);
    if (tm) return testPage(tm[1] || "en", url.origin);
    if (path === "/robots.txt") return new Response("User-agent: *\nDisallow: /\n", { headers: { "Content-Type": "text/plain" } });
    if (path.startsWith("/test")) return new Response("Not found", { status: 404 });
    return asset(path, url.origin) || new Response("Not found", { status: 404 });
  },
};

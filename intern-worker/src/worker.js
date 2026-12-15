// Pflegepedia · Interne Lernnuggets
// Cloudflare Worker: prüft den Institutionscode auf dem Server und liefert
// nur dann die Nuggets dieser Institution aus. Im öffentlichen Repo und im
// ausgelieferten HTML steht kein vertraulicher Inhalt.
//
// Bindings (wrangler.toml / Cloudflare-Dashboard):
//   CONTENT       KV-Namespace mit
//                   inst:<sha256(code)>  -> {"id":"klinik-a","name":"Klinik A"}
//                   nuggets:<id>         -> [{ id, topic, levels, min, title, teaser, lead, theory, points, merke, facts, levelNotes, comp, quiz, transfer, src, scene, stand, kontakt }, ...]
//                   rl:<sha256(ip)>      -> Zähler für Fehlversuche (läuft nach 15 Min. ab)
//   SESSION_KEY   Secret (mind. 32 zufällige Zeichen) zum Signieren der Sitzung
//   ALLOWED_ORIGIN z. B. https://www.pflegepedia.ch
//
// Datenschutz: keine Konten, keine Namen, keine E-Mails. IP-Adressen werden
// nur gehasht und nur für die Sperre nach Fehlversuchen kurz gespeichert.

import { DEMO_HTML } from "./demo.js";

const SESSION_HOURS = 8;
const MAX_FAILS = 5;
const LOCK_SECONDS = 15 * 60;
const COOKIE = "pp_intern";

const enc = new TextEncoder();

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", enc.encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function normaliseCode(code) {
  return String(code || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
}

async function hmac(key, data) {
  const k = await crypto.subtle.importKey("raw", enc.encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", k, enc.encode(data));
  return btoa(String.fromCharCode(...new Uint8Array(sig))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function makeSession(env, instId) {
  const exp = Math.floor(Date.now() / 1000) + SESSION_HOURS * 3600;
  const payload = `${instId}.${exp}`;
  return `${payload}.${await hmac(env.SESSION_KEY, payload)}`;
}

async function readSession(env, request) {
  const auth = request.headers.get("Authorization") || "";
  const cookie = request.headers.get("Cookie") || "";
  const m = cookie.match(new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]+)`));
  const raw = auth.startsWith("Bearer ") ? auth.slice(7) : m && m[1];
  if (!raw) return null;
  const parts = raw.split(".");
  if (parts.length !== 3) return null;
  const [instId, exp, sig] = parts;
  if (!/^[a-z0-9-]+$/.test(instId) || Number(exp) < Date.now() / 1000) return null;
  const expected = await hmac(env.SESSION_KEY, `${instId}.${exp}`);
  return safeEqual(sig, expected) ? instId : null;
}

function headers(env, extra = {}) {
  return {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN,
    "Access-Control-Allow-Credentials": "true",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "X-Robots-Tag": "noindex, nofollow",
    Vary: "Origin",
    ...extra,
  };
}

function json(env, status, body, extra) {
  return new Response(JSON.stringify(body), { status, headers: headers(env, extra) });
}

function cookieHeader(value, maxAge) {
  return `${COOKIE}=${value}; Path=/; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Lax`;
}

async function login(request, env) {
  const ip = request.headers.get("CF-Connecting-IP") || "unbekannt";
  const rlKey = `rl:${await sha256(ip + env.SESSION_KEY)}`;
  const fails = Number((await env.CONTENT.get(rlKey)) || 0);
  if (fails >= MAX_FAILS) {
    return json(env, 429, { fehler: "Zu viele Versuche. Bitte in 15 Minuten erneut versuchen." });
  }

  let body = {};
  try { body = await request.json(); } catch { /* leer */ }
  const code = normaliseCode(body.code);
  const inst = code.length >= 8 ? await env.CONTENT.get(`inst:${await sha256(code)}`, "json") : null;

  if (!inst) {
    await env.CONTENT.put(rlKey, String(fails + 1), { expirationTtl: LOCK_SECONDS });
    return json(env, 401, { fehler: "Dieser Code ist nicht gültig." });
  }

  const session = await makeSession(env, inst.id);
  return json(env, 200, { institution: inst.name, profil: inst.profil || {}, token: session }, { "Set-Cookie": cookieHeader(session, SESSION_HOURS * 3600) });
}

async function nuggets(request, env) {
  const instId = await readSession(env, request);
  if (!instId) return json(env, 401, { fehler: "Bitte zuerst den Code eingeben." });
  const list = (await env.CONTENT.get(`nuggets:${instId}`, "json")) || [];
  const url = new URL(request.url);
  const slug = url.searchParams.get("slug");
  if (slug) {
    const n = list.find((x) => x.id === slug);
    return n ? json(env, 200, n) : json(env, 404, { fehler: "Nicht gefunden." });
  }
  // Übersicht ohne Inhalt
  // Übersicht ohne Inhalt: nur, was für die Karten nötig ist
  return json(env, 200, list.map(({ id, topic, levels, min, title, teaser, scene, stand, deep }) => ({ id, topic, levels, min, title, teaser, scene, stand, deep: deep ? { level: deep.level, min: deep.min } : undefined })));
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: headers(env) });
    if (url.pathname === "/" && request.method === "GET") {
      return new Response(DEMO_HTML, { headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" } });
    }
    if (url.pathname === "/api/login" && request.method === "POST") return login(request, env);
    if (url.pathname === "/api/nuggets" && request.method === "GET") return nuggets(request, env);
    if (url.pathname === "/api/logout" && request.method === "POST") {
      return json(env, 200, { ok: true }, { "Set-Cookie": cookieHeader("", 0) });
    }
    return json(env, 404, { fehler: "Nicht gefunden." });
  },
};

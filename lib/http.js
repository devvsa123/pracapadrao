import crypto from "node:crypto";

export function send(res, status, data, headers = {}) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  for (const [k, v] of Object.entries(headers)) res.setHeader(k, v);
  res.end(JSON.stringify(data));
}

export async function readBody(req) {
  if (req.body !== undefined) {
    if (typeof req.body === "string") { try { return JSON.parse(req.body); } catch { return {}; } }
    return req.body || {};
  }
  const chunks = [];
  for await (const c of req) chunks.push(c);
  try { return JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}"); } catch { return {}; }
}

export function wrap(fn) {
  return async (req, res) => {
    try {
      await fn(req, res);
    } catch (e) {
      console.error(e);
      send(res, 500, { error: e.message || "Erro interno" });
    }
  };
}

// ---- Autenticação do admin (cookie assinado com HMAC) ----
const ADMIN_USER = process.env.ADMIN_USER || "admin";
const ADMIN_PASS = process.env.ADMIN_PASS || "pracapadrao123";
const SECRET = process.env.SESSION_SECRET || `pp-${ADMIN_USER}-${ADMIN_PASS}`;
const COOKIE = "pp_admin";
const TTL_S = 12 * 60 * 60;

function safeEqual(a, b) {
  const x = Buffer.from(String(a)), y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

const sign = (s) => crypto.createHmac("sha256", SECRET).update(s).digest("hex");

export function checkCredentials(user, pass) {
  return safeEqual(user, ADMIN_USER) && safeEqual(pass, ADMIN_PASS);
}

export function sessionCookie() {
  const exp = Math.floor(Date.now() / 1000) + TTL_S;
  const val = `${exp}.${sign(String(exp))}`;
  const secure = process.env.VERCEL ? "; Secure" : "";
  return `${COOKIE}=${val}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${TTL_S}${secure}`;
}

export const clearCookie = `${COOKIE}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0`;

export function isAdmin(req) {
  const raw = req.headers.cookie || "";
  const m = raw.split(/;\s*/).find((c) => c.startsWith(COOKIE + "="));
  if (!m) return false;
  const [exp, sig] = m.slice(COOKIE.length + 1).split(".");
  if (!exp || !sig || !safeEqual(sig, sign(exp))) return false;
  return Number(exp) > Date.now() / 1000;
}

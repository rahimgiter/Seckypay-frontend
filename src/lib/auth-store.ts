import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "crypto";

// WARNING PROD: set ADMIN_JWT_SECRET in .env (32+ chars random)
// This fallback is ONLY for dev — random per process
const SECRET =
  process.env.ADMIN_JWT_SECRET ||
  "seckypay-admin-DEV-INSECURE-" + randomBytes(16).toString("hex");

export const SESSION_COOKIE = "seckypay_admin_session";
export const SESSION_TTL_MIN = 30;

type SessionPayload = {
  adminId: string;
  email: string;
  role: string;
  name: string;
  iat: number;
  exp: number;
};

function b64url(input: string | Buffer): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

function b64urlDecode(input: string): string {
  const pad = input.length % 4 === 0 ? "" : "=".repeat(4 - (input.length % 4));
  return Buffer.from(input.replace(/-/g, "+").replace(/_/g, "/") + pad, "base64").toString("utf8");
}

export function signToken(payload: Omit<SessionPayload, "iat" | "exp">, ttlMin = SESSION_TTL_MIN): string {
  const now = Date.now();
  const header = b64url(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const body = b64url(JSON.stringify({ ...payload, iat: now, exp: now + ttlMin * 60000 }));
  const sig = createHmac("sha256", SECRET).update(header + "." + body).digest("base64url");
  return header + "." + body + "." + sig;
}

export function verifyToken(token: string | undefined | null): SessionPayload | null {
  if (!token) return null;
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const [h, b, s] = parts;
    const expected = createHmac("sha256", SECRET).update(h + "." + b).digest("base64url");
    const a = Buffer.from(s, "utf8");
    const e = Buffer.from(expected, "utf8");
    if (a.length !== e.length) return null;
    if (!timingSafeEqual(a, e)) return null;
    const payload = JSON.parse(b64urlDecode(b)) as SessionPayload;
    if (payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

// ---- Password hashing (scrypt) ----
export function hashPassword(pw: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(pw, salt, 64).toString("hex");
  return "scrypt$" + salt + "$" + hash;
}

export function verifyPassword(pw: string, stored: string): boolean {
  try {
    const parts = stored.split("$");
    if (parts.length !== 3 || parts[0] !== "scrypt") return false;
    const [, salt, hashHex] = parts;
    const computed = scryptSync(pw, salt, 64).toString("hex");
    const a = Buffer.from(hashHex, "hex");
    const b = Buffer.from(computed, "hex");
    if (a.length !== b.length) return false;
    return timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

// ---- 2FA codes (in-memory, 5 min TTL) ----
type Pending2FA = { code: string; expiresAt: number; adminId: string; email: string; attempts: number };
const pending2FA: Map<string, Pending2FA> = new Map();

export function issue2FACode(email: string, adminId: string): string {
  const code = String(Math.floor(100000 + Math.random() * 900000));
  pending2FA.set(email.toLowerCase(), {
    code,
    expiresAt: Date.now() + 5 * 60000,
    adminId,
    email: email.toLowerCase(),
    attempts: 0,
  });
  return code;
}

export function verify2FACode(email: string, code: string): { ok: boolean; reason?: string } {
  const key = email.toLowerCase();
  const entry = pending2FA.get(key);
  if (!entry) {
    // Fallback: lire last-2fa-code.txt (survit aux HMR / restarts en dev)
    try {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const fs = require("fs") as typeof import("fs");
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const path = require("path") as typeof import("path");
      const f = path.join(process.cwd(), "data", "last-2fa-code.txt");
      if (fs.existsSync(f)) {
        const data = JSON.parse(fs.readFileSync(f, "utf8"));
        if (data.email && data.email.toLowerCase() === key) {
          if (data.expiresAt < Date.now()) return { ok: false, reason: "expired" };
          if (data.code !== code) return { ok: false, reason: "invalid_code" };
          try { fs.unlinkSync(f); } catch (e) {}
          return { ok: true };
        }
      }
    } catch (e) {}
    return { ok: false, reason: "no_code" };
  }
  if (entry.expiresAt < Date.now()) {
    pending2FA.delete(key);
    return { ok: false, reason: "expired" };
  }
  if (entry.attempts >= 5) {
    pending2FA.delete(key);
    return { ok: false, reason: "too_many_attempts" };
  }
  entry.attempts++;
  if (entry.code !== code) return { ok: false, reason: "invalid_code" };
  pending2FA.delete(key);
  return { ok: true };
}

// ---- Rate limiting (in-memory per IP) ----
type RateEntry = { count: number; resetAt: number };
const rateMap: Map<string, RateEntry> = new Map();

const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX = 5;

export function checkRateLimit(ip: string): { allowed: boolean; remaining: number; resetIn: number } {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || entry.resetAt < now) {
    rateMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return { allowed: true, remaining: RATE_MAX - 1, resetIn: RATE_WINDOW_MS };
  }
  if (entry.count >= RATE_MAX) {
    return { allowed: false, remaining: 0, resetIn: entry.resetAt - now };
  }
  entry.count++;
  return { allowed: true, remaining: RATE_MAX - entry.count, resetIn: entry.resetAt - now };
}

export function resetRateLimit(ip: string) {
  rateMap.delete(ip);
}

// ---- Emergency lock (global) ----
let adminLocked = false;
let adminLockReason = "";

export function lockAdminPanel(reason: string) {
  adminLocked = true;
  adminLockReason = reason;
}

export function unlockAdminPanel() {
  adminLocked = false;
  adminLockReason = "";
}

export function isAdminPanelLocked(): { locked: boolean; reason: string } {
  return { locked: adminLocked, reason: adminLockReason };
}
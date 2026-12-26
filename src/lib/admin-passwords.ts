import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";
import { hashPassword, verifyPassword } from "./auth-store";

type PasswordMap = Record<string, string>;

const DATA_DIR = (process.env.DATA_DIR || join(process.cwd(), "data"));
const FILE = join(DATA_DIR, "admin-passwords.json");

function getSeedFromEnv(email: string): string | null {
  const key = email.toLowerCase();
  if (key === "admin@seckypay.bf")      return process.env.ADMIN_SEED_ADMIN_PASSWORD || null;
  if (key === "compliance@seckypay.bf") return process.env.ADMIN_SEED_COMPLIANCE_PASSWORD || null;
  if (key === "finance@seckypay.bf")    return process.env.ADMIN_SEED_FINANCE_PASSWORD || null;
  if (key === "support@seckypay.bf")    return process.env.ADMIN_SEED_SUPPORT_PASSWORD || null;
  return null;
}

function ensure() {
  if (!existsSync(/*turbopackIgnore: true*/ DATA_DIR)) mkdirSync(/*turbopackIgnore: true*/ DATA_DIR, { recursive: true });
  if (!existsSync(FILE)) {
    // En prod : tous les seeds DOIVENT venir de .env. Sinon -> throw.
    const isProd = process.env.NODE_ENV === "production";
    const emails = [
      "admin@seckypay.bf",
      "compliance@seckypay.bf",
      "finance@seckypay.bf",
      "support@seckypay.bf",
    ];

    const seed: PasswordMap = {};
    for (const e of emails) {
      const fromEnv = getSeedFromEnv(e);
      if (fromEnv) {
        seed[e] = hashPassword(fromEnv);
      } else if (isProd) {
        throw new Error(
          "[admin-passwords] Missing seed password in env for " + e +
          " (NODE_ENV=production). Set ADMIN_SEED_*_PASSWORD in .env and re-seed."
        );
      } else {
        // Fallback dev uniquement — JAMAIS en production
        const devFallback: Record<string, string> = {
          "admin@seckypay.bf":      "dev-admin-CHANGE-ME",
          "compliance@seckypay.bf": "dev-compliance-CHANGE-ME",
          "finance@seckypay.bf":    "dev-finance-CHANGE-ME",
          "support@seckypay.bf":    "dev-support-CHANGE-ME",
        };
        seed[e] = hashPassword(devFallback[e]);
      }
    }
    writeFileSync(FILE, JSON.stringify(seed, null, 2), "utf8");
  }
}

export function getPasswordHash(email: string): string | null {
  ensure();
  try {
    const m = JSON.parse(readFileSync(FILE, "utf8")) as PasswordMap;
    return m[email.toLowerCase()] || null;
  } catch {
    return null;
  }
}

export function checkAdminPassword(email: string, pw: string): boolean {
  const hash = getPasswordHash(email);
  if (!hash) return false;
  return verifyPassword(pw, hash);
}

export function setAdminPassword(email: string, pw: string) {
  ensure();
  try {
    const m = JSON.parse(readFileSync(FILE, "utf8")) as PasswordMap;
    m[email.toLowerCase()] = hashPassword(pw);
    writeFileSync(FILE, JSON.stringify(m, null, 2), "utf8");
  } catch {
    const m: PasswordMap = {};
    m[email.toLowerCase()] = hashPassword(pw);
    writeFileSync(FILE, JSON.stringify(m, null, 2), "utf8");
  }
}
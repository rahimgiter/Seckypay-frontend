import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";
import { hashPassword, verifyPassword } from "./auth-store";

type PasswordMap = Record<string, string>; // email -> hash

const DATA_DIR = (process.env.DATA_DIR || join(process.cwd(), "data"));
const FILE = join(DATA_DIR, "admin-passwords.json");

function ensure() {
  if (!existsSync(/*turbopackIgnore: true*/ DATA_DIR)) mkdirSync(/*turbopackIgnore: true*/ DATA_DIR, { recursive: true });
  if (!existsSync(FILE)) {
    // SEED: dev passwords (à changer en prod)
    const seed: PasswordMap = {
      "admin@seckypay.bf": hashPassword("SeckyPay-Admin-2026!"),
      "compliance@seckypay.bf": hashPassword("Compliance-2026!"),
      "finance@seckypay.bf": hashPassword("Finance-2026!"),
      "support@seckypay.bf": hashPassword("Support-2026!"),
    };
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
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";

export type MerchantBrand = {
  userId: string;
  brandName: string;
  primaryColor: string;
  secondaryColor: string;
  logoDataUrl?: string;
  emailFooter?: string;
  updatedAt: string;
};

const DATA_DIR = (process.env.DATA_DIR || join(process.cwd(), "data"));
const FILE = join(DATA_DIR, "merchant-brands.json");

function ensure() {
  if (!existsSync(/*turbopackIgnore: true*/ DATA_DIR)) mkdirSync(/*turbopackIgnore: true*/ DATA_DIR, { recursive: true });
  if (!existsSync(FILE)) writeFileSync(FILE, "{}", "utf8");
}

function readAll(): Record<string, MerchantBrand> {
  ensure();
  try { return JSON.parse(readFileSync(FILE, "utf8")); } catch { return {}; }
}

function saveAll(m: Record<string, MerchantBrand>) {
  ensure();
  writeFileSync(FILE, JSON.stringify(m, null, 2), "utf8");
}

export function getBrand(userId: string): MerchantBrand | null {
  return readAll()[userId] || null;
}

export function upsertBrand(userId: string, patch: Partial<MerchantBrand>): MerchantBrand {
  const all = readAll();
  const existing = all[userId];
  const brand: MerchantBrand = {
    userId,
    brandName: patch.brandName ?? existing?.brandName ?? "Mon entreprise",
    primaryColor: patch.primaryColor ?? existing?.primaryColor ?? "#0049F5",
    secondaryColor: patch.secondaryColor ?? existing?.secondaryColor ?? "#00C2FD",
    logoDataUrl: patch.logoDataUrl !== undefined ? patch.logoDataUrl : existing?.logoDataUrl,
    emailFooter: patch.emailFooter !== undefined ? patch.emailFooter : existing?.emailFooter,
    updatedAt: new Date().toISOString(),
  };
  all[userId] = brand;
  saveAll(all);
  return brand;
}

export function getOrInitBrand(userId: string, defaultName: string): MerchantBrand {
  const existing = getBrand(userId);
  if (existing) return existing;
  return upsertBrand(userId, { brandName: defaultName });
}
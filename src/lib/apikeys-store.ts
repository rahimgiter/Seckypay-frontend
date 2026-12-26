import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";
import { randomBytes } from "crypto";

export type Env = "sandbox" | "live";
export type ApiKey = {
  id: string;
  env: Env;
  name: string;
  publicKey: string;
  secretKey: string;
  createdAt: string;
  lastUsedAt: string | null;
  revokedAt: string | null;
};

const DATA_DIR = (process.env.DATA_DIR || join(process.cwd(), "data"));
const DATA_FILE = join(DATA_DIR, "apikeys.json");

function ensureFile() {
  if (!existsSync(/*turbopackIgnore: true*/ DATA_DIR)) mkdirSync(/*turbopackIgnore: true*/ DATA_DIR, { recursive: true });
  if (!existsSync(DATA_FILE)) writeFileSync(DATA_FILE, "[]", "utf8");
}

export function listKeys(): ApiKey[] {
  ensureFile();
  try {
    const raw = readFileSync(DATA_FILE, "utf8");
    const arr = JSON.parse(raw) as ApiKey[];
    return arr.filter(k => !k.revokedAt);
  } catch {
    return [];
  }
}

function saveAll(keys: ApiKey[]) {
  ensureFile();
  writeFileSync(DATA_FILE, JSON.stringify(keys, null, 2), "utf8");
}

function gen(prefix: string) {
  return prefix + "_" + randomBytes(24).toString("hex");
}

export function createKey(env: Env, name: string): ApiKey {
  const all = listKeys();
  const k: ApiKey = {
    id: "key_" + randomBytes(8).toString("hex"),
    env,
    name: name.trim() || (env === "sandbox" ? "Sandbox key" : "Live key"),
    publicKey: gen(env === "sandbox" ? "pk_sandbox" : "pk_live"),
    secretKey: gen(env === "sandbox" ? "sk_sandbox" : "sk_live"),
    createdAt: new Date().toISOString(),
    lastUsedAt: null,
    revokedAt: null,
  };
  all.push(k);
  saveAll(all);
  return k;
}

export function revokeKey(id: string): boolean {
  const all = listKeys();
  const k = all.find(x => x.id === id);
  if (!k) return false;
  k.revokedAt = new Date().toISOString();
  saveAll(all);
  return true;
}

export function regenerateSecret(id: string): ApiKey | null {
  const all = listKeys();
  const k = all.find(x => x.id === id);
  if (!k) return null;
  k.secretKey = gen(k.env === "sandbox" ? "sk_sandbox" : "sk_live");
  saveAll(all);
  return k;
}

export function maskSecret(secret: string): string {
  if (secret.length < 12) return "••••";
  const prefix = secret.split("_").slice(0, 2).join("_");
  const suffix = secret.slice(-4);
  return prefix + "_••••" + suffix;
}
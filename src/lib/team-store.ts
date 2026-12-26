import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";
import { randomBytes } from "crypto";

export type AdminRole = "super_admin" | "compliance" | "financial" | "support";
export type AdminStatus = "active" | "suspended";

export type Admin = {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
  status: AdminStatus;
  createdAt: string;
  lastLoginAt?: string;
};

const DATA_DIR = (process.env.DATA_DIR || join(process.cwd(), "data"));
const FILE = join(DATA_DIR, "admins.json");

function ensure() {
  if (!existsSync(/*turbopackIgnore: true*/ DATA_DIR)) mkdirSync(/*turbopackIgnore: true*/ DATA_DIR, { recursive: true });
  if (!existsSync(FILE)) {
    const now = Date.now();
    const seed: Admin[] = [
      { id: "adm_" + randomBytes(6).toString("hex"), email: "admin@seckypay.bf", name: "Admin principal", role: "super_admin", status: "active", createdAt: new Date(now - 86400000 * 90).toISOString(), lastLoginAt: new Date(now - 3600000).toISOString() },
      { id: "adm_" + randomBytes(6).toString("hex"), email: "compliance@seckypay.bf", name: "Awa Conformite", role: "compliance", status: "active", createdAt: new Date(now - 86400000 * 45).toISOString(), lastLoginAt: new Date(now - 7200000).toISOString() },
      { id: "adm_" + randomBytes(6).toString("hex"), email: "finance@seckypay.bf", name: "Ibrahim Finances", role: "financial", status: "active", createdAt: new Date(now - 86400000 * 30).toISOString(), lastLoginAt: new Date(now - 86400000).toISOString() },
      { id: "adm_" + randomBytes(6).toString("hex"), email: "support@seckypay.bf", name: "Aminata Support", role: "support", status: "active", createdAt: new Date(now - 86400000 * 20).toISOString(), lastLoginAt: new Date(now - 1800000).toISOString() },
    ];
    writeFileSync(FILE, JSON.stringify(seed, null, 2), "utf8");
  }
}

export function listAdmins(): Admin[] {
  ensure();
  try { return JSON.parse(readFileSync(FILE, "utf8")); } catch { return []; }
}

export function saveAdmins(arr: Admin[]) {
  ensure();
  writeFileSync(FILE, JSON.stringify(arr, null, 2), "utf8");
}

export function getAdmin(id: string): Admin | null {
  return listAdmins().find(a => a.id === id) || null;
}

export function getAdminByEmail(email: string): Admin | null {
  return listAdmins().find(a => a.email.toLowerCase() === email.toLowerCase()) || null;
}

export function addAdmin(email: string, name: string, role: AdminRole): Admin {
  const arr = listAdmins();
  const adm: Admin = {
    id: "adm_" + randomBytes(6).toString("hex"),
    email: email.trim(),
    name: name.trim() || email.split("@")[0],
    role,
    status: "active",
    createdAt: new Date().toISOString(),
  };
  arr.push(adm);
  saveAdmins(arr);
  return adm;
}

export function updateAdmin(id: string, patch: Partial<Pick<Admin, "name" | "role" | "status">>): Admin | null {
  const arr = listAdmins();
  const adm = arr.find(a => a.id === id);
  if (!adm) return null;
  Object.assign(adm, patch);
  saveAdmins(arr);
  return adm;
}

export function removeAdmin(id: string): boolean {
  const arr = listAdmins();
  const idx = arr.findIndex(a => a.id === id);
  if (idx < 0) return false;
  arr.splice(idx, 1);
  saveAdmins(arr);
  return true;
}

export const ROLES: { id: AdminRole; label: string; desc: string }[] = [
  { id: "super_admin", label: "Super admin", desc: "Acces complet (toutes actions)" },
  { id: "compliance", label: "Conformite", desc: "Onboarding, marchands, KYC" },
  { id: "financial", label: "Finance", desc: "Transactions, finances, facturation" },
  { id: "support", label: "Support", desc: "Lecture seule (consultation)" },
];
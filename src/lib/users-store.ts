import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";
import { randomBytes } from "crypto";
import { hashPassword, verifyPassword } from "./auth-store";

export type MerchantUser = {
  id: string;
  email: string;
  passwordHash: string;
  fullName: string;
  phone: string;
  profileType: "startup" | "entreprise";
  status: "active" | "suspended";
  profileData?: Record<string, any>;
  createdAt: string;
};

const DATA_DIR = (process.env.DATA_DIR || join(process.cwd(), "data"));
const FILE = join(DATA_DIR, "users.json");

function ensure() {
  if (!existsSync(/*turbopackIgnore: true*/ DATA_DIR)) mkdirSync(/*turbopackIgnore: true*/ DATA_DIR, { recursive: true });
  if (!existsSync(FILE)) {
    const seedPwd = process.env.MERCHANT_SEED_PASSWORD || "demo-merchant-CHANGE-ME";
    const seed: MerchantUser[] = [
      {
        id: "usr_" + randomBytes(6).toString("hex"),
        email: "demo@seckypay.bf",
        passwordHash: hashPassword(seedPwd),
        fullName: "Demo Marchand",
        phone: "+22670000000",
        profileType: "entreprise",
        status: "active",
        createdAt: new Date().toISOString(),
      },
    ];
    writeFileSync(FILE, JSON.stringify(seed, null, 2), "utf8");
  }
}

export function listUsers(): MerchantUser[] {
  ensure();
  try { return JSON.parse(readFileSync(FILE, "utf8")); } catch { return []; }
}

export function getUserByEmail(email: string): MerchantUser | null {
  const e = email.toLowerCase().trim();
  return listUsers().find(u => u.email.toLowerCase() === e) || null;
}

export function getUserById(id: string): MerchantUser | null {
  return listUsers().find(u => u.id === id) || null;
}

export function addUser(input: {
  email: string;
  password: string;
  fullName: string;
  phone: string;
  profileType: "startup" | "entreprise";
  profileData?: Record<string, any>;
}): MerchantUser {
  ensure();
  const arr = listUsers();
  const user: MerchantUser = {
    id: "usr_" + randomBytes(6).toString("hex"),
    email: input.email.toLowerCase().trim(),
    passwordHash: hashPassword(input.password),
    fullName: input.fullName.trim(),
    phone: input.phone.trim(),
    profileType: input.profileType,
    status: "active",
    profileData: input.profileData,
    createdAt: new Date().toISOString(),
  };
  arr.push(user);
  writeFileSync(FILE, JSON.stringify(arr, null, 2), "utf8");
  return user;
}

export function verifyMerchantPassword(email: string, pw: string): MerchantUser | null {
  const user = getUserByEmail(email);
  if (!user) return null;
  return verifyPassword(pw, user.passwordHash) ? user : null;
}
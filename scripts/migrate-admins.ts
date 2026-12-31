import { PrismaClient } from "@prisma/client";
import { readFileSync, existsSync } from "fs";
import { join } from "path";
import { hashPassword } from "../src/lib/auth-store";

const prisma = new PrismaClient();

function getEnvPassword(email: string): string | null {
  const key = email.toLowerCase();
  if (key === "admin@seckypay.bf")      return process.env.ADMIN_SEED_ADMIN_PASSWORD || null;
  if (key === "compliance@seckypay.bf") return process.env.ADMIN_SEED_COMPLIANCE_PASSWORD || null;
  if (key === "finance@seckypay.bf")    return process.env.ADMIN_SEED_FINANCE_PASSWORD || null;
  if (key === "support@seckypay.bf")    return process.env.ADMIN_SEED_SUPPORT_PASSWORD || null;
  return null;
}

const DEFAULT_ADMINS = [
  { email: "admin@seckypay.bf",      name: "Admin principal",  role: "super_admin" },
  { email: "compliance@seckypay.bf", name: "Awa Conformite",   role: "compliance" },
  { email: "finance@seckypay.bf",    name: "Ibrahim Finances", role: "financial" },
  { email: "support@seckypay.bf",    name: "Aminata Support",  role: "support" },
];

async function main() {
  const dataDir = process.env.DATA_DIR || join(process.cwd(), "data");
  const adminsFile = join(dataDir, "admins.json");
  const passwordsFile = join(dataDir, "admin-passwords.json");

  type SourceAdmin = {
    id: string;
    email: string;
    name: string;
    role: string;
    status: string;
    createdAt: string;
    lastLoginAt?: string;
  };

  let sourceAdmins: SourceAdmin[] = [];
  let passwords: Record<string, string> = {};

  if (existsSync(adminsFile)) {
    sourceAdmins = JSON.parse(readFileSync(adminsFile, "utf8"));
    console.log(`Source: ${sourceAdmins.length} admins from admins.json`);
  } else {
    console.log("admins.json absent - will seed from env");
    sourceAdmins = DEFAULT_ADMINS.map(a => ({
      id: "",
      email: a.email,
      name: a.name,
      role: a.role,
      status: "active",
      createdAt: new Date().toISOString(),
    }));
  }

  if (existsSync(passwordsFile)) {
    passwords = JSON.parse(readFileSync(passwordsFile, "utf8"));
    console.log(`Source: ${Object.keys(passwords).length} password hashes from admin-passwords.json`);
  }

  const isProd = process.env.NODE_ENV === "production";
  let created = 0, errors = 0;

  for (const a of sourceAdmins) {
    const email = a.email.toLowerCase();
    const existingHash = passwords[email];
    const envPassword = getEnvPassword(email);

    let passwordHash: string | null = null;
    if (existingHash) {
      passwordHash = existingHash;
    } else if (envPassword) {
      passwordHash = hashPassword(envPassword);
    } else if (isProd) {
      errors++;
      console.error(`  [ERROR] No password for ${email} in prod - set ADMIN_SEED_*_PASSWORD`);
      continue;
    }

    try {
      await prisma.admin.upsert({
        where: { email },
        update: {},
        create: {
          email,
          name: a.name,
          role: a.role,
          status: a.status || "active",
          passwordHash,
          createdAt: new Date(a.createdAt),
          lastLoginAt: a.lastLoginAt ? new Date(a.lastLoginAt) : null,
        },
      });
      created++;
      console.log(`  OK: ${email} (${a.role})`);
    } catch (e: any) {
      errors++;
      console.error(`  ERROR ${email}: ${e.message}`);
    }
  }

  console.log(`\nDone: ${created} processed, ${errors} errors`);
  const total = await prisma.admin.count();
  const withPwd = await prisma.admin.count({ where: { passwordHash: { not: null } } });
  console.log(`Admins in DB: ${total} (with password: ${withPwd})`);

  await prisma.$disconnect();
  if (errors > 0) process.exit(1);
}

main().catch(e => { console.error(e); process.exit(1); });
import { PrismaClient } from "@prisma/client";
import { hashPassword, verifyPassword } from "./auth-store";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };
const prisma = globalForPrisma.prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export async function getPasswordHash(email: string): Promise<string | null> {
  const admin = await prisma.admin.findUnique({ where: { email: email.toLowerCase() } });
  return admin?.passwordHash || null;
}

export async function checkAdminPassword(email: string, pw: string): Promise<boolean> {
  const hash = await getPasswordHash(email);
  if (!hash) return false;
  return verifyPassword(pw, hash);
}

export async function setAdminPassword(email: string, pw: string): Promise<void> {
  await prisma.admin.update({
    where: { email: email.toLowerCase() },
    data: { passwordHash: hashPassword(pw) },
  });
}
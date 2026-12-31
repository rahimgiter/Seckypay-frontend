import { PrismaClient } from "@prisma/client";
import { hashPassword, verifyPassword } from "./auth-store";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };
const prisma = globalForPrisma.prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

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

type DbUser = Awaited<ReturnType<typeof prisma.user.findFirst>>;

function toMerchantUser(u: NonNullable<DbUser>): MerchantUser {
  return {
    id: u.id,
    email: u.email,
    passwordHash: u.passwordHash,
    fullName: u.fullName,
    phone: u.phone,
    profileType: u.profileType as "startup" | "entreprise",
    status: u.status as "active" | "suspended",
    profileData: (u.profileData as Record<string, any>) || {},
    createdAt: u.createdAt.toISOString(),
  };
}

export async function listUsers(): Promise<MerchantUser[]> {
  const users = await prisma.user.findMany({ orderBy: { createdAt: "desc" } });
  return users.map(toMerchantUser);
}

export async function getUserByEmail(email: string): Promise<MerchantUser | null> {
  const u = await prisma.user.findUnique({ where: { email: email.toLowerCase().trim() } });
  return u ? toMerchantUser(u) : null;
}

export async function getUserById(id: string): Promise<MerchantUser | null> {
  const u = await prisma.user.findUnique({ where: { id } });
  return u ? toMerchantUser(u) : null;
}

export async function addUser(input: {
  email: string;
  password: string;
  fullName: string;
  phone: string;
  profileType: "startup" | "entreprise";
  profileData?: Record<string, any>;
}): Promise<MerchantUser> {
  const u = await prisma.user.create({
    data: {
      email: input.email.toLowerCase().trim(),
      passwordHash: hashPassword(input.password),
      fullName: input.fullName.trim(),
      phone: input.phone.trim(),
      profileType: input.profileType,
      status: "active",
      profileData: input.profileData || {},
    },
  });
  return toMerchantUser(u);
}

export async function verifyMerchantPassword(email: string, pw: string): Promise<MerchantUser | null> {
  const user = await getUserByEmail(email);
  if (!user) return null;
  return verifyPassword(pw, user.passwordHash) ? user : null;
}
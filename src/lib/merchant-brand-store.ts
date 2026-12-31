import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };
const prisma = globalForPrisma.prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export type MerchantBrand = {
  userId: string;
  brandName: string;
  primaryColor: string;
  secondaryColor: string;
  logoDataUrl?: string;
  emailFooter?: string;
  updatedAt: string;
};

type DbBrand = Awaited<ReturnType<typeof prisma.merchantBrand.findUnique>>;

function toBrand(b: NonNullable<DbBrand>): MerchantBrand {
  return {
    userId: b.userId,
    brandName: b.brandName,
    primaryColor: b.primaryColor,
    secondaryColor: b.secondaryColor,
    logoDataUrl: b.logoDataUrl || undefined,
    emailFooter: b.emailFooter || undefined,
    updatedAt: b.updatedAt.toISOString(),
  };
}

export async function getBrand(userId: string): Promise<MerchantBrand | null> {
  const b = await prisma.merchantBrand.findUnique({ where: { userId } });
  return b ? toBrand(b) : null;
}

export async function upsertBrand(userId: string, patch: Partial<MerchantBrand>): Promise<MerchantBrand> {
  const existing = await prisma.merchantBrand.findUnique({ where: { userId } });

  if (existing) {
    const updated = await prisma.merchantBrand.update({
      where: { userId },
      data: {
        brandName: patch.brandName ?? existing.brandName,
        primaryColor: patch.primaryColor ?? existing.primaryColor,
        secondaryColor: patch.secondaryColor ?? existing.secondaryColor,
        logoDataUrl: patch.logoDataUrl !== undefined ? (patch.logoDataUrl || null) : existing.logoDataUrl,
        emailFooter: patch.emailFooter !== undefined ? patch.emailFooter : existing.emailFooter,
      },
    });
    return toBrand(updated);
  }

  const created = await prisma.merchantBrand.create({
    data: {
      userId,
      brandName: patch.brandName ?? "Mon entreprise",
      primaryColor: patch.primaryColor ?? "#0049F5",
      secondaryColor: patch.secondaryColor ?? "#00C2FD",
      logoDataUrl: patch.logoDataUrl || null,
      emailFooter: patch.emailFooter,
    },
  });
  return toBrand(created);
}

export async function getOrInitBrand(userId: string, defaultName: string): Promise<MerchantBrand> {
  const existing = await getBrand(userId);
  if (existing) return existing;
  return upsertBrand(userId, { brandName: defaultName });
}
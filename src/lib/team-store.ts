import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };
const prisma = globalForPrisma.prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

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

type DbAdmin = Awaited<ReturnType<typeof prisma.admin.findFirst>>;

function toAdmin(a: NonNullable<DbAdmin>): Admin {
  return {
    id: a.id,
    email: a.email,
    name: a.name,
    role: a.role as AdminRole,
    status: a.status as AdminStatus,
    createdAt: a.createdAt.toISOString(),
    lastLoginAt: a.lastLoginAt ? a.lastLoginAt.toISOString() : undefined,
  };
}

export async function listAdmins(): Promise<Admin[]> {
  const admins = await prisma.admin.findMany({ orderBy: { createdAt: "desc" } });
  return admins.map(toAdmin);
}

export async function getAdmin(id: string): Promise<Admin | null> {
  const a = await prisma.admin.findUnique({ where: { id } });
  return a ? toAdmin(a) : null;
}

export async function getAdminByEmail(email: string): Promise<Admin | null> {
  const a = await prisma.admin.findUnique({ where: { email: email.toLowerCase() } });
  return a ? toAdmin(a) : null;
}

export async function addAdmin(email: string, name: string, role: AdminRole): Promise<Admin> {
  const a = await prisma.admin.create({
    data: {
      email: email.trim().toLowerCase(),
      name: name.trim() || email.split("@")[0],
      role,
      status: "active",
    },
  });
  return toAdmin(a);
}

export async function updateAdmin(
  id: string,
  patch: Partial<Pick<Admin, "name" | "role" | "status">>
): Promise<Admin | null> {
  try {
    const a = await prisma.admin.update({
      where: { id },
      data: {
        ...(patch.name !== undefined && { name: patch.name }),
        ...(patch.role !== undefined && { role: patch.role }),
        ...(patch.status !== undefined && { status: patch.status }),
      },
    });
    return toAdmin(a);
  } catch {
    return null;
  }
}

export async function removeAdmin(id: string): Promise<boolean> {
  try {
    await prisma.admin.delete({ where: { id } });
    return true;
  } catch {
    return false;
  }
}

export const ROLES: { id: AdminRole; label: string; desc: string }[] = [
  { id: "super_admin", label: "Super admin", desc: "Acces complet (toutes actions)" },
  { id: "compliance", label: "Conformite", desc: "Onboarding, marchands, KYC" },
  { id: "financial", label: "Finance", desc: "Transactions, finances, facturation" },
  { id: "support", label: "Support", desc: "Lecture seule (consultation)" },
];
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };
const prisma = globalForPrisma.prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export type AuditAction =
  | "company_decision"
  | "company_suspend"
  | "company_reactivate"
  | "connector_status"
  | "routing_rule_update"
  | "incident_resolve"
  | "team_add" | "team_update" | "team_remove"
  | "settings_update"
  | "admin_login_failed"
  | "admin_login_2fa_issued";

export type AuditLog = {
  id: string;
  actor: string;
  actorRole: string;
  action: AuditAction;
  targetId: string;
  targetType: string;
  details: string;
  ip: string;
  timestamp: string;
};

type DbLog = Awaited<ReturnType<typeof prisma.auditLog.findFirst>>;

function toAuditLog(a: NonNullable<DbLog>): AuditLog {
  return {
    id: a.id,
    actor: a.actor,
    actorRole: a.actorRole,
    action: a.action as AuditAction,
    targetId: a.targetId,
    targetType: a.targetType,
    details: a.details,
    ip: a.ip || "0.0.0.0",
    timestamp: a.timestamp.toISOString(),
  };
}

export async function listAuditLogs(): Promise<AuditLog[]> {
  const logs = await prisma.auditLog.findMany({
    orderBy: { timestamp: "desc" },
    take: 1000,
  });
  return logs.map(toAuditLog);
}

export async function addAuditLog(input: {
  actor: string;
  actorRole?: string;
  action: AuditAction;
  targetId: string;
  targetType: string;
  details: string;
  ip?: string;
}): Promise<AuditLog> {
  const entry = await prisma.auditLog.create({
    data: {
      actor: input.actor || "system",
      actorRole: input.actorRole || "unknown",
      action: input.action,
      targetId: input.targetId,
      targetType: input.targetType,
      details: input.details,
      ip: input.ip || "0.0.0.0",
    },
  });
  return toAuditLog(entry);
}
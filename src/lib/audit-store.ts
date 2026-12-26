import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";
import { randomBytes } from "crypto";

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

const DATA_DIR = (process.env.DATA_DIR || join(process.cwd(), "data"));
const FILE = join(DATA_DIR, "audit-log.json");

function ensure() {
  if (!existsSync(/*turbopackIgnore: true*/ DATA_DIR)) mkdirSync(/*turbopackIgnore: true*/ DATA_DIR, { recursive: true });
  if (!existsSync(FILE)) writeFileSync(FILE, "[]", "utf8");
}

export function listAuditLogs(): AuditLog[] {
  ensure();
  try { return JSON.parse(readFileSync(FILE, "utf8")); } catch { return []; }
}

export function addAuditLog(input: {
  actor: string;
  actorRole?: string;
  action: AuditAction;
  targetId: string;
  targetType: string;
  details: string;
  ip?: string;
}): AuditLog {
  ensure();
  const arr = listAuditLogs();
  const entry: AuditLog = {
    id: "aud_" + randomBytes(6).toString("hex"),
    actor: input.actor || "system",
    actorRole: input.actorRole || "unknown",
    action: input.action,
    targetId: input.targetId,
    targetType: input.targetType,
    details: input.details,
    ip: input.ip || "0.0.0.0",
    timestamp: new Date().toISOString(),
  };
  arr.unshift(entry);
  writeFileSync(FILE, JSON.stringify(arr.slice(0, 1000), null, 2), "utf8");
  return entry;
}

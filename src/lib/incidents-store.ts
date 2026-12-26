import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";
import { randomBytes } from "crypto";

export type IncidentSeverity = "low" | "medium" | "high" | "critical";
export type IncidentStatus = "open" | "investigating" | "resolved";

export type Incident = {
  id: string;
  connectorId: string;
  connectorName: string;
  severity: IncidentSeverity;
  status: IncidentStatus;
  title: string;
  description: string;
  startedAt: string;
  resolvedAt?: string;
  affectedTransactions?: number;
};

const DATA_DIR = (process.env.DATA_DIR || join(process.cwd(), "data"));
const FILE = join(DATA_DIR, "incidents.json");

function ensure() {
  if (!existsSync(/*turbopackIgnore: true*/ DATA_DIR)) mkdirSync(/*turbopackIgnore: true*/ DATA_DIR, { recursive: true });
  if (!existsSync(FILE)) {
    const now = Date.now();
    const list: Incident[] = [
      {
        id: "inc_" + randomBytes(6).toString("hex"),
        connectorId: "conn_telecel",
        connectorName: "Telecel Money",
        severity: "high",
        status: "investigating",
        title: "Latence anormalement elevee",
        description: "Temps de reponse > 500ms sur les 30 dernieres minutes. Impact partiel sur les collectes.",
        startedAt: new Date(now - 3600000).toISOString(),
        affectedTransactions: 34,
      },
      {
        id: "inc_" + randomBytes(6).toString("hex"),
        connectorId: "conn_orange",
        connectorName: "Orange Money",
        severity: "medium",
        status: "resolved",
        title: "Timeout sur payout",
        description: "Timeouts intermittents sur les appels payout vers l API Orange.",
        startedAt: new Date(now - 86400000 * 3).toISOString(),
        resolvedAt: new Date(now - 86400000 * 2.5).toISOString(),
        affectedTransactions: 12,
      },
    ];
    writeFileSync(FILE, JSON.stringify(list, null, 2), "utf8");
  }
}

export function listIncidents(): Incident[] {
  ensure();
  try { return JSON.parse(readFileSync(FILE, "utf8")); } catch { return []; }
}

export function createIncident(connectorId: string, connectorName: string, title: string, description: string, severity: IncidentSeverity): Incident {
  const arr = listIncidents();
  const inc: Incident = {
    id: "inc_" + randomBytes(6).toString("hex"),
    connectorId,
    connectorName,
    severity,
    status: "open",
    title,
    description,
    startedAt: new Date().toISOString(),
  };
  arr.unshift(inc);
  writeFileSync(FILE, JSON.stringify(arr, null, 2), "utf8");
  return inc;
}

export function resolveIncident(id: string): Incident | null {
  const arr = listIncidents();
  const inc = arr.find(x => x.id === id);
  if (!inc) return null;
  inc.status = "resolved";
  inc.resolvedAt = new Date().toISOString();
  writeFileSync(FILE, JSON.stringify(arr, null, 2), "utf8");
  return inc;
}

export function resolveAllForConnector(connectorId: string) {
  const arr = listIncidents();
  let changed = false;
  arr.forEach(inc => {
    if (inc.connectorId === connectorId && inc.status !== "resolved") {
      inc.status = "resolved";
      inc.resolvedAt = new Date().toISOString();
      changed = true;
    }
  });
  if (changed) writeFileSync(FILE, JSON.stringify(arr, null, 2), "utf8");
}
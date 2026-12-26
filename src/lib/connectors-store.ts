import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";

export type ConnectorStatus = "active" | "degraded" | "down";
export type ConnectorType = "mobile_money" | "card";

export type Connector = {
  id: string;
  code: string;
  name: string;
  type: ConnectorType;
  status: ConnectorStatus;
  priority: number;
  successRate: number;
  avgLatencyMs: number;
  tx24h: number;
  failures24h: number;
  environment: "live" | "sandbox";
  lastIncidentAt?: string;
  lastIncidentReason?: string;
};

export type RoutingRule = {
  id: string;
  operatorCode: string;
  operatorName: string;
  primaryConnectorId: string;
  fallbackConnectorId: string | null;
  thresholdPct: number;
  cooldownSeconds: number;
  enabled: boolean;
};

const DATA_DIR = (process.env.DATA_DIR || join(process.cwd(), "data"));
const CONN_FILE = join(DATA_DIR, "connectors.json");
const RULE_FILE = join(DATA_DIR, "routing-rules.json");

function ensure() {
  if (!existsSync(/*turbopackIgnore: true*/ DATA_DIR)) mkdirSync(/*turbopackIgnore: true*/ DATA_DIR, { recursive: true });
  if (!existsSync(CONN_FILE)) {
    const list: Connector[] = [
      { id: "conn_orange", code: "orange_money", name: "Orange Money", type: "mobile_money", status: "active", priority: 1, successRate: 99.2, avgLatencyMs: 245, tx24h: 1842, failures24h: 15, environment: "live" },
      { id: "conn_moov", code: "moov_money", name: "Moov Money", type: "mobile_money", status: "active", priority: 2, successRate: 98.1, avgLatencyMs: 312, tx24h: 847, failures24h: 16, environment: "live" },
      { id: "conn_telecel", code: "telecel_money", name: "Telecel Money", type: "mobile_money", status: "degraded", priority: 3, successRate: 94.5, avgLatencyMs: 512, tx24h: 623, failures24h: 34, environment: "live", lastIncidentAt: new Date(Date.now() - 3600000).toISOString(), lastIncidentReason: "Latence anormalement elevee" },
      { id: "conn_wave", code: "wave", name: "Wave", type: "mobile_money", status: "down", priority: 4, successRate: 0, avgLatencyMs: 0, tx24h: 0, failures24h: 0, environment: "sandbox", lastIncidentReason: "Prevu pour 2027 - pas encore live" },
      { id: "conn_visa", code: "card_visa", name: "Visa / Mastercard", type: "card", status: "active", priority: 2, successRate: 96.8, avgLatencyMs: 1240, tx24h: 214, failures24h: 7, environment: "live" },
    ];
    writeFileSync(CONN_FILE, JSON.stringify(list, null, 2), "utf8");
  }
  if (!existsSync(RULE_FILE)) {
    const rules: RoutingRule[] = [
      { id: "rule_orange", operatorCode: "orange_money", operatorName: "Orange Money", primaryConnectorId: "conn_orange", fallbackConnectorId: "conn_moov", thresholdPct: 95, cooldownSeconds: 300, enabled: true },
      { id: "rule_moov", operatorCode: "moov_money", operatorName: "Moov Money", primaryConnectorId: "conn_moov", fallbackConnectorId: "conn_orange", thresholdPct: 95, cooldownSeconds: 300, enabled: true },
      { id: "rule_telecel", operatorCode: "telecel_money", operatorName: "Telecel Money", primaryConnectorId: "conn_telecel", fallbackConnectorId: "conn_orange", thresholdPct: 92, cooldownSeconds: 600, enabled: true },
      { id: "rule_visa", operatorCode: "card_visa", operatorName: "Carte bancaire", primaryConnectorId: "conn_visa", fallbackConnectorId: null, thresholdPct: 90, cooldownSeconds: 300, enabled: true },
      { id: "rule_wave", operatorCode: "wave", operatorName: "Wave", primaryConnectorId: "conn_wave", fallbackConnectorId: null, thresholdPct: 95, cooldownSeconds: 300, enabled: false },
    ];
    writeFileSync(RULE_FILE, JSON.stringify(rules, null, 2), "utf8");
  }
}

export function listConnectors(): Connector[] {
  ensure();
  try { return JSON.parse(readFileSync(CONN_FILE, "utf8")); } catch { return []; }
}

export function listRules(): RoutingRule[] {
  ensure();
  try { return JSON.parse(readFileSync(RULE_FILE, "utf8")); } catch { return []; }
}

export function updateConnector(id: string, patch: Partial<Connector>): Connector | null {
  const arr = listConnectors();
  const c = arr.find(x => x.id === id);
  if (!c) return null;
  Object.assign(c, patch);
  if (patch.status === "active") {
    c.lastIncidentAt = undefined;
    c.lastIncidentReason = undefined;
  }
  writeFileSync(CONN_FILE, JSON.stringify(arr, null, 2), "utf8");
  return c;
}

export function updateRule(id: string, patch: Partial<RoutingRule>): RoutingRule | null {
  const arr = listRules();
  const r = arr.find(x => x.id === id);
  if (!r) return null;
  Object.assign(r, patch);
  writeFileSync(RULE_FILE, JSON.stringify(arr, null, 2), "utf8");
  return r;
}
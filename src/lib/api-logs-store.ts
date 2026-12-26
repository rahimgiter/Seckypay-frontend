import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";
import { randomBytes } from "crypto";

export type ApiLog = {
  id: string;
  method: string;
  path: string;
  status: number;
  latencyMs: number;
  ip: string;
  env: "sandbox" | "live";
  apiKeyId?: string;
  requestId: string;
  error?: string;
  createdAt: string;
};

const DATA_DIR = (process.env.DATA_DIR || join(process.cwd(), "data"));
const DATA_FILE = join(DATA_DIR, "api-logs.json");

function ensure() {
  if (!existsSync(/*turbopackIgnore: true*/ DATA_DIR)) mkdirSync(/*turbopackIgnore: true*/ DATA_DIR, { recursive: true });
  if (!existsSync(DATA_FILE)) {
    const seed: ApiLog[] = [];
    const now = Date.now();
    const items = [
      { method: "POST", path: "/v1/collect", status: 200, latencyMs: 342, ip: "41.203.72.10", env: "sandbox" as const },
      { method: "GET",  path: "/v1/transactions/tx_8f3a2b", status: 200, latencyMs: 89, ip: "41.203.72.10", env: "sandbox" as const },
      { method: "POST", path: "/v1/payout", status: 422, latencyMs: 156, ip: "41.203.72.10", env: "sandbox" as const, error: "INSUFFICIENT_BALANCE" },
      { method: "POST", path: "/v1/collect", status: 201, latencyMs: 428, ip: "102.64.18.55", env: "live" as const },
      { method: "GET",  path: "/v1/balance", status: 200, latencyMs: 64, ip: "102.64.18.55", env: "live" as const },
      { method: "POST", path: "/v1/withdraw", status: 200, latencyMs: 512, ip: "41.203.72.10", env: "live" as const },
      { method: "GET",  path: "/v1/transactions", status: 200, latencyMs: 178, ip: "102.64.18.55", env: "live" as const },
      { method: "POST", path: "/v1/collect", status: 400, latencyMs: 92, ip: "41.203.72.10", env: "sandbox" as const, error: "INVALID_AMOUNT" },
    ];
    items.forEach((it, i) => {
      seed.push({
        id: "log_" + randomBytes(6).toString("hex"),
        method: it.method,
        path: it.path,
        status: it.status,
        latencyMs: it.latencyMs,
        ip: it.ip,
        env: it.env,
        requestId: "req_" + randomBytes(6).toString("hex"),
        error: it.error,
        createdAt: new Date(now - (i + 1) * 42000 - Math.random() * 8000).toISOString(),
      });
    });
    writeFileSync(DATA_FILE, JSON.stringify(seed, null, 2), "utf8");
  }
}

export function listLogs(): ApiLog[] {
  ensure();
  try { return JSON.parse(readFileSync(DATA_FILE, "utf8")) as ApiLog[]; }
  catch { return []; }
}

export function addLog(input: Omit<ApiLog, "id" | "createdAt" | "requestId">): ApiLog {
  ensure();
  const arr = listLogs();
  const log: ApiLog = {
    id: "log_" + randomBytes(6).toString("hex"),
    requestId: "req_" + randomBytes(6).toString("hex"),
    createdAt: new Date().toISOString(),
    ...input,
  };
  arr.unshift(log);
  writeFileSync(DATA_FILE, JSON.stringify(arr.slice(0, 500), null, 2), "utf8");
  return log;
}
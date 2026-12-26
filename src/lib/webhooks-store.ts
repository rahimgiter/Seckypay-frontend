import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";
import { randomBytes } from "crypto";

export type WebhookEvent =
  | "collect.confirmed" | "collect.failed"
  | "payout.confirmed" | "payout.failed"
  | "withdraw.confirmed" | "withdraw.failed"
  | "refund.created"
  | "settlement.completed";

export type Webhook = {
  id: string;
  url: string;
  secret: string;
  events: WebhookEvent[];
  active: boolean;
  createdAt: string;
  lastDeliveryAt: string | null;
  lastDeliveryStatus: number | null;
};

export type Delivery = {
  id: string;
  webhookId: string;
  event: string;
  url: string;
  status: number;
  latencyMs: number;
  attempt: number;
  createdAt: string;
  error?: string;
};

const DATA_DIR = (process.env.DATA_DIR || join(process.cwd(), "data"));
const DATA_FILE = join(DATA_DIR, "webhooks.json");
const DELIV_FILE = join(DATA_DIR, "webhook-deliveries.json");

function ensureFiles() {
  if (!existsSync(/*turbopackIgnore: true*/ DATA_DIR)) mkdirSync(/*turbopackIgnore: true*/ DATA_DIR, { recursive: true });
  if (!existsSync(DATA_FILE)) writeFileSync(DATA_FILE, "[]", "utf8");
  if (!existsSync(DELIV_FILE)) writeFileSync(DELIV_FILE, "[]", "utf8");
}

export function listWebhooks(): Webhook[] {
  ensureFiles();
  try { return JSON.parse(readFileSync(DATA_FILE, "utf8")) as Webhook[]; }
  catch { return []; }
}

export function saveWebhooks(arr: Webhook[]) {
  ensureFiles();
  writeFileSync(DATA_FILE, JSON.stringify(arr, null, 2), "utf8");
}

export function listDeliveries(webhookId?: string): Delivery[] {
  ensureFiles();
  try {
    const arr = JSON.parse(readFileSync(DELIV_FILE, "utf8")) as Delivery[];
    return webhookId ? arr.filter(d => d.webhookId === webhookId) : arr;
  } catch { return []; }
}

export function saveDeliveries(arr: Delivery[]) {
  ensureFiles();
  writeFileSync(DELIV_FILE, JSON.stringify(arr.slice(-500), null, 2), "utf8");
}

export function createWebhook(url: string, events: WebhookEvent[]): Webhook {
  const arr = listWebhooks();
  const w: Webhook = {
    id: "wh_" + randomBytes(8).toString("hex"),
    url: url.trim(),
    secret: "whsec_" + randomBytes(24).toString("hex"),
    events,
    active: true,
    createdAt: new Date().toISOString(),
    lastDeliveryAt: null,
    lastDeliveryStatus: null,
  };
  arr.push(w);
  saveWebhooks(arr);
  return w;
}

export function updateWebhook(id: string, patch: Partial<Pick<Webhook, "url" | "events" | "active">>): Webhook | null {
  const arr = listWebhooks();
  const w = arr.find(x => x.id === id);
  if (!w) return null;
  if (patch.url !== undefined) w.url = patch.url.trim();
  if (patch.events !== undefined) w.events = patch.events;
  if (patch.active !== undefined) w.active = patch.active;
  saveWebhooks(arr);
  return w;
}

export function deleteWebhook(id: string): boolean {
  const arr = listWebhooks();
  const idx = arr.findIndex(x => x.id === id);
  if (idx < 0) return false;
  arr.splice(idx, 1);
  saveWebhooks(arr);
  return true;
}

export function recordDelivery(d: Delivery) {
  const arr = listDeliveries();
  arr.push(d);
  saveDeliveries(arr);
  const whs = listWebhooks();
  const w = whs.find(x => x.id === d.webhookId);
  if (w) {
    w.lastDeliveryAt = d.createdAt;
    w.lastDeliveryStatus = d.status;
    saveWebhooks(whs);
  }
}
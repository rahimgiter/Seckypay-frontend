import { NextResponse } from "next/server";
import { listWebhooks, createWebhook, WebhookEvent } from "@/lib/webhooks-store";

const ALLOWED: WebhookEvent[] = [
  "collect.confirmed","collect.failed",
  "payout.confirmed","payout.failed",
  "withdraw.confirmed","withdraw.failed",
  "refund.created","settlement.completed",
];

export async function GET() {
  const hooks = listWebhooks().map(w => ({
    id: w.id, url: w.url,
    secretMasked: w.secret.slice(0, 10) + "..." + w.secret.slice(-4),
    events: w.events, active: w.active,
    createdAt: w.createdAt, lastDeliveryAt: w.lastDeliveryAt, lastDeliveryStatus: w.lastDeliveryStatus,
  }));
  return NextResponse.json({ data: hooks });
}

export async function POST(req: Request) {
  const body = await req.json();
  const url = typeof body.url === "string" ? body.url.trim() : "";
  if (!/^https:\/\//.test(url)) return NextResponse.json({ error: "https_required" }, { status: 400 });
  const events: WebhookEvent[] = Array.isArray(body.events)
    ? body.events.filter((e: string) => ALLOWED.includes(e as WebhookEvent))
    : [];
  if (events.length === 0) return NextResponse.json({ error: "no_events" }, { status: 400 });
  const w = createWebhook(url, events);
  return NextResponse.json({ data: w }, { status: 201 });
}
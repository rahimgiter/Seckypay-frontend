import { NextResponse } from "next/server";
import { listWebhooks, recordDelivery } from "@/lib/webhooks-store";
import { randomBytes } from "crypto";

export async function POST(_: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const w = listWebhooks().find(x => x.id === id);
  if (!w) return NextResponse.json({ error: "not_found" }, { status: 404 });
  const started = Date.now();
  let status = 200;
  let error: string | undefined;
  try {
    const res = await fetch(w.url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-SeckyPay-Signature": "t=" + Math.floor(Date.now()/1000) + ",v1=test_" + randomBytes(8).toString("hex"),
        "X-SeckyPay-Event": "collect.confirmed",
      },
      body: JSON.stringify({
        event: "collect.confirmed",
        test: true,
        data: { reference: "test_" + randomBytes(4).toString("hex"), amount: 1000, currency: "XOF" },
      }),
    });
    status = res.status;
  } catch (e: any) {
    status = 0;
    error = e?.message || "network_error";
  }
  const latencyMs = Date.now() - started;
  recordDelivery({
    id: "dlv_" + randomBytes(6).toString("hex"),
    webhookId: w.id, event: "collect.confirmed", url: w.url,
    status, latencyMs, attempt: 1,
    createdAt: new Date().toISOString(), error,
  });
  return NextResponse.json({ ok: status >= 200 && status < 300, status, latencyMs, error });
}
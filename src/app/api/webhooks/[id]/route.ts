import { NextResponse } from "next/server";
import { updateWebhook, deleteWebhook, WebhookEvent } from "@/lib/webhooks-store";

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const body = await req.json();
  const patch: any = {};
  if (typeof body.url === "string") {
    if (!/^https:\/\//.test(body.url.trim())) return NextResponse.json({ error: "https_required" }, { status: 400 });
    patch.url = body.url;
  }
  if (Array.isArray(body.events)) patch.events = body.events as WebhookEvent[];
  if (typeof body.active === "boolean") patch.active = body.active;
  const w = updateWebhook(id, patch);
  if (!w) return NextResponse.json({ error: "not_found" }, { status: 404 });
  return NextResponse.json({ data: w });
}

export async function DELETE(_: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const ok = deleteWebhook(id);
  if (!ok) return NextResponse.json({ error: "not_found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
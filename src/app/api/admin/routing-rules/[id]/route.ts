import { NextResponse } from "next/server";
import { updateRule } from "@/lib/connectors-store";

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const body = await req.json();
  const patch: any = {};
  if (typeof body.primaryConnectorId === "string") patch.primaryConnectorId = body.primaryConnectorId;
  if (typeof body.fallbackConnectorId === "string" || body.fallbackConnectorId === null) patch.fallbackConnectorId = body.fallbackConnectorId;
  if (typeof body.thresholdPct === "number") patch.thresholdPct = body.thresholdPct;
  if (typeof body.cooldownSeconds === "number") patch.cooldownSeconds = body.cooldownSeconds;
  if (typeof body.enabled === "boolean") patch.enabled = body.enabled;
  const r = updateRule(id, patch);
  if (!r) return NextResponse.json({ error: "not_found" }, { status: 404 });
  return NextResponse.json({ data: r });
}
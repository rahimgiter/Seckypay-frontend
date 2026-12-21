import { NextResponse } from "next/server";
import { updatePlan } from "@/lib/admin-meta-store";

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const body = await req.json();
  const patch: any = {};
  if (typeof body.commissionPct === "number") patch.commissionPct = body.commissionPct;
  if (typeof body.fixedFee === "number") patch.fixedFee = body.fixedFee;
  if (typeof body.monthlyFee === "number") patch.monthlyFee = body.monthlyFee;
  if (typeof body.description === "string") patch.description = body.description;
  if (typeof body.active === "boolean") patch.active = body.active;
  if (Array.isArray(body.features)) patch.features = body.features;
  const p = updatePlan(id, patch);
  if (!p) return NextResponse.json({ error: "not_found" }, { status: 404 });
  return NextResponse.json({ data: p });
}
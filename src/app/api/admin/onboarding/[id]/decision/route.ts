import { NextResponse } from "next/server";
import { makeDecision } from "@/lib/admin-store";
import type { DossierStatus } from "@/lib/compliance-store";

export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const body = await req.json();
  const decision = body.decision as DossierStatus;
  const notes = body.notes as string | undefined;
  const allowed: DossierStatus[] = ["APPROVED_SANDBOX", "APPROVED_PRODUCTION", "REJECTED", "MORE_INFO_REQUIRED"];
  if (!allowed.includes(decision)) return NextResponse.json({ error: "invalid_decision" }, { status: 400 });
  const updated = makeDecision(id, decision, notes);
  if (!updated) return NextResponse.json({ error: "not_found" }, { status: 404 });
  return NextResponse.json({ data: updated });
}
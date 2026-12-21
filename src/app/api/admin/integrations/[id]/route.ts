import { NextResponse } from "next/server";
import { updateIntegration } from "@/lib/admin-meta-store";

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const body = await req.json();
  const patch: any = {};
  if (typeof body.enabled === "boolean") patch.enabled = body.enabled;
  if (body.config && typeof body.config === "object") patch.config = body.config;
  if (typeof body.lastError === "string") patch.lastError = body.lastError;
  const i = updateIntegration(id, patch);
  if (!i) return NextResponse.json({ error: "not_found" }, { status: 404 });
  return NextResponse.json({ data: i });
}
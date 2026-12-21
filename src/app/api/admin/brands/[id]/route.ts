import { NextResponse } from "next/server";
import { updateBrand } from "@/lib/admin-meta-store";

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const body = await req.json();
  const patch: any = {};
  if (typeof body.name === "string") patch.name = body.name;
  if (typeof body.primaryColor === "string") patch.primaryColor = body.primaryColor;
  if (typeof body.secondaryColor === "string") patch.secondaryColor = body.secondaryColor;
  if (typeof body.domain === "string") patch.domain = body.domain;
  if (typeof body.emailFooter === "string") patch.emailFooter = body.emailFooter;
  if (typeof body.active === "boolean") patch.active = body.active;
  const b = updateBrand(id, patch);
  if (!b) return NextResponse.json({ error: "not_found" }, { status: 404 });
  return NextResponse.json({ data: b });
}
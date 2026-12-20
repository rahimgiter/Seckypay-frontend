import { NextResponse } from "next/server";
import { getCompany, updateCompany } from "@/lib/admin-store";

export async function GET(_: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const c = getCompany(id);
  if (!c) return NextResponse.json({ error: "not_found" }, { status: 404 });
  return NextResponse.json({ data: c });
}

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const body = await req.json();
  const patch: any = {};
  if (typeof body.status === "string") patch.status = body.status;
  if (body.status === "suspended") {
    patch.suspendedAt = new Date().toISOString();
    patch.suspendedReason = body.suspendedReason || "Suspendu par un admin";
  }
  if (body.status === "active") {
    patch.suspendedAt = undefined;
    patch.suspendedReason = undefined;
  }
  const c = updateCompany(id, patch);
  if (!c) return NextResponse.json({ error: "not_found" }, { status: 404 });
  return NextResponse.json({ data: c });
}
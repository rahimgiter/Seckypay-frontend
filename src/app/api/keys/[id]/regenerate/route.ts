import { NextResponse } from "next/server";
import { regenerateSecret } from "@/lib/apikeys-store";

export async function POST(_: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const k = regenerateSecret(id);
  if (!k) return NextResponse.json({ error: "not_found" }, { status: 404 });
  return NextResponse.json({ data: { secretKey: k.secretKey } });
}
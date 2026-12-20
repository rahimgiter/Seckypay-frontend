import { NextResponse } from "next/server";
import { resolveIncident } from "@/lib/incidents-store";

export async function POST(_: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const inc = resolveIncident(id);
  if (!inc) return NextResponse.json({ error: "not_found" }, { status: 404 });
  return NextResponse.json({ data: inc });
}
import { NextResponse } from "next/server";
import { listDeliveries } from "@/lib/webhooks-store";

export async function GET(_: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const arr = listDeliveries(id).sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 50);
  return NextResponse.json({ data: arr });
}
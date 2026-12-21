import { NextResponse } from "next/server";
import { listIntegrations } from "@/lib/admin-meta-store";

export async function GET() {
  return NextResponse.json({ data: listIntegrations() });
}
import { NextResponse } from "next/server";
import { listPlans } from "@/lib/admin-meta-store";

export async function GET() {
  return NextResponse.json({ data: listPlans() });
}
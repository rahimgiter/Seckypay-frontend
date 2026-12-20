import { NextResponse } from "next/server";
import { listPendingOnboarding } from "@/lib/admin-store";

export async function GET() {
  return NextResponse.json({ data: listPendingOnboarding() });
}
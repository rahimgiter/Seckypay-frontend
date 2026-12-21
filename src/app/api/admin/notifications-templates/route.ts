import { NextResponse } from "next/server";
import { listNotif } from "@/lib/admin-meta-store";

export async function GET() {
  return NextResponse.json({ data: listNotif() });
}
import { NextResponse } from "next/server";
import { listRules } from "@/lib/connectors-store";

export async function GET() {
  return NextResponse.json({ data: listRules() });
}
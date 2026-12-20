import { NextResponse } from "next/server";
import { listConnectors } from "@/lib/connectors-store";

export async function GET() {
  return NextResponse.json({ data: listConnectors() });
}
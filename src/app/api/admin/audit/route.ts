import { NextResponse } from "next/server";
import { listAuditLogs } from "@/lib/audit-store";

export async function GET() {
  const logs = listAuditLogs().sort((a, b) => b.timestamp.localeCompare(a.timestamp));
  return NextResponse.json({ data: logs });
}
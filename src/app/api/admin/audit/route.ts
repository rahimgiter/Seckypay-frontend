import { NextResponse } from "next/server";
import { listAuditLogs } from "@/lib/audit-store";

export async function GET() {
  const logs = await listAuditLogs(); // tri déjà fait par Prisma (orderBy timestamp desc)
  return NextResponse.json({ data: logs });
}
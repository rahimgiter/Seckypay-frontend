import { NextResponse } from "next/server";
import { listInvoices } from "@/lib/finances-store";

export async function GET() {
  const invoices = listInvoices().sort((a, b) => b.period.localeCompare(a.period));
  const totalPending = invoices.filter(i => i.status !== "PAID").reduce((s, i) => s + i.totalDue, 0);
  const totalPaid = invoices.filter(i => i.status === "PAID").reduce((s, i) => s + i.totalDue, 0);
  return NextResponse.json({ data: { invoices, totals: { pending: totalPending, paid: totalPaid } } });
}
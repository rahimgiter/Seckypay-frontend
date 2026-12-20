import { NextResponse } from "next/server";
import { listLedger, balances } from "@/lib/finances-store";

export async function GET() {
  const ledger = listLedger();
  const bal = balances();
  return NextResponse.json({ data: { balances: bal, ledger } });
}
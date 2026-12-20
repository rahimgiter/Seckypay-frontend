import { NextResponse } from "next/server";
import { listWithdrawals, addWithdrawal, balances } from "@/lib/finances-store";

export async function GET() {
  return NextResponse.json({ data: listWithdrawals() });
}

export async function POST(req: Request) {
  const body = await req.json();
  const amount = Number(body.amount);
  const dest = body.destination;
  if (!amount || amount < 1000) return NextResponse.json({ error: "INVALID_AMOUNT", message: "Le montant minimum est de 1 000 XOF" }, { status: 422 });
  if (!dest || !dest.number) return NextResponse.json({ error: "MISSING_DESTINATION" }, { status: 422 });
  const bal = balances();
  if (amount > bal.available) return NextResponse.json({ error: "INSUFFICIENT_BALANCE", message: "Solde disponible insuffisant" }, { status: 422 });
  const w = addWithdrawal(amount, dest);
  return NextResponse.json({ data: w }, { status: 201 });
}
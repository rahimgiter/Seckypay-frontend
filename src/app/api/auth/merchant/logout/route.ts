import { NextResponse } from "next/server";
import { MERCHANT_SESSION_COOKIE } from "@/lib/merchant-auth-store";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(MERCHANT_SESSION_COOKIE);
  return res;
}
import { NextResponse } from "next/server";
import { verifyMerchantPassword } from "@/lib/users-store";
import { signMerchantToken, MERCHANT_SESSION_COOKIE, MERCHANT_SESSION_TTL_MIN } from "@/lib/merchant-auth-store";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!email || !password) {
      return NextResponse.json({ error: "missing_fields" }, { status: 400 });
    }

    const user = await verifyMerchantPassword(email, password);
    if (!user) {
      return NextResponse.json({ error: "invalid_credentials" }, { status: 401 });
    }
    if (user.status !== "active") {
      return NextResponse.json({ error: "account_suspended" }, { status: 403 });
    }

    const token = signMerchantToken({ id: user.id, email: user.email, fullName: user.fullName });

    const res = NextResponse.json({
      ok: true,
      user: { id: user.id, email: user.email, fullName: user.fullName, profileType: user.profileType },
    });

    res.cookies.set(MERCHANT_SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: MERCHANT_SESSION_TTL_MIN * 60,
      path: "/",
    });

    return res;
  } catch (err: any) {
    console.error("[POST /api/auth/merchant/login] ERROR:", err?.message || err);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
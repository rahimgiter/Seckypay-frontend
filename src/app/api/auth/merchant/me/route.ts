import { NextResponse } from "next/server";
import { MERCHANT_SESSION_COOKIE, verifyMerchantToken } from "@/lib/merchant-auth-store";
import { getUserById } from "@/lib/users-store";

export async function GET(req: Request) {
  const cookie = req.headers.get("cookie") || "";
  const match = cookie.match(new RegExp(MERCHANT_SESSION_COOKIE + "=([^;]+)"));
  const token = match?.[1];
  const payload = verifyMerchantToken(token);
  if (!payload) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const user = await getUserById(payload.adminId);
  if (!user) {
    return NextResponse.json({ error: "user_not_found" }, { status: 401 });
  }
  return NextResponse.json({
    user: {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      phone: user.phone,
      profileType: user.profileType,
      status: user.status,
    },
  });
}
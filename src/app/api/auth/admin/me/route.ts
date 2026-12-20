import { NextResponse } from "next/server";
import { SESSION_COOKIE, verifyToken } from "@/lib/auth-store";

export async function GET(req: Request) {
  const cookie = req.headers.get("cookie") || "";
  const m = cookie.match(new RegExp(SESSION_COOKIE + "=([^;]+)"));
  if (!m) return NextResponse.json({ error: "no_session" }, { status: 401 });
  const payload = verifyToken(m[1]);
  if (!payload) return NextResponse.json({ error: "invalid_session" }, { status: 401 });
  return NextResponse.json({
    admin: {
      id: payload.adminId,
      email: payload.email,
      name: payload.name,
      role: payload.role,
    },
    exp: payload.exp,
  });
}
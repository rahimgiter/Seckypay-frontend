import { NextResponse } from "next/server";
import { SESSION_COOKIE, verifyToken } from "@/lib/auth-store";
import { addAuditLog } from "@/lib/audit-store";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "0.0.0.0";
  const cookie = req.headers.get("cookie") || "";
  const m = cookie.match(new RegExp(SESSION_COOKIE + "=([^;]+)"));
  if (m) {
    const payload = verifyToken(m[1]);
    if (payload) {
      await addAuditLog({
        actor: payload.email, actorRole: payload.role,
        action: "company_decision",
        targetId: payload.adminId, targetType: "auth",
        details: "Deconnexion admin",
        ip,
      });
    }
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, "", { httpOnly: true, sameSite: "strict", path: "/", maxAge: 0 });
  return res;
}
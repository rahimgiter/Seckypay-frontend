import { NextResponse } from "next/server";
import { getAdminByEmail } from "@/lib/team-store";
import { verify2FACode, signToken, SESSION_COOKIE, SESSION_TTL_MIN, resetRateLimit } from "@/lib/auth-store";
import { addAuditLog } from "@/lib/audit-store";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "0.0.0.0";
  const body = await req.json();
  const email = String(body.email || "").trim().toLowerCase();
  const code = String(body.code || "").trim();

  const admin = getAdminByEmail(email);
  if (!admin) return NextResponse.json({ error: "invalid_credentials" }, { status: 401 });

  const check = verify2FACode(email, code);
  if (!check.ok) {
    addAuditLog({
      actor: email, actorRole: admin.role,
      action: "company_decision",
      targetId: admin.id, targetType: "auth",
      details: "Code 2FA invalide (" + check.reason + ")",
      ip,
    });
    return NextResponse.json({ error: "invalid_2fa", reason: check.reason }, { status: 401 });
  }

  // Genere le token de session
  const token = signToken({
    adminId: admin.id,
    email: admin.email,
    role: admin.role,
    name: admin.name,
  });

  // Reset rate limit
  resetRateLimit(ip);

  addAuditLog({
    actor: email, actorRole: admin.role,
    action: "company_decision",
    targetId: admin.id, targetType: "auth",
    details: "Connexion admin reussie",
    ip,
  });

  const res = NextResponse.json({
    ok: true,
    admin: { id: admin.id, email: admin.email, name: admin.name, role: admin.role },
    expiresInMin: SESSION_TTL_MIN,
  });

  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: SESSION_TTL_MIN * 60,
    path: "/",
  });

  return res;
}
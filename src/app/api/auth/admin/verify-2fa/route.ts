import { NextResponse } from "next/server";
import { getAdminByEmail } from "@/lib/team-store";
import { verify2FACode, signToken, SESSION_COOKIE, SESSION_TTL_MIN, resetRateLimit, resetEmailRateLimit } from "@/lib/auth-store";
import { addAuditLog } from "@/lib/audit-store";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "0.0.0.0";
  const body = await req.json();
  const email = String(body.email || "").trim().toLowerCase();
  const code = String(body.code || "").trim();

  const admin = await getAdminByEmail(email);
  if (!admin) return NextResponse.json({ error: "invalid_credentials" }, { status: 401 });

  const check = verify2FACode(email, code);
  console.log("============================================================");
  console.log("[VERIFY-2FA DEBUG]");
  console.log("  email recu  : " + email);
  console.log("  code recu   : " + code);
  console.log("  check.ok    : " + check.ok);
  console.log("  check.reason: " + (check.reason || "(aucun)"));
  try {
    const fs = require("fs");
    const path = require("path");
    const f = path.join(process.cwd(), "data", "last-2fa-code.txt");
    if (fs.existsSync(f)) {
      console.log("  fichier 2fa : " + fs.readFileSync(f, "utf8").replace(/\s+/g, " "));
    }
  } catch (e) { console.log("  (lecture last-2fa-code.txt: " + e + ")"); }
  console.log("============================================================");
  if (!check.ok) {
    await addAuditLog({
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

  // Reset rate limits
  resetRateLimit(ip);
  resetEmailRateLimit(email);

  await addAuditLog({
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
import { NextResponse } from "next/server";
import { getAdminByEmail } from "@/lib/team-store";
import { checkAdminPassword } from "@/lib/admin-passwords";
import { checkRateLimit, issue2FACode, isAdminPanelLocked } from "@/lib/auth-store";
import { addAuditLog } from "@/lib/audit-store";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "0.0.0.0";

  // Global lock
  const locked = isAdminPanelLocked();
  if (locked.locked) {
    return NextResponse.json({ error: "panel_locked", message: locked.reason }, { status: 503 });
  }

  // Rate limit
  const rl = checkRateLimit(ip);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "rate_limited", message: "Trop de tentatives. Reessayez dans " + Math.ceil(rl.resetIn / 60000) + " min." },
      { status: 429 }
    );
  }

  const body = await req.json();
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");

  if (!email || !password) {
    return NextResponse.json({ error: "missing_fields" }, { status: 400 });
  }

  const admin = getAdminByEmail(email);
  if (!admin) {
    // Ne pas révéler si l'email existe ou pas
    addAuditLog({
      actor: email, actorRole: "unknown",
      action: "company_decision",
      targetId: "-", targetType: "auth",
      details: "Tentative login admin echouee (email inconnu)",
      ip,
    });
    return NextResponse.json({ error: "invalid_credentials" }, { status: 401 });
  }

  if (admin.status !== "active") {
    return NextResponse.json({ error: "account_suspended" }, { status: 403 });
  }

  if (!checkAdminPassword(email, password)) {
    addAuditLog({
      actor: email, actorRole: admin.role,
      action: "company_decision",
      targetId: admin.id, targetType: "auth",
      details: "Mot de passe incorrect",
      ip,
    });
    return NextResponse.json({ error: "invalid_credentials" }, { status: 401 });
  }

  // OK - issue 2FA code
  const code = issue2FACode(email, admin.id);

  addAuditLog({
    actor: email, actorRole: admin.role,
    action: "company_decision",
    targetId: admin.id, targetType: "auth",
    details: "Mot de passe valide - code 2FA emis",
    ip,
  });

  // DEV: expose le code dans la reponse (en prod, envoyé par email!)
  const devExpose = process.env.NODE_ENV !== "production";

  return NextResponse.json({
    ok: true,
    requires2FA: true,
    email: admin.email,
    dev2FACode: devExpose ? code : undefined,
    message: devExpose
      ? "Mode DEV : code 2FA visible dans la reponse. En prod, il sera envoye par email."
      : "Un code a 6 chiffres vous a ete envoye par email.",
  });
}
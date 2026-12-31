import { writeFileSync, mkdirSync, existsSync } from "fs";
import { join } from "path";
import { NextResponse } from "next/server";
import { getAdminByEmail } from "@/lib/team-store";
import { checkAdminPassword } from "@/lib/admin-passwords";
import { checkRateLimit, checkEmailRateLimit, issue2FACode, isAdminPanelLocked } from "@/lib/auth-store";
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

  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  }
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");

  if (!email || !password) {
    return NextResponse.json({ error: "missing_fields" }, { status: 400 });
  }

  // Email rate limit (anti brute-force cross-IP)
  const emailRl = checkEmailRateLimit(email);
  if (!emailRl.allowed) {
    await addAuditLog({
      actor: email, actorRole: "unknown",
      action: "admin_login_failed",
      targetId: "-", targetType: "auth",
      details: "Rate limit email atteint",
      ip,
    });
    return NextResponse.json({
      error: "rate_limited_email",
      message: "Trop de tentatives pour cet email. Reessayez dans " + Math.ceil(emailRl.resetIn / 60000) + " min.",
    }, { status: 429 });
  }

  const admin = await getAdminByEmail(email);
  if (!admin) {
    // Ne pas révéler si l'email existe ou pas
    await addAuditLog({
      actor: email, actorRole: "unknown",
      action: "admin_login_failed",
      targetId: "-", targetType: "auth",
      details: "Tentative login admin echouee (email inconnu)",
      ip,
    });
    return NextResponse.json({ error: "invalid_credentials" }, { status: 401 });
  }

  if (admin.status !== "active") {
    return NextResponse.json({ error: "account_suspended" }, { status: 403 });
  }

  if (!(await checkAdminPassword(email, password))) {
    await addAuditLog({
      actor: email, actorRole: admin.role,
      action: "admin_login_failed",
      targetId: admin.id, targetType: "auth",
      details: "Mot de passe incorrect",
      ip,
    });
    return NextResponse.json({ error: "invalid_credentials" }, { status: 401 });
  }

  // OK - issue 2FA code
  const code = issue2FACode(email, admin.id);

  await addAuditLog({
    actor: email, actorRole: admin.role,
    action: "admin_login_2fa_issued",
    targetId: admin.id, targetType: "auth",
    details: "Mot de passe valide - code 2FA emis",
    ip,
  });

  // Log serveur TOUJOURS (visible via pm2 logs)
  console.log("============================================================");
  console.log("[ADMIN 2FA] Code pour " + admin.email + " : " + code + " (valide 5 min)");
  console.log("============================================================");

  // Ecrit aussi dans un fichier pour lecture facile en SSH
  try {
    const dataDir = (process.env.DATA_DIR || join(process.cwd(), "data"));
    if (!existsSync(/*turbopackIgnore: true*/ dataDir)) mkdirSync(/*turbopackIgnore: true*/ dataDir, { recursive: true });
    writeFileSync(
      join(dataDir, "last-2fa-code.txt"),
      JSON.stringify({ email: admin.email, code, expiresAt: Date.now() + 5 * 60000, createdAt: new Date().toISOString() }, null, 2),
      "utf8"
    );
  } catch (e) {
    console.error("[ADMIN 2FA] Failed to write file:", e);
  }

  // DEV: expose le code dans la reponse (en prod, email pas encore branche)
  const devExpose = process.env.ADMIN_2FA_DEV_MODE === "true" || process.env.NODE_ENV !== "production";

  return NextResponse.json({
    ok: true,
    requires2FA: true,
    email: admin.email,
    dev2FACode: devExpose ? code : undefined,
    message: devExpose
      ? "Mode DEV : code 2FA visible dans la reponse."
      : "Code 2FA genere. Consultez les logs serveur (pm2 logs) ou data/last-2fa-code.txt. Envoyez-le par email sera branche prochainement.",
  });
}
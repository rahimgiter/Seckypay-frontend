import { NextResponse } from "next/server";
import { listAdmins, addAdmin, getAdminByEmail, AdminRole } from "@/lib/team-store";
import { addAuditLog } from "@/lib/audit-store";

export async function GET() {
  const admins = await listAdmins();
  return NextResponse.json({ data: admins });
}

export async function POST(req: Request) {
  const body = await req.json();
  const email = String(body.email || "").trim().toLowerCase();
  const name = String(body.name || "");
  const role = body.role as AdminRole;
  if (!email || !email.includes("@")) return NextResponse.json({ error: "invalid_email" }, { status: 400 });
  if (!["super_admin", "compliance", "financial", "support"].includes(role)) return NextResponse.json({ error: "invalid_role" }, { status: 400 });
  if (await getAdminByEmail(email)) return NextResponse.json({ error: "email_exists" }, { status: 409 });
  const adm = await addAdmin(email, name, role);

  const actorEmail = req.headers.get("x-admin-email") || "admin@seckypay.bf";
  await addAuditLog({
    actor: actorEmail,
    actorRole: "super_admin",
    action: "team_add",
    targetId: adm.id,
    targetType: "admin",
    details: "Nouvel admin: " + adm.email + " (" + adm.role + ")",
  });

  return NextResponse.json({ data: adm }, { status: 201 });
}
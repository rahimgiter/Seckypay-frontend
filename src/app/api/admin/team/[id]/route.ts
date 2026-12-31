import { NextResponse } from "next/server";
import { getAdmin, updateAdmin, removeAdmin } from "@/lib/team-store";
import { addAuditLog } from "@/lib/audit-store";

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const body = await req.json();
  const patch: any = {};
  if (typeof body.name === "string") patch.name = body.name;
  if (typeof body.role === "string") patch.role = body.role;
  if (typeof body.status === "string") patch.status = body.status;
  const adm = await updateAdmin(id, patch);
  if (!adm) return NextResponse.json({ error: "not_found" }, { status: 404 });

  const actorEmail = req.headers.get("x-admin-email") || "admin@seckypay.bf";
  await addAuditLog({
    actor: actorEmail,
    actorRole: "super_admin",
    action: "team_update",
    targetId: adm.id,
    targetType: "admin",
    details: "Admin " + adm.email + " modifie: " + JSON.stringify(patch),
  });

  return NextResponse.json({ data: adm });
}

export async function DELETE(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const adm = await getAdmin(id);
  if (!adm) return NextResponse.json({ error: "not_found" }, { status: 404 });
  if (adm.email === "admin@seckypay.bf") return NextResponse.json({ error: "cannot_remove_main_admin" }, { status: 400 });
  const ok = await removeAdmin(id);
  if (!ok) return NextResponse.json({ error: "not_found" }, { status: 404 });

  const actorEmail = req.headers.get("x-admin-email") || "admin@seckypay.bf";
  await addAuditLog({
    actor: actorEmail,
    actorRole: "super_admin",
    action: "team_remove",
    targetId: adm.id,
    targetType: "admin",
    details: "Admin supprime: " + adm.email,
  });

  return NextResponse.json({ ok: true });
}
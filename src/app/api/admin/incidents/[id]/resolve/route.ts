import { NextResponse } from "next/server";
import { resolveIncident } from "@/lib/incidents-store";
import { addAuditLog } from "@/lib/audit-store";
import { getAdminByEmail } from "@/lib/team-store";

export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const inc = resolveIncident(id);
  if (!inc) return NextResponse.json({ error: "not_found" }, { status: 404 });

  const actorEmail = req.headers.get("x-admin-email") || "admin@seckypay.bf";
  const actor = await getAdminByEmail(actorEmail);
  await addAuditLog({
    actor: actorEmail,
    actorRole: actor?.role || "unknown",
    action: "incident_resolve",
    targetId: inc.id,
    targetType: "incident",
    details: inc.title + " (" + inc.connectorName + ") marque comme resolu",
  });

  return NextResponse.json({ data: inc });
}
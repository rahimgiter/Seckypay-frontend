import { NextResponse } from "next/server";
import { updateConnector } from "@/lib/connectors-store";
import { createIncident, listIncidents, resolveAllForConnector } from "@/lib/incidents-store";
import { addAuditLog } from "@/lib/audit-store";
import { getAdminByEmail } from "@/lib/team-store";

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const body = await req.json();
  const newStatus = body.status as string;
  const reason = body.incidentReason as string | undefined;

  const c = updateConnector(id, {
    status: newStatus as any,
    lastIncidentReason: reason,
    lastIncidentAt: (newStatus === "degraded" || newStatus === "down") ? new Date().toISOString() : undefined,
  });

  if (!c) return NextResponse.json({ error: "not_found" }, { status: 404 });

  if (newStatus === "degraded" || newStatus === "down") {
    const existing = listIncidents().find(i => i.connectorId === id && i.status !== "resolved");
    if (!existing) {
      createIncident(
        id, c.name,
        reason || ("Connecteur en etat " + newStatus),
        reason || ("Le connecteur " + c.name + " est passe en etat " + newStatus),
        newStatus === "down" ? "critical" : "high"
      );
    }
  } else if (newStatus === "active") {
    resolveAllForConnector(id);
  }

  const actorEmail = req.headers.get("x-admin-email") || "admin@seckypay.bf";
  const actor = await getAdminByEmail(actorEmail);
  await addAuditLog({
    actor: actorEmail,
    actorRole: actor?.role || "unknown",
    action: "connector_status",
    targetId: c.id,
    targetType: "connector",
    details: c.name + " -> " + newStatus + (reason ? " (" + reason + ")" : ""),
  });

  return NextResponse.json({ data: c });
}
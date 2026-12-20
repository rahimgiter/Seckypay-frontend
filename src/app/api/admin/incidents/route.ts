import { NextResponse } from "next/server";
import { listIncidents, createIncident } from "@/lib/incidents-store";

export async function GET() {
  const arr = listIncidents().sort((a, b) => b.startedAt.localeCompare(a.startedAt));
  return NextResponse.json({ data: arr });
}

export async function POST(req: Request) {
  const body = await req.json();
  const connectorId = String(body.connectorId || "");
  const connectorName = String(body.connectorName || connectorId);
  const title = String(body.title || "Incident manuel");
  const description = String(body.description || "");
  const severity = (body.severity || "medium") as "low" | "medium" | "high" | "critical";
  if (!connectorId) return NextResponse.json({ error: "connector_required" }, { status: 400 });
  const inc = createIncident(connectorId, connectorName, title, description, severity);
  return NextResponse.json({ data: inc }, { status: 201 });
}
import { NextResponse } from "next/server";
import { listConnectors } from "@/lib/connectors-store";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const connectors = (listConnectors() || []) as any[];
    const safe = connectors.map((c) => ({
      code: String(c.code || ""),
      name: String(c.name || c.code || "Connecteur"),
      status: String(c.status || "unknown"),
      priority: typeof c.priority === "number" ? c.priority : 0,
      successRate: typeof c.successRate === "number" ? c.successRate : 0,
      latencyMs: typeof c.latencyMs === "number" ? c.latencyMs : 0,
      tx24h: typeof c.tx24h === "number" ? c.tx24h : 0,
      fails24h: typeof c.fails24h === "number" ? c.fails24h : 0,
    }));

    const allUp = safe.length > 0 && safe.every((c) => c.status === "active" || c.status === "up");
    const anyDown = safe.some((c) => c.status === "down" || c.status === "degraded");

    return NextResponse.json({
      overall: anyDown ? "degraded" : allUp ? "operational" : "unknown",
      updatedAt: new Date().toISOString(),
      connectors: safe,
    });
  } catch (e) {
    return NextResponse.json(
      { overall: "unknown", updatedAt: new Date().toISOString(), connectors: [] },
      { status: 200 }
    );
  }
}
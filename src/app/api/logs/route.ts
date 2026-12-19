import { NextResponse } from "next/server";
import { listLogs, addLog } from "@/lib/api-logs-store";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const method = url.searchParams.get("method");
  const env = url.searchParams.get("env");
  const statusClass = url.searchParams.get("status");
  const search = url.searchParams.get("q");

  let arr = listLogs();
  if (method && method !== "all") arr = arr.filter(l => l.method === method);
  if (env && env !== "all") arr = arr.filter(l => l.env === env);
  if (statusClass === "2xx") arr = arr.filter(l => l.status >= 200 && l.status < 300);
  if (statusClass === "4xx") arr = arr.filter(l => l.status >= 400 && l.status < 500);
  if (statusClass === "5xx") arr = arr.filter(l => l.status >= 500);
  if (search) {
    const s = search.toLowerCase();
    arr = arr.filter(l => l.path.toLowerCase().includes(s) || l.requestId.toLowerCase().includes(s));
  }
  return NextResponse.json({ data: arr.slice(0, 200) });
}

export async function POST(req: Request) {
  const body = await req.json();
  const log = addLog({
    method: body.method || "GET",
    path: body.path || "/",
    status: body.status || 200,
    latencyMs: body.latencyMs || 0,
    ip: body.ip || "0.0.0.0",
    env: body.env === "live" ? "live" : "sandbox",
    error: body.error,
    apiKeyId: body.apiKeyId,
  });
  return NextResponse.json({ data: log }, { status: 201 });
}
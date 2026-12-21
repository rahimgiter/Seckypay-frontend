import { NextResponse } from "next/server";
import { getSettings, saveSettings } from "@/lib/admin-meta-store";

export async function GET() {
  return NextResponse.json({ data: getSettings() });
}
export async function PATCH(req: Request) {
  const body = await req.json();
  const current = getSettings();
  const merged = { ...current, ...body };
  saveSettings(merged);
  return NextResponse.json({ data: merged });
}
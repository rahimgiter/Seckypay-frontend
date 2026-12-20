import { NextResponse } from "next/server";
import { getDossier, ProfileType } from "@/lib/compliance-store";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const profile = (url.searchParams.get("profil") || "entreprise") as ProfileType;
  const p: ProfileType = profile === "startup" ? "startup" : "entreprise";
  const d = getDossier(p);
  if (!d) return NextResponse.json({ error: "not_found" }, { status: 404 });
  return NextResponse.json({ data: d });
}
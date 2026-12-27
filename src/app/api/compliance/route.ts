import { NextResponse } from "next/server";
import { getDossier, updateDossierInfo, ProfileType, Dossier } from "@/lib/compliance-store";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const profile = (url.searchParams.get("profil") || "entreprise") as ProfileType;
  if (profile !== "startup" && profile !== "entreprise") {
    return NextResponse.json({ error: "invalid_profil" }, { status: 400 });
  }
  return NextResponse.json({ data: getDossier(profile) });
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const profile = (body.profil || body.profile || "entreprise") as ProfileType;
    if (profile !== "startup" && profile !== "entreprise") {
      return NextResponse.json({ error: "invalid_profil" }, { status: 400 });
    }
    const patch: Partial<Dossier> = { ...body };
    delete (patch as any).profil;
    delete (patch as any).profile;
    const d = updateDossierInfo(profile, patch);
    return NextResponse.json({ data: d });
  } catch (err: any) {
    console.error("[PATCH /api/compliance] ERROR:", err?.message || err);
    console.error("[PATCH /api/compliance] STACK:", err?.stack);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
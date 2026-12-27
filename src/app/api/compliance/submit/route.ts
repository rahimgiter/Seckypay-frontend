import { NextResponse } from "next/server";
import { getDossier, saveDossier, ProfileType, Dossier } from "@/lib/compliance-store";

type CheckResult = { ok: boolean; missingFields: string[]; missingDocs: string[] };

function checkDossier(profile: ProfileType, d: Dossier): CheckResult {
  const missingFields: string[] = [];
  const missingDocs: string[] = [];

  // Champs obligatoires communs
  if (!d.companyName?.trim()) missingFields.push("Dénomination");
  if (!d.legalRepName?.trim()) missingFields.push("Nom du représentant");
  if (!d.legalRepEmail?.trim()) missingFields.push("Email du représentant");
  if (!d.legalRepPhone?.trim()) missingFields.push("Téléphone du représentant");
  if (!d.city?.trim()) missingFields.push("Ville");
  if (!d.sector?.trim()) missingFields.push("Secteur");

  if (profile === "entreprise") {
    if (!d.legalForm?.trim()) missingFields.push("Forme juridique");
    if (!d.headquartersAddress?.trim()) missingFields.push("Adresse du siège");
    if (!d.rccm?.trim()) missingFields.push("RCCM");
    if (!d.ifu?.trim()) missingFields.push("IFU");
    if (!d.activityDescription?.trim()) missingFields.push("Description de l'activité");
    if (!d.settlementAccount?.provider?.trim() || !d.settlementAccount?.number?.trim() || !d.settlementAccount?.holderName?.trim()) {
      missingFields.push("Compte de règlement");
    }
    if (!d.declarations?.sourceOfFunds?.trim()) missingFields.push("Origine des fonds");
    if (!d.beneficialOwners || d.beneficialOwners.length === 0) {
      missingFields.push("Bénéficiaires effectifs (au moins 1)");
    } else {
      const totalPct = d.beneficialOwners.reduce((s, b) => s + (b.ownershipPct || 0), 0);
      if (totalPct > 100) missingFields.push("Total bénéficiaires effectifs dépasse 100%");
      d.beneficialOwners.forEach((bo, idx) => {
        const p = "BO #" + (idx + 1);
        if (!bo.fullName?.trim()) missingFields.push(p + " : nom manquant");
        if (!bo.role?.trim()) missingFields.push(p + " : rôle manquant");
        if (!bo.ownershipPct || bo.ownershipPct <= 0) missingFields.push(p + " : % manquant");
        if (!bo.nationality?.trim()) missingFields.push(p + " : nationalité manquante");
        if (!bo.idNumber?.trim()) missingFields.push(p + " : n° pièce manquant");
      });
    }
  } else {
    if (!d.projectName?.trim()) missingFields.push("Nom du projet");
    if (!d.projectDescription?.trim()) missingFields.push("Description du projet");
    if (!d.startup?.useCase?.trim()) missingFields.push("Cas d'usage");
    if (!d.startup?.revenueModel?.trim()) missingFields.push("Modèle de revenus");
    if (!d.startup?.noRegistrationDeclaration) missingFields.push("Déclaration absence de structure");
    if (!d.startup?.personalCommitment) missingFields.push("Engagement personnel");
  }

  // Documents requis
  for (const doc of d.documents || []) {
    if (doc.required && doc.status !== "uploaded" && doc.status !== "verified") {
      missingDocs.push(doc.label);
    }
  }

  return {
    ok: missingFields.length === 0 && missingDocs.length === 0,
    missingFields,
    missingDocs,
  };
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const profile = (body.profil || body.profile || "entreprise") as ProfileType;
    if (profile !== "startup" && profile !== "entreprise") {
      return NextResponse.json({ error: "invalid_profil" }, { status: 400 });
    }

    const d = getDossier(profile);
    if (!d) return NextResponse.json({ error: "dossier_not_found" }, { status: 404 });

    // Déjà soumis / en revue / approuvé → pas re-soumettre
    const blockedStatuses = ["SUBMITTED", "UNDER_REVIEW", "APPROVED_SANDBOX", "APPROVED_PRODUCTION"];
    if (blockedStatuses.includes(d.status)) {
      return NextResponse.json({ error: "already_submitted", status: d.status }, { status: 409 });
    }

    const check = checkDossier(profile, d);
    if (!check.ok) {
      return NextResponse.json(
        { error: "incomplete_dossier", missingFields: check.missingFields, missingDocs: check.missingDocs },
        { status: 422 }
      );
    }

    d.status = "SUBMITTED";
    d.submittedAt = new Date().toISOString();
    saveDossier(profile, d);

    return NextResponse.json({ ok: true, data: d });
  } catch (err: any) {
    console.error("[POST /api/compliance/submit] ERROR:", err?.message || err);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
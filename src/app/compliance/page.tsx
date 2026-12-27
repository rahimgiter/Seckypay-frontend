"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft, FileCheck, Loader2, AlertTriangle, CheckCircle2, Clock,
  XCircle, Upload, FileText, Send, ShieldCheck, Calendar, Save, Pencil, X, Plus
} from "lucide-react";
import Sidebar from "@/components/Sidebar";
import BottomNav from "@/components/BottomNav";

type DocStatus = "missing" | "uploaded" | "verified" | "rejected";
type Doc = { type: string; label: string; required: boolean; status: DocStatus; fileName?: string; uploadedAt?: string; verifiedAt?: string; reason?: string };
type BO = { id: string; fullName: string; role: string; ownershipPct: number; nationality: string; idNumber: string; verified: boolean };
type Dossier = {
  id: string; profileType: "startup" | "entreprise"; status: string;
  companyName: string; rccm?: string; ifu?: string; city: string; sector: string;
  legalRepName: string; legalRepEmail: string; legalRepPhone: string;
  projectName?: string; projectDescription?: string; projectUrl?: string;
  documents: Doc[]; beneficialOwners?: BO[];
  legalForm?: string; creationDate?: string; country?: string; headquartersAddress?: string;
  legalRepRole?: string; legalRepAuthority?: string;
  activityDescription?: string; productsServices?: string; targetCustomers?: string;
  countriesServed?: string[]; sectorLicenses?: string;
  websiteUrl?: string; appUrl?: string; socialPages?: string; refundPolicy?: string; supportContact?: string;
  settlementAccount?: { type: "bank" | "momo"; provider: string; number: string; holderName: string; verified?: boolean };
  declarations?: { sourceOfFunds?: string; estimatedMonthlyVolume?: number; averageTicket?: number; transactionFrequency?: "low" | "medium" | "high" };
  startup?: { founderDob?: string; founderPresenceVerified?: boolean; useCase?: string; revenueModel?: string; targetUsers?: string; expectedFlows?: string; demoUrl?: string; noRegistrationDeclaration?: boolean; personalCommitment?: boolean; projectOwner?: string };
  createdAt: string; submittedAt?: string; reviewedAt?: string; decisionAt?: string;
  expiresAt?: string; notes?: string;
};

const STATUS_META: Record<string, { label: string; cdc: string; bg: string; text: string; Icon: any }> = {
  DRAFT:                { label: "Brouillon",             cdc: "DRAFT",                bg: "bg-neutral-100", text: "text-neutral-600",  Icon: FileText },
  SUBMITTED:            { label: "Soumis",                cdc: "SUBMITTED",            bg: "bg-blue-50",     text: "text-blue-700",     Icon: Send },
  UNDER_REVIEW:         { label: "En cours d'examen",     cdc: "UNDER_REVIEW",         bg: "bg-amber-50",    text: "text-amber-700",    Icon: Clock },
  MORE_INFO_REQUIRED:   { label: "Complément requis",     cdc: "MORE_INFO_REQUIRED",   bg: "bg-orange-50",   text: "text-orange-700",   Icon: AlertTriangle },
  APPROVED_SANDBOX:     { label: "Sandbox approuvé",      cdc: "APPROVED_SANDBOX",     bg: "bg-emerald-50",  text: "text-status-success", Icon: CheckCircle2 },
  APPROVED_PRODUCTION:  { label: "Production approuvée",  cdc: "APPROVED_PRODUCTION",  bg: "bg-emerald-50",  text: "text-status-success", Icon: CheckCircle2 },
  REJECTED:             { label: "Refusé",                cdc: "REJECTED",             bg: "bg-red-50",      text: "text-status-error", Icon: XCircle },
  SUSPENDED:            { label: "Suspendu",              cdc: "SUSPENDED",            bg: "bg-neutral-200", text: "text-neutral-700",  Icon: AlertTriangle },
};

const DOC_STATUS = {
  missing:   { label: "Manquant", bg: "bg-neutral-100", text: "text-neutral-500",  Icon: FileText },
  uploaded:  { label: "Envoyé",   bg: "bg-blue-50",     text: "text-blue-700",     Icon: Upload },
  verified:  { label: "Vérifié",  bg: "bg-emerald-50",  text: "text-status-success", Icon: CheckCircle2 },
  rejected:  { label: "Rejeté",   bg: "bg-red-50",      text: "text-status-error", Icon: XCircle },
};

function fmtDate(s?: string) {
  if (!s) return "-";
  try { return new Date(s).toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" }); }
  catch { return s; }
}

// Form state (flat) pour faciliter les inputs
type BOForm = {
  id: string;
  fullName: string;
  role: string;
  ownershipPct: string;
  nationality: string;
  idNumber: string;
};

type FormState = {
  companyName: string; rccm: string; ifu: string; city: string; sector: string;
  legalRepName: string; legalRepEmail: string; legalRepPhone: string;
  projectName: string; projectDescription: string; projectUrl: string;
  legalForm: string; creationDate: string; country: string; headquartersAddress: string;
  legalRepRole: string; legalRepAuthority: string;
  activityDescription: string; productsServices: string; targetCustomers: string;
  countriesServed: string; sectorLicenses: string;
  websiteUrl: string; appUrl: string; socialPages: string; refundPolicy: string; supportContact: string;
  saType: "bank" | "momo"; saProvider: string; saNumber: string; saHolderName: string;
  sourceOfFunds: string; estimatedMonthlyVolume: string; averageTicket: string; transactionFrequency: "low" | "medium" | "high";
  founderDob: string; useCase: string; revenueModel: string; targetUsers: string; expectedFlows: string; demoUrl: string; projectOwner: string;
  noRegistrationDeclaration: boolean; personalCommitment: boolean;
  bos: BOForm[];
};

function dossierToForm(d: Dossier): FormState {
  return {
    companyName: d.companyName || "", rccm: d.rccm || "", ifu: d.ifu || "", city: d.city || "", sector: d.sector || "",
    legalRepName: d.legalRepName || "", legalRepEmail: d.legalRepEmail || "", legalRepPhone: d.legalRepPhone || "",
    projectName: d.projectName || "", projectDescription: d.projectDescription || "", projectUrl: d.projectUrl || "",
    legalForm: d.legalForm || "", creationDate: d.creationDate || "", country: d.country || "Burkina Faso", headquartersAddress: d.headquartersAddress || "",
    legalRepRole: d.legalRepRole || "", legalRepAuthority: d.legalRepAuthority || "",
    activityDescription: d.activityDescription || "", productsServices: d.productsServices || "",
    targetCustomers: d.targetCustomers || "", countriesServed: (d.countriesServed || []).join(", "), sectorLicenses: d.sectorLicenses || "",
    websiteUrl: d.websiteUrl || "", appUrl: d.appUrl || "", socialPages: d.socialPages || "", refundPolicy: d.refundPolicy || "", supportContact: d.supportContact || "",
    saType: d.settlementAccount?.type || "momo", saProvider: d.settlementAccount?.provider || "", saNumber: d.settlementAccount?.number || "", saHolderName: d.settlementAccount?.holderName || "",
    sourceOfFunds: d.declarations?.sourceOfFunds || "", estimatedMonthlyVolume: d.declarations?.estimatedMonthlyVolume ? String(d.declarations.estimatedMonthlyVolume) : "", averageTicket: d.declarations?.averageTicket ? String(d.declarations.averageTicket) : "", transactionFrequency: d.declarations?.transactionFrequency || "medium",
    founderDob: d.startup?.founderDob || "", useCase: d.startup?.useCase || "", revenueModel: d.startup?.revenueModel || "", targetUsers: d.startup?.targetUsers || "", expectedFlows: d.startup?.expectedFlows || "", demoUrl: d.startup?.demoUrl || "", projectOwner: d.startup?.projectOwner || "",
    noRegistrationDeclaration: !!d.startup?.noRegistrationDeclaration, personalCommitment: !!d.startup?.personalCommitment,
    bos: (d.beneficialOwners || []).map(bo => ({
      id: bo.id,
      fullName: bo.fullName,
      role: bo.role,
      ownershipPct: String(bo.ownershipPct),
      nationality: bo.nationality,
      idNumber: bo.idNumber,
    })),
  };
}

function formToPatch(f: FormState, profile: "startup" | "entreprise"): Record<string, any> {
  const p: Record<string, any> = {
    companyName: f.companyName.trim(), rccm: f.rccm.trim() || undefined, ifu: f.ifu.trim() || undefined,
    city: f.city.trim(), sector: f.sector.trim(),
    legalRepName: f.legalRepName.trim(), legalRepEmail: f.legalRepEmail.trim(), legalRepPhone: f.legalRepPhone.trim(),
    countriesServed: f.countriesServed.split(",").map(x => x.trim()).filter(Boolean),
    settlementAccount: { type: f.saType, provider: f.saProvider.trim(), number: f.saNumber.trim(), holderName: f.saHolderName.trim() },
    declarations: {
      sourceOfFunds: f.sourceOfFunds.trim() || undefined,
      estimatedMonthlyVolume: f.estimatedMonthlyVolume ? Number(f.estimatedMonthlyVolume) : undefined,
      averageTicket: f.averageTicket ? Number(f.averageTicket) : undefined,
      transactionFrequency: f.transactionFrequency,
    },
  };
  if (profile === "entreprise") {
    p.beneficialOwners = f.bos.map(bo => ({
      id: bo.id,
      fullName: bo.fullName.trim(),
      role: bo.role.trim(),
      ownershipPct: Number(bo.ownershipPct) || 0,
      nationality: bo.nationality.trim() || "Burkinabè",
      idNumber: bo.idNumber.trim(),
      verified: false,
    }));
    p.legalForm = f.legalForm.trim() || undefined;
    p.creationDate = f.creationDate || undefined;
    p.country = f.country.trim() || undefined;
    p.headquartersAddress = f.headquartersAddress.trim() || undefined;
    p.legalRepRole = f.legalRepRole.trim() || undefined;
    p.legalRepAuthority = f.legalRepAuthority.trim() || undefined;
    p.activityDescription = f.activityDescription.trim() || undefined;
    p.productsServices = f.productsServices.trim() || undefined;
    p.targetCustomers = f.targetCustomers.trim() || undefined;
    p.sectorLicenses = f.sectorLicenses.trim() || undefined;
    p.websiteUrl = f.websiteUrl.trim() || undefined;
    p.appUrl = f.appUrl.trim() || undefined;
    p.socialPages = f.socialPages.trim() || undefined;
    p.refundPolicy = f.refundPolicy.trim() || undefined;
    p.supportContact = f.supportContact.trim() || undefined;
  } else {
    p.projectName = f.projectName.trim() || undefined;
    p.projectDescription = f.projectDescription.trim() || undefined;
    p.projectUrl = f.projectUrl.trim() || undefined;
    p.startup = {
      founderDob: f.founderDob || undefined,
      useCase: f.useCase.trim() || undefined,
      revenueModel: f.revenueModel.trim() || undefined,
      targetUsers: f.targetUsers.trim() || undefined,
      expectedFlows: f.expectedFlows.trim() || undefined,
      demoUrl: f.demoUrl.trim() || undefined,
      projectOwner: f.projectOwner.trim() || undefined,
      noRegistrationDeclaration: f.noRegistrationDeclaration,
      personalCommitment: f.personalCommitment,
    };
  }
  return p;
}

function checkCanSubmit(d: Dossier): { canSubmit: boolean; missingFields: string[]; missingDocs: string[] } {
  const missingFields: string[] = [];
  const missingDocs: string[] = [];

  if (!d.companyName?.trim()) missingFields.push("Dénomination");
  if (!d.legalRepName?.trim()) missingFields.push("Nom du représentant");
  if (!d.legalRepEmail?.trim()) missingFields.push("Email du représentant");
  if (!d.legalRepPhone?.trim()) missingFields.push("Téléphone du représentant");
  if (!d.city?.trim()) missingFields.push("Ville");
  if (!d.sector?.trim()) missingFields.push("Secteur");

  if (d.profileType === "entreprise") {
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

  for (const doc of d.documents || []) {
    if (doc.required && doc.status !== "uploaded" && doc.status !== "verified") {
      missingDocs.push(doc.label);
    }
  }

  return {
    canSubmit: missingFields.length === 0 && missingDocs.length === 0,
    missingFields,
    missingDocs,
  };
}

export default function CompliancePage() {
  const [profile, setProfile] = useState<"startup" | "entreprise">("entreprise");
  const [dossier, setDossier] = useState<Dossier | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"info" | "docs" | "bo" | "history">("info");
  const [uploading, setUploading] = useState<string | null>(null);
  const [uploadedMsg, setUploadedMsg] = useState("");
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<FormState | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    try {
      const p = localStorage.getItem("seckypay_signup_profil");
      if (p === "startup" || p === "entreprise") setProfile(p);
    } catch {}
  }, []);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/compliance?profil=" + profile);
      const j = await res.json();
      setDossier(j.data || null);
    } finally { setLoading(false); }
  }
  useEffect(() => { load(); }, [profile]);

  async function handleUpload(docType: string) {
    setUploading(docType); setUploadedMsg("");
    try {
      const fileName = docType + "_" + Date.now() + ".pdf";
      const res = await fetch("/api/compliance/documents", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile, docType, fileName }),
      });
      const j = await res.json();
      if (j.data) {
        setDossier(j.data); setUploadedMsg("Document envoyé : " + fileName);
        setTimeout(() => setUploadedMsg(""), 2500);
      }
    } finally { setUploading(null); }
  }

  function startEdit() {
    if (!dossier) return;
    setForm(dossierToForm(dossier));
    setEditing(true);
    setTab("info");
    setSaveMsg("");
  }

  async function saveEdit() {
    if (!form) return;
    setSaving(true); setSaveMsg("");
    try {
      const res = await fetch("/api/compliance", {
        method: "PATCH", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profil: profile, ...formToPatch(form, profile) }),
      });
      const j = await res.json();
      if (j.data) {
        setDossier(j.data);
        setEditing(false);
        setForm(null);
        setSaveMsg("Informations enregistrées.");
        setTimeout(() => setSaveMsg(""), 2500);
      }
    } finally { setSaving(false); }
  }

  function cancelEdit() { setEditing(false); setForm(null); }

  async function submitDossier() {
    setSubmitting(true); setSaveMsg("");
    try {
      const res = await fetch("/api/compliance/submit", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profil: profile }),
      });
      const j = await res.json();
      if (!res.ok) {
        const missing = [...(j.missingFields || []), ...(j.missingDocs || [])];
        setSaveMsg("À compléter : " + missing.slice(0, 3).join(", ") + (missing.length > 3 ? " …" : ""));
        setTimeout(() => setSaveMsg(""), 5000);
        return;
      }
      if (j.data) {
        setDossier(j.data);
        setSaveMsg("Dossier soumis — en attente de revue par l'équipe conformité.");
        setTimeout(() => setSaveMsg(""), 4000);
      }
    } catch {
      setSaveMsg("Erreur lors de la soumission.");
      setTimeout(() => setSaveMsg(""), 4000);
    } finally {
      setSubmitting(false);
    }
  }

  if (loading || !dossier) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex">
        <Sidebar />
        <main className="flex-1 md:ml-64 flex items-center justify-center"><Loader2 size={28} className="animate-spin text-secky-blue-600" /></main>
      </div>
    );
  }

  const meta = STATUS_META[dossier.status] || STATUS_META.DRAFT;
  const Icon = meta.Icon;
  const docs = dossier.documents || [];
  const missing = docs.filter(d => d.status === "missing" && d.required).length;
  const uploaded = docs.filter(d => d.status === "uploaded").length;
  const verified = docs.filter(d => d.status === "verified").length;
  const rejected = docs.filter(d => d.status === "rejected").length;
  const total = docs.length;
  const done = verified;
  const pct = total ? Math.round((done / total) * 100) : 0;
  const showBO = dossier.profileType === "entreprise" && (dossier.beneficialOwners?.length || 0) > 0;
  const canEdit = dossier.status === "DRAFT" || dossier.status === "MORE_INFO_REQUIRED";

  type TabId = "info" | "docs" | "bo" | "history";
  const tabs: { id: TabId; label: string; count?: number }[] = [
    { id: "info", label: "Informations" },
    { id: "docs", label: "Documents", count: docs.length },
  ];
  if (showBO) tabs.push({ id: "bo", label: "Bénéficiaires effectifs", count: dossier.beneficialOwners?.length || 0 });
  tabs.push({ id: "history", label: "Historique" });

  const setF = <K extends keyof FormState>(k: K, v: FormState[K]) => setForm(f => f ? { ...f, [k]: v } : f);

  function addBO() {
    if (!form) return;
    const newBo: BOForm = {
      id: "bo_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8),
      fullName: "", role: "", ownershipPct: "", nationality: "Burkinabè", idNumber: ""
    };
    setF("bos", [...form.bos, newBo]);
  }
  function removeBO(idx: number) {
    if (!form) return;
    setF("bos", form.bos.filter((_, i) => i !== idx));
  }
  function updateBO(idx: number, field: keyof BOForm, value: string) {
    if (!form) return;
    setF("bos", form.bos.map((bo, i) => i === idx ? { ...bo, [field]: value } : bo));
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      <Sidebar />
      <main className="flex-1 md:ml-64 pb-32 md:pb-8">
        <header className="pt-8 pb-4 px-5 md:px-8 flex items-center gap-4">
          <Link href="/dashboard" className="w-10 h-10 flex items-center justify-center bg-white border border-neutral-200 text-secky-blue-900 rounded-full md:hidden">
            <ArrowLeft size={20} />
          </Link>
          <div className="flex-1">
            <h1 className="text-2xl font-extrabold text-secky-blue-900 tracking-tight">Conformité</h1>
            <p className="text-sm text-neutral-500 font-medium mt-1">Dossier KYC / KYB · {dossier.profileType === "startup" ? "Startup (Sandbox)" : "Entreprise (KYB)"}</p>
          </div>
          <div className={"hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold " + meta.bg + " " + meta.text}>
            <Icon size={13} /> {meta.label}
          </div>
        </header>

        <div className="px-5 md:px-8 mt-4 max-w-5xl mx-auto space-y-4">

          <div className={"rounded-2xl border p-4 flex items-start gap-3 " + meta.bg + " border-current/20"}>
            <Icon size={20} className={meta.text + " mt-0.5 shrink-0"} />
            <div className="flex-1 min-w-0">
              <p className={"text-sm font-bold " + meta.text}>Statut CDC : {meta.cdc}</p>
              {dossier.status === "MORE_INFO_REQUIRED" && dossier.notes && (
                <p className={"text-xs font-medium mt-1 " + meta.text}>{dossier.notes}</p>
              )}
              {dossier.status === "UNDER_REVIEW" && (
                <p className={"text-xs font-medium mt-1 " + meta.text}>Notre équipe conformité examine votre dossier. Réponse généralement sous 48h ouvrées.</p>
              )}
              {dossier.status === "APPROVED_SANDBOX" && (
                <p className={"text-xs font-medium mt-1 " + meta.text}>Votre accès Sandbox est actif. Passez en production après complétion du dossier.</p>
              )}
              {dossier.status === "APPROVED_PRODUCTION" && (
                <p className={"text-xs font-medium mt-1 " + meta.text}>Votre compte est en production. Vous pouvez encaisser et décaisser en réel.</p>
              )}
              {dossier.status === "REJECTED" && (
                <p className={"text-xs font-medium mt-1 " + meta.text}>Votre dossier a été refusé. Contactez le support pour plus d&apos;informations.</p>
              )}
              {dossier.expiresAt && (
                <p className="text-[11px] text-neutral-500 mt-2 flex items-center gap-1">
                  <Calendar size={11} /> Expire le {fmtDate(dossier.expiresAt)} · renouvellement requis annuellement
                </p>
              )}
            </div>
          </div>

          {(() => {
            const canSubmitStatus = dossier.status === "DRAFT" || dossier.status === "MORE_INFO_REQUIRED";
            if (!canSubmitStatus) return null;
            const check = checkCanSubmit(dossier);
            return (
              <div className={"rounded-2xl border p-4 flex flex-col md:flex-row md:items-center gap-3 " + (check.canSubmit ? "bg-emerald-50 border-emerald-200" : "bg-amber-50 border-amber-200")}>
                <div className="flex-1 min-w-0">
                  {check.canSubmit ? (
                    <>
                      <p className="text-sm font-bold text-status-success">Dossier complet — prêt à soumettre</p>
                      <p className="text-xs text-neutral-600 mt-0.5">Toutes les informations et pièces requises sont fournies.</p>
                    </>
                  ) : (
                    <>
                      <p className="text-sm font-bold text-amber-700">Complétez votre dossier pour le soumettre</p>
                      <p className="text-xs text-neutral-600 mt-0.5">
                        {check.missingFields.length > 0 && <>Champs manquants : {check.missingFields.slice(0, 4).join(", ")}{check.missingFields.length > 4 ? "…" : ""}</>}
                        {check.missingFields.length > 0 && check.missingDocs.length > 0 && " · "}
                        {check.missingDocs.length > 0 && <>Documents : {check.missingDocs.slice(0, 3).join(", ")}{check.missingDocs.length > 3 ? "…" : ""}</>}
                      </p>
                    </>
                  )}
                </div>
                <button
                  onClick={submitDossier}
                  disabled={!check.canSubmit || submitting}
                  className={"inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl text-sm font-bold transition-all shrink-0 " + (check.canSubmit ? "bg-secky-blue-600 text-white hover:bg-secky-blue-800 shadow-lg shadow-secky-blue-600/20" : "bg-neutral-200 text-neutral-400 cursor-not-allowed")}
                >
                  {submitting ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
                  Soumettre mon dossier
                </button>
              </div>
            );
          })()}

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-white rounded-xl border border-neutral-100 p-4">
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Documents</p>
              <p className="text-2xl font-extrabold text-secky-blue-900 mt-1">{done}<span className="text-sm text-neutral-400 font-bold">/{total}</span></p>
              <div className="mt-2 h-1.5 rounded-full bg-neutral-100 overflow-hidden"><div className="h-full bg-secky-blue-600 transition-all" style={{ width: pct + "%" }} /></div>
            </div>
            <div className="bg-white rounded-xl border border-neutral-100 p-4">
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Vérifiés</p>
              <p className="text-2xl font-extrabold text-status-success mt-1">{verified}</p>
            </div>
            <div className="bg-white rounded-xl border border-neutral-100 p-4">
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">En attente</p>
              <p className="text-2xl font-extrabold text-blue-700 mt-1">{uploaded}</p>
            </div>
            <div className="bg-white rounded-xl border border-neutral-100 p-4">
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">À fournir</p>
              <p className="text-2xl font-extrabold text-status-error mt-1">{missing + rejected}</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-neutral-100 overflow-hidden">
            <div className="flex border-b border-neutral-100 overflow-x-auto items-center">
              {tabs.map(t => (
                <button key={t.id} onClick={() => setTab(t.id)} className={"px-5 py-3 text-sm font-bold whitespace-nowrap transition-colors " + (tab === t.id ? "text-secky-blue-600 border-b-2 border-secky-blue-600" : "text-neutral-500 hover:text-secky-blue-900")}>
                  {t.label}{t.count !== undefined && <span className="ml-1.5 text-[10px] text-neutral-400">({t.count})</span>}
                </button>
              ))}
              {canEdit && !editing && tab === "info" && (
                <button onClick={startEdit} className="ml-auto mr-3 inline-flex items-center gap-1.5 h-9 px-3 bg-secky-blue-600 text-white text-xs font-bold rounded-lg hover:bg-secky-blue-800">
                  <Pencil size={12} /> Compléter
                </button>
              )}
            </div>

            {uploadedMsg && (
              <div className="px-5 py-3 bg-emerald-50 border-b border-emerald-200 text-xs font-bold text-status-success flex items-center gap-2">
                <CheckCircle2 size={14} /> {uploadedMsg}
              </div>
            )}
            {saveMsg && (
              <div className="px-5 py-3 bg-emerald-50 border-b border-emerald-200 text-xs font-bold text-status-success flex items-center gap-2">
                <CheckCircle2 size={14} /> {saveMsg}
              </div>
            )}

            {/* ===== INFO TAB ===== */}
            {tab === "info" && !editing && (
              <div className="p-5 space-y-6">
                <Section title="Identification">
                  <DL label="Dénomination" value={dossier.companyName} />
                  {dossier.profileType === "entreprise" && <>
                    <DL label="Forme juridique" value={dossier.legalForm} />
                    <DL label="Date de création" value={dossier.creationDate} />
                    <DL label="Pays" value={dossier.country} />
                    <DL label="Adresse du siège" value={dossier.headquartersAddress} />
                    <DL label="Ville" value={dossier.city} />
                    <DL label="RCCM" value={dossier.rccm} mono />
                    <DL label="IFU" value={dossier.ifu} mono />
                  </>}
                  {dossier.profileType === "startup" && <>
                    <DL label="Ville" value={dossier.city} />
                    <DL label="Secteur" value={dossier.sector} />
                  </>}
                </Section>

                <Section title="Représentant légal">
                  <DL label="Nom" value={dossier.legalRepName} />
                  <DL label="Email" value={dossier.legalRepEmail} />
                  <DL label="Téléphone" value={dossier.legalRepPhone} mono />
                  {dossier.legalRepRole && <DL label="Qualité" value={dossier.legalRepRole} />}
                  {dossier.legalRepAuthority && <DL label="Pouvoir de représentation" value={dossier.legalRepAuthority} />}
                </Section>

                {dossier.profileType === "entreprise" && (
                  <>
                    <Section title="Activité">
                      <DL label="Secteur" value={dossier.sector} />
                      <DL label="Description" value={dossier.activityDescription} wide />
                      <DL label="Produits / services" value={dossier.productsServices} wide />
                      <DL label="Clientèle cible" value={dossier.targetCustomers} wide />
                      <DL label="Pays desservis" value={dossier.countriesServed?.join(", ")} />
                      <DL label="Licences sectorielles" value={dossier.sectorLicenses} wide />
                    </Section>

                    <Section title="Présence numérique">
                      <DL label="Site web" value={dossier.websiteUrl} mono />
                      <DL label="Application" value={dossier.appUrl} mono />
                      <DL label="Pages sociales" value={dossier.socialPages} mono />
                      <DL label="Politique de remboursement" value={dossier.refundPolicy} wide />
                      <DL label="Contact support" value={dossier.supportContact} mono />
                    </Section>
                  </>
                )}

                {dossier.profileType === "startup" && (
                  <Section title="Projet">
                    <DL label="Nom du projet" value={dossier.projectName} />
                    <DL label="Description" value={dossier.projectDescription} wide />
                    <DL label="URL" value={dossier.projectUrl} mono />
                    <DL label="Cas d'usage" value={dossier.startup?.useCase} wide />
                    <DL label="Modèle de revenus" value={dossier.startup?.revenueModel} wide />
                    <DL label="Utilisateurs visés" value={dossier.startup?.targetUsers} wide />
                    <DL label="Flux prévus" value={dossier.startup?.expectedFlows} wide />
                    <DL label="Démo / dépôt" value={dossier.startup?.demoUrl} mono />
                    <DL label="Porteur" value={dossier.startup?.projectOwner} />
                    <DL label="Date de naissance porteur" value={dossier.startup?.founderDob} />
                    <DL label="Absence de structure déclarée" value={dossier.startup?.noRegistrationDeclaration ? "Oui" : "Non"} />
                    <DL label="Engagement personnel" value={dossier.startup?.personalCommitment ? "Oui" : "Non"} />
                  </Section>
                )}

                <Section title="Compte de règlement">
                  <DL label="Type" value={dossier.settlementAccount?.type === "bank" ? "Compte bancaire" : dossier.settlementAccount?.type === "momo" ? "Mobile Money" : undefined} />
                  <DL label="Établissement" value={dossier.settlementAccount?.provider} />
                  <DL label="Numéro" value={dossier.settlementAccount?.number} mono />
                  <DL label="Titulaire" value={dossier.settlementAccount?.holderName} />
                </Section>

                <Section title="Déclarations">
                  <DL label="Origine des fonds" value={dossier.declarations?.sourceOfFunds} wide />
                  <DL label="Volume mensuel estimé" value={dossier.declarations?.estimatedMonthlyVolume ? dossier.declarations.estimatedMonthlyVolume.toLocaleString("fr-FR") + " XOF" : undefined} mono />
                  <DL label="Panier moyen" value={dossier.declarations?.averageTicket ? dossier.declarations.averageTicket.toLocaleString("fr-FR") + " XOF" : undefined} mono />
                  <DL label="Fréquence" value={dossier.declarations?.transactionFrequency} />
                </Section>
              </div>
            )}

            {/* ===== INFO TAB (EDIT MODE) ===== */}
            {tab === "info" && editing && form && (
              <div className="p-5 space-y-6">
                {dossier.profileType === "entreprise" ? (
                  <>
                    <FormSection title="Identification">
                      <Field label="Dénomination sociale" value={form.companyName} onChange={v => setF("companyName", v)} required />
                      <Field label="Forme juridique" value={form.legalForm} onChange={v => setF("legalForm", v)} placeholder="SARL, SA, EI..." />
                      <Field label="Date de création" type="date" value={form.creationDate} onChange={v => setF("creationDate", v)} />
                      <Field label="Pays" value={form.country} onChange={v => setF("country", v)} />
                      <Field label="Adresse du siège" value={form.headquartersAddress} onChange={v => setF("headquartersAddress", v)} wide />
                      <Field label="Ville" value={form.city} onChange={v => setF("city", v)} />
                      <Field label="RCCM" value={form.rccm} onChange={v => setF("rccm", v)} mono />
                      <Field label="IFU" value={form.ifu} onChange={v => setF("ifu", v)} mono />
                    </FormSection>

                    <FormSection title="Représentant légal">
                      <Field label="Nom complet" value={form.legalRepName} onChange={v => setF("legalRepName", v)} required />
                      <Field label="Email" value={form.legalRepEmail} onChange={v => setF("legalRepEmail", v)} mono />
                      <Field label="Téléphone" value={form.legalRepPhone} onChange={v => setF("legalRepPhone", v)} mono />
                      <Field label="Qualité" value={form.legalRepRole} onChange={v => setF("legalRepRole", v)} placeholder="PDG, Gérant, Directeur..." />
                      <Field label="Pouvoir de représentation" value={form.legalRepAuthority} onChange={v => setF("legalRepAuthority", v)} wide placeholder="Ex: Représentant légal et gérant associé majoritaire" />
                    </FormSection>

                    <FormSection title="Bénéficiaires effectifs">
                      <div className="md:col-span-2 space-y-3">
                        {form.bos.length === 0 && (
                          <div className="text-xs text-neutral-500 bg-neutral-50 rounded-lg px-3 py-2 border border-neutral-200">
                            Aucun bénéficiaire effectif. Ajoutez au moins une personne physique qui contrôle l&apos;entité (seuil réglementaire : 25% de détention ou pouvoir de contrôle).
                          </div>
                        )}
                        {form.bos.map((bo, idx) => (
                          <div key={bo.id} className="border border-neutral-200 rounded-xl p-3 relative">
                            <button
                              type="button"
                              onClick={() => removeBO(idx)}
                              className="absolute top-2 right-2 w-7 h-7 rounded-lg hover:bg-red-50 text-neutral-400 hover:text-status-error flex items-center justify-center"
                              title="Retirer ce bénéficiaire"
                            >
                              <X size={14} />
                            </button>
                            <div className="grid md:grid-cols-2 gap-3">
                              <Field label="Nom complet" value={bo.fullName} onChange={v => updateBO(idx, "fullName", v)} required />
                              <Field label="Rôle" value={bo.role} onChange={v => updateBO(idx, "role", v)} placeholder="Gérant, Associé, Président..." />
                              <Field label="% de détention" type="number" value={bo.ownershipPct} onChange={v => updateBO(idx, "ownershipPct", v)} required />
                              <Field label="Nationalité" value={bo.nationality} onChange={v => updateBO(idx, "nationality", v)} />
                              <Field label="N° pièce d'identité" value={bo.idNumber} onChange={v => updateBO(idx, "idNumber", v)} mono wide required />
                            </div>
                          </div>
                        ))}
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <button
                            type="button"
                            onClick={addBO}
                            className="inline-flex items-center gap-1.5 h-9 px-3 bg-secky-blue-600 text-white text-xs font-bold rounded-lg hover:bg-secky-blue-800"
                          >
                            <Plus size={12} /> Ajouter un bénéficiaire
                          </button>
                          {(() => {
                            const totalPct = form.bos.reduce((s, b) => s + (Number(b.ownershipPct) || 0), 0);
                            return (
                              <span className={"text-xs font-bold " + (totalPct > 100 ? "text-status-error" : totalPct === 100 ? "text-status-success" : "text-amber-700")}>
                                Total détenu : {totalPct}%{totalPct > 100 ? " — dépasse 100%" : ""}
                              </span>
                            );
                          })()}
                        </div>
                      </div>
                    </FormSection>

                    <FormSection title="Activité">
                      <Field label="Secteur" value={form.sector} onChange={v => setF("sector", v)} />
                      <Field label="Description de l'activité" value={form.activityDescription} onChange={v => setF("activityDescription", v)} wide textarea />
                      <Field label="Produits / services" value={form.productsServices} onChange={v => setF("productsServices", v)} wide />
                      <Field label="Clientèle cible" value={form.targetCustomers} onChange={v => setF("targetCustomers", v)} wide />
                      <Field label="Pays desservis (séparés par virgules)" value={form.countriesServed} onChange={v => setF("countriesServed", v)} wide />
                      <Field label="Licences sectorielles" value={form.sectorLicenses} onChange={v => setF("sectorLicenses", v)} wide />
                    </FormSection>

                    <FormSection title="Présence numérique">
                      <Field label="Site web" value={form.websiteUrl} onChange={v => setF("websiteUrl", v)} mono placeholder="https://..." />
                      <Field label="Application (URL)" value={form.appUrl} onChange={v => setF("appUrl", v)} mono placeholder="https://..." />
                      <Field label="Pages sociales" value={form.socialPages} onChange={v => setF("socialPages", v)} mono wide />
                      <Field label="Politique de remboursement" value={form.refundPolicy} onChange={v => setF("refundPolicy", v)} wide textarea />
                      <Field label="Contact support" value={form.supportContact} onChange={v => setF("supportContact", v)} mono />
                    </FormSection>
                  </>
                ) : (
                  <FormSection title="Projet">
                    <Field label="Nom du projet" value={form.projectName} onChange={v => setF("projectName", v)} required />
                    <Field label="Description" value={form.projectDescription} onChange={v => setF("projectDescription", v)} wide textarea />
                    <Field label="URL du projet" value={form.projectUrl} onChange={v => setF("projectUrl", v)} mono />
                    <Field label="Cas d'usage" value={form.useCase} onChange={v => setF("useCase", v)} wide />
                    <Field label="Modèle de revenus" value={form.revenueModel} onChange={v => setF("revenueModel", v)} wide />
                    <Field label="Utilisateurs visés" value={form.targetUsers} onChange={v => setF("targetUsers", v)} wide />
                    <Field label="Flux prévus" value={form.expectedFlows} onChange={v => setF("expectedFlows", v)} wide />
                    <Field label="URL démo / dépôt" value={form.demoUrl} onChange={v => setF("demoUrl", v)} mono />
                    <Field label="Responsable du projet" value={form.projectOwner} onChange={v => setF("projectOwner", v)} />
                    <Field label="Date de naissance du porteur" type="date" value={form.founderDob} onChange={v => setF("founderDob", v)} />
                    <label className="flex items-center gap-2 md:col-span-2 cursor-pointer">
                      <input type="checkbox" checked={form.noRegistrationDeclaration} onChange={e => setF("noRegistrationDeclaration", e.target.checked)} className="w-4 h-4 rounded border-neutral-300 text-secky-blue-600" />
                      <span className="text-sm font-medium text-secky-blue-900">Je déclare que mon projet ne dispose pas encore de structure immatriculée (RCCM / IFU).</span>
                    </label>
                    <label className="flex items-center gap-2 md:col-span-2 cursor-pointer">
                      <input type="checkbox" checked={form.personalCommitment} onChange={e => setF("personalCommitment", e.target.checked)} className="w-4 h-4 rounded border-neutral-300 text-secky-blue-600" />
                      <span className="text-sm font-medium text-secky-blue-900">Je m&apos;engage personnellement sur l&apos;usage conforme de la plateforme.</span>
                    </label>
                  </FormSection>
                )}

                <FormSection title="Compte de règlement">
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1">Type</label>
                    <select value={form.saType} onChange={e => setF("saType", e.target.value as "bank" | "momo")} className="w-full h-10 px-3 bg-neutral-50 border border-neutral-200 rounded-lg text-sm font-medium text-secky-blue-900">
                      <option value="momo">Mobile Money</option>
                      <option value="bank">Compte bancaire</option>
                    </select>
                  </div>
                  <Field label={form.saType === "bank" ? "Banque" : "Opérateur"} value={form.saProvider} onChange={v => setF("saProvider", v)} placeholder={form.saType === "bank" ? "BOA, UBA, Ecobank..." : "Orange, Moov, Telecel"} />
                  <Field label={form.saType === "bank" ? "Numéro de compte" : "Numéro Mobile Money"} value={form.saNumber} onChange={v => setF("saNumber", v)} mono />
                  <Field label="Titulaire du compte" value={form.saHolderName} onChange={v => setF("saHolderName", v)} />
                </FormSection>

                <FormSection title="Déclarations">
                  <Field label="Origine des fonds" value={form.sourceOfFunds} onChange={v => setF("sourceOfFunds", v)} wide />
                  <Field label="Volume mensuel estimé (XOF)" type="number" value={form.estimatedMonthlyVolume} onChange={v => setF("estimatedMonthlyVolume", v)} mono />
                  <Field label="Panier moyen (XOF)" type="number" value={form.averageTicket} onChange={v => setF("averageTicket", v)} mono />
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1">Fréquence des transactions</label>
                    <select value={form.transactionFrequency} onChange={e => setF("transactionFrequency", e.target.value as "low" | "medium" | "high")} className="w-full h-10 px-3 bg-neutral-50 border border-neutral-200 rounded-lg text-sm font-medium text-secky-blue-900">
                      <option value="low">Faible (&lt; 50/mois)</option>
                      <option value="medium">Moyenne (50-500/mois)</option>
                      <option value="high">Élevée (&gt; 500/mois)</option>
                    </select>
                  </div>
                </FormSection>

                <div className="flex gap-2 pt-2">
                  <button onClick={cancelEdit} disabled={saving} className="flex-1 h-11 rounded-xl border border-neutral-200 font-bold text-sm text-neutral-600 hover:bg-neutral-50 disabled:opacity-50 flex items-center justify-center gap-1.5">
                    <X size={14} /> Annuler
                  </button>
                  <button onClick={saveEdit} disabled={saving} className="flex-1 h-11 rounded-xl bg-secky-blue-600 text-white font-bold text-sm hover:bg-secky-blue-800 disabled:opacity-50 flex items-center justify-center gap-1.5">
                    {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                    Enregistrer
                  </button>
                </div>
              </div>
            )}

            {/* ===== DOCS TAB ===== */}
            {tab === "docs" && (
              <div className="p-5 space-y-3">
                {docs.map(doc => {
                  const dm = DOC_STATUS[doc.status] || DOC_STATUS.missing;
                  const DIcon = dm.Icon;
                  return (
                    <div key={doc.type} className="border border-neutral-200 rounded-xl p-4 flex flex-col md:flex-row md:items-center gap-3">
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div className={"w-10 h-10 rounded-xl flex items-center justify-center shrink-0 " + dm.bg + " " + dm.text}>
                          <DIcon size={18} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <p className="text-sm font-bold text-secky-blue-900">{doc.label}</p>
                            {doc.required && <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-red-50 text-status-error">OBLIGATOIRE</span>}
                          </div>
                          <p className="text-[11px] text-neutral-500 mt-1 font-mono">
                            {doc.fileName ? doc.fileName : "Aucun fichier"}
                            {doc.uploadedAt && " · " + fmtDate(doc.uploadedAt)}
                          </p>
                          {doc.status === "rejected" && doc.reason && (
                            <p className="text-[11px] text-status-error font-medium mt-1.5 bg-red-50 rounded-lg px-2 py-1.5 border border-red-200">{doc.reason}</p>
                          )}
                          {doc.verifiedAt && <p className="text-[11px] text-status-success font-medium mt-1">Vérifié le {fmtDate(doc.verifiedAt)}</p>}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className={"inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold " + dm.bg + " " + dm.text}>
                          <DIcon size={10} /> {dm.label}
                        </span>
                        {(doc.status === "missing" || doc.status === "rejected") && (
                          <button onClick={() => handleUpload(doc.type)} disabled={uploading === doc.type} className="inline-flex items-center gap-1.5 h-9 px-3 bg-secky-blue-600 text-white text-xs font-bold rounded-lg hover:bg-secky-blue-800 disabled:opacity-50">
                            {uploading === doc.type ? <Loader2 size={12} className="animate-spin" /> : <Upload size={12} />}
                            Envoyer
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {tab === "bo" && dossier.beneficialOwners && (
              <div className="p-5 space-y-3">
                {dossier.beneficialOwners.map(bo => (
                  <div key={bo.id} className="border border-neutral-200 rounded-xl p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-secky-blue-900">{bo.fullName}</p>
                      <p className="text-[11px] text-neutral-500">{bo.role} · {bo.ownershipPct}% · {bo.nationality}</p>
                      <p className="text-[11px] text-neutral-400 font-mono mt-0.5">ID : {bo.idNumber}</p>
                    </div>
                    <span className={"inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold shrink-0 " + (bo.verified ? "bg-emerald-50 text-status-success" : "bg-amber-50 text-amber-700")}>
                      {bo.verified ? <CheckCircle2 size={10} /> : <Clock size={10} />}
                      {bo.verified ? "Vérifié" : "En attente"}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {tab === "history" && (
              <div className="p-5">
                <div className="space-y-3">
                  {[
                    { label: "Inscription", date: dossier.createdAt, icon: FileText },
                    { label: "Soumission du dossier", date: dossier.submittedAt, icon: Send },
                    { label: "Examen en cours", date: dossier.reviewedAt, icon: Clock },
                    { label: "Décision", date: dossier.decisionAt, icon: ShieldCheck },
                  ].filter(e => e.date).map((e, i) => {
                    const EIcon = e.icon;
                    return (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-xl bg-secky-blue-50 flex items-center justify-center text-secky-blue-600 shrink-0"><EIcon size={16} /></div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold text-secky-blue-900">{e.label}</p>
                          <p className="text-[11px] text-neutral-500 font-mono mt-0.5">{fmtDate(e.date)}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-secky-blue-100 p-4 flex items-start gap-3">
            <ShieldCheck size={18} className="text-secky-blue-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-bold text-secky-blue-900">Données protégées</p>
              <p className="text-xs text-neutral-500 mt-1">Vos documents KYC/KYB sont chiffrés au repos et traités de manière confidentielle. Consultez notre <Link href="/legal/privacy" className="text-secky-blue-600 font-bold hover:underline">politique de confidentialité</Link>.</p>
            </div>
          </div>

        </div>
      </main>
      <BottomNav />
    </div>
  );
}

// Helper components
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-3">{title}</h3>
      <dl className="grid md:grid-cols-2 gap-x-6 gap-y-3">{children}</dl>
    </div>
  );
}

function DL({ label, value, mono, wide }: { label: string; value?: string; mono?: boolean; wide?: boolean }) {
  return (
    <div className={wide ? "md:col-span-2" : ""}>
      <dt className="text-[10px] text-neutral-400 uppercase font-bold">{label}</dt>
      <dd className={"text-sm text-secky-blue-900 " + (mono ? "font-mono" : "")}>{value || <span className="text-neutral-300">—</span>}</dd>
    </div>
  );
}

function FormSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-3">{title}</h3>
      <div className="grid md:grid-cols-2 gap-3">{children}</div>
    </div>
  );
}

function Field({ label, value, onChange, mono, wide, textarea, required, placeholder, type = "text" }: { label: string; value: string; onChange: (v: string) => void; mono?: boolean; wide?: boolean; textarea?: boolean; required?: boolean; placeholder?: string; type?: string }) {
  return (
    <div className={wide ? "md:col-span-2" : ""}>
      <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1">
        {label}{required && <span className="text-status-error ml-0.5">*</span>}
      </label>
      {textarea ? (
        <textarea value={value} onChange={e => onChange(e.target.value)} rows={2} placeholder={placeholder}
          className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:border-secky-blue-600 font-medium text-secky-blue-900 resize-none" />
      ) : (
        <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
          className={"w-full h-10 px-3 bg-neutral-50 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:border-secky-blue-600 text-secky-blue-900 " + (mono ? "font-mono" : "font-medium")} />
      )}
    </div>
  );
}
"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft, FileCheck, Loader2, AlertTriangle, CheckCircle2, Clock,
  XCircle, Upload, FileText, Users, Send, ShieldCheck, Calendar, Download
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
  createdAt: string; submittedAt?: string; reviewedAt?: string; decisionAt?: string;
  expiresAt?: string; notes?: string;
};

const STATUS_META: Record<string, { label: string; cdc: string; bg: string; text: string; Icon: any }> = {
  DRAFT:                { label: "Brouillon",             cdc: "DRAFT",                bg: "bg-neutral-100", text: "text-neutral-600",  Icon: FileText },
  SUBMITTED:            { label: "Soumis",                cdc: "SUBMITTED",            bg: "bg-blue-50",     text: "text-blue-700",     Icon: Send },
  UNDER_REVIEW:         { label: "En cours d'examen",     cdc: "UNDER_REVIEW",         bg: "bg-amber-50",    text: "text-amber-700",    Icon: Clock },
  MORE_INFO_REQUIRED:   { label: "Compl\u00e9ment requis", cdc: "MORE_INFO_REQUIRED",  bg: "bg-orange-50",   text: "text-orange-700",   Icon: AlertTriangle },
  APPROVED_SANDBOX:     { label: "Sandbox approuv\u00e9",  cdc: "APPROVED_SANDBOX",    bg: "bg-emerald-50",  text: "text-status-success", Icon: CheckCircle2 },
  APPROVED_PRODUCTION:  { label: "Production approuv\u00e9e", cdc: "APPROVED_PRODUCTION", bg: "bg-emerald-50", text: "text-status-success", Icon: CheckCircle2 },
  REJECTED:             { label: "Refus\u00e9",            cdc: "REJECTED",             bg: "bg-red-50",      text: "text-status-error", Icon: XCircle },
  SUSPENDED:            { label: "Suspendu",               cdc: "SUSPENDED",            bg: "bg-neutral-200", text: "text-neutral-700",  Icon: AlertTriangle },
};

const DOC_STATUS = {
  missing:   { label: "Manquant",  bg: "bg-neutral-100", text: "text-neutral-500",  Icon: FileText },
  uploaded:  { label: "Envoy\u00e9", cdc: "uploaded", bg: "bg-blue-50", text: "text-blue-700", Icon: Upload },
  verified:  { label: "V\u00e9rifi\u00e9", bg: "bg-emerald-50", text: "text-status-success", Icon: CheckCircle2 },
  rejected:  { label: "Rejet\u00e9", bg: "bg-red-50", text: "text-status-error", Icon: XCircle },
};

function fmtDate(s?: string) {
  if (!s) return "-";
  try { return new Date(s).toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" }); }
  catch { return s; }
}

export default function CompliancePage() {
  const [profile, setProfile] = useState<"startup" | "entreprise">("entreprise");
  const [dossier, setDossier] = useState<Dossier | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"info" | "docs" | "bo" | "history">("docs");
  const [uploading, setUploading] = useState<string | null>(null);
  const [uploadedMsg, setUploadedMsg] = useState("");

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
    setUploading(docType);
    setUploadedMsg("");
    try {
      const fileName = docType + "_" + Date.now() + ".pdf";
      const res = await fetch("/api/compliance/documents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile, docType, fileName }),
      });
      const j = await res.json();
      if (j.data) {
        setDossier(j.data);
        setUploadedMsg("Document envoye : " + fileName);
        setTimeout(() => setUploadedMsg(""), 2500);
      }
    } finally { setUploading(null); }
  }

  if (loading || !dossier) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex">
        <Sidebar />
        <main className="flex-1 md:ml-64 flex items-center justify-center">
          <Loader2 size={28} className="animate-spin text-secky-blue-600" />
        </main>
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
  type TabId = "info" | "docs" | "bo" | "history";
  const tabs: { id: TabId; label: string; count?: number }[] = [
    { id: "docs", label: "Documents", count: docs.length },
    { id: "info", label: "Informations" },
  ];
  if (showBO) tabs.push({ id: "bo", label: "B\u00e9n\u00e9ficiaires effectifs", count: dossier.beneficialOwners?.length || 0 });
  tabs.push({ id: "history", label: "Historique" });

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      <Sidebar />
      <main className="flex-1 md:ml-64 pb-32 md:pb-8">
        <header className="pt-8 pb-4 px-5 md:px-8 flex items-center gap-4">
          <Link href="/dashboard" className="w-10 h-10 flex items-center justify-center bg-white border border-neutral-200 text-secky-blue-900 rounded-full md:hidden">
            <ArrowLeft size={20} />
          </Link>
          <div className="flex-1">
            <h1 className="text-2xl font-extrabold text-secky-blue-900 tracking-tight">Conformit&eacute;</h1>
            <p className="text-sm text-neutral-500 font-medium mt-1">Dossier KYC / KYB &middot; {dossier.profileType === "startup" ? "Startup (Sandbox)" : "Entreprise (KYB)"}</p>
          </div>
          <div className={"hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold " + meta.bg + " " + meta.text}>
            <Icon size={13} /> {meta.label}
          </div>
        </header>

        <div className="px-5 md:px-8 mt-4 max-w-5xl mx-auto space-y-4">

          <div className={"rounded-2xl border p-4 flex items-start gap-3 " + meta.bg + " border-current/20"}>
            <Icon size={20} className={meta.text + " mt-0.5 shrink-0"} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-1">
                <p className={"text-sm font-bold " + meta.text}>Statut CDC : {meta.cdc}</p>
                <span className={"md:hidden inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold " + meta.bg + " " + meta.text}>{meta.label}</span>
              </div>
              {dossier.status === "MORE_INFO_REQUIRED" && dossier.notes && (
                <p className={"text-xs font-medium mt-1 " + meta.text}>{dossier.notes}</p>
              )}
              {dossier.status === "UNDER_REVIEW" && (
                <p className={"text-xs font-medium mt-1 " + meta.text}>Notre &eacute;quipe conformit&eacute; examine votre dossier. R&eacute;ponse g&eacute;n&eacute;ralement sous 48h ouvr&eacute;es.</p>
              )}
              {dossier.status === "APPROVED_SANDBOX" && (
                <p className={"text-xs font-medium mt-1 " + meta.text}>Votre acc&egrave;s Sandbox est actif. Passez en production apr&egrave;s compl&eacute;tion du dossier.</p>
              )}
              {dossier.status === "APPROVED_PRODUCTION" && (
                <p className={"text-xs font-medium mt-1 " + meta.text}>Votre compte est en production. Vous pouvez encaisser et d&eacute;caisser en r&eacute;el.</p>
              )}
              {dossier.status === "REJECTED" && (
                <p className={"text-xs font-medium mt-1 " + meta.text}>Votre dossier a &eacute;t&eacute; refus&eacute;. Contactez le support pour plus d&apos;informations.</p>
              )}
              {dossier.expiresAt && (
                <p className="text-[11px] text-neutral-500 mt-2 flex items-center gap-1">
                  <Calendar size={11} /> Expire le {fmtDate(dossier.expiresAt)} &middot; renouvellement requis annuellement
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-white rounded-xl border border-neutral-100 p-4">
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Documents</p>
              <p className="text-2xl font-extrabold text-secky-blue-900 mt-1">{done}<span className="text-sm text-neutral-400 font-bold">/{total}</span></p>
              <div className="mt-2 h-1.5 rounded-full bg-neutral-100 overflow-hidden">
                <div className="h-full bg-secky-blue-600 transition-all" style={{ width: pct + "%" }} />
              </div>
            </div>
            <div className="bg-white rounded-xl border border-neutral-100 p-4">
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">V&eacute;rifi&eacute;s</p>
              <p className="text-2xl font-extrabold text-status-success mt-1">{verified}</p>
            </div>
            <div className="bg-white rounded-xl border border-neutral-100 p-4">
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">En attente</p>
              <p className="text-2xl font-extrabold text-blue-700 mt-1">{uploaded}</p>
            </div>
            <div className="bg-white rounded-xl border border-neutral-100 p-4">
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">&Agrave; fournir</p>
              <p className="text-2xl font-extrabold text-status-error mt-1">{missing + rejected}</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-neutral-100 overflow-hidden">
            <div className="flex border-b border-neutral-100 overflow-x-auto">
              {tabs.map(t => (
                <button key={t.id} onClick={() => setTab(t.id)} className={"px-5 py-3 text-sm font-bold whitespace-nowrap transition-colors " + (tab === t.id ? "text-secky-blue-600 border-b-2 border-secky-blue-600" : "text-neutral-500 hover:text-secky-blue-900")}>
                  {t.label}{t.count !== undefined && <span className="ml-1.5 text-[10px] text-neutral-400">({t.count})</span>}
                </button>
              ))}
            </div>

            {uploadedMsg && (
              <div className="px-5 py-3 bg-emerald-50 border-b border-emerald-200 text-xs font-bold text-status-success flex items-center gap-2">
                <CheckCircle2 size={14} /> {uploadedMsg}
              </div>
            )}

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
                            {doc.uploadedAt && " \u00b7 " + fmtDate(doc.uploadedAt)}
                          </p>
                          {doc.status === "rejected" && doc.reason && (
                            <p className="text-[11px] text-status-error font-medium mt-1.5 bg-red-50 rounded-lg px-2 py-1.5 border border-red-200">{doc.reason}</p>
                          )}
                          {doc.verifiedAt && (
                            <p className="text-[11px] text-status-success font-medium mt-1">V\u00e9rifi\u00e9 le {fmtDate(doc.verifiedAt)}</p>
                          )}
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

            {tab === "info" && (
              <div className="p-5 grid md:grid-cols-2 gap-5">
                <div>
                  <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-2">Informations l&eacute;gales</p>
                  <dl className="space-y-2">
                    <div><dt className="text-[10px] text-neutral-400 uppercase font-bold">D&eacute;nomination</dt><dd className="text-sm font-bold text-secky-blue-900">{dossier.companyName}</dd></div>
                    <div><dt className="text-[10px] text-neutral-400 uppercase font-bold">Secteur</dt><dd className="text-sm text-secky-blue-900">{dossier.sector}</dd></div>
                    <div><dt className="text-[10px] text-neutral-400 uppercase font-bold">Ville</dt><dd className="text-sm text-secky-blue-900">{dossier.city}</dd></div>
                    {dossier.rccm && <div><dt className="text-[10px] text-neutral-400 uppercase font-bold">RCCM</dt><dd className="text-sm font-mono text-secky-blue-900">{dossier.rccm}</dd></div>}
                    {dossier.ifu && <div><dt className="text-[10px] text-neutral-400 uppercase font-bold">IFU</dt><dd className="text-sm font-mono text-secky-blue-900">{dossier.ifu}</dd></div>}
                  </dl>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-2">Repr&eacute;sentant l&eacute;gal</p>
                  <dl className="space-y-2">
                    <div><dt className="text-[10px] text-neutral-400 uppercase font-bold">Nom</dt><dd className="text-sm font-bold text-secky-blue-900">{dossier.legalRepName}</dd></div>
                    <div><dt className="text-[10px] text-neutral-400 uppercase font-bold">Email</dt><dd className="text-sm text-secky-blue-900">{dossier.legalRepEmail}</dd></div>
                    <div><dt className="text-[10px] text-neutral-400 uppercase font-bold">T&eacute;l&eacute;phone</dt><dd className="text-sm font-mono text-secky-blue-900">{dossier.legalRepPhone}</dd></div>
                  </dl>
                </div>
                {dossier.profileType === "startup" && (
                  <div className="md:col-span-2">
                    <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-2">Projet</p>
                    <dl className="space-y-2">
                      {dossier.projectName && <div><dt className="text-[10px] text-neutral-400 uppercase font-bold">Nom du projet</dt><dd className="text-sm font-bold text-secky-blue-900">{dossier.projectName}</dd></div>}
                      {dossier.projectDescription && <div><dt className="text-[10px] text-neutral-400 uppercase font-bold">Description</dt><dd className="text-sm text-secky-blue-900 leading-relaxed">{dossier.projectDescription}</dd></div>}
                      {dossier.projectUrl && <div><dt className="text-[10px] text-neutral-400 uppercase font-bold">URL</dt><dd className="text-sm font-mono text-secky-blue-600"><a href={dossier.projectUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">{dossier.projectUrl}</a></dd></div>}
                    </dl>
                  </div>
                )}
              </div>
            )}

            {tab === "bo" && dossier.beneficialOwners && (
              <div className="p-5 space-y-3">
                {dossier.beneficialOwners.map(bo => (
                  <div key={bo.id} className="border border-neutral-200 rounded-xl p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-secky-blue-900">{bo.fullName}</p>
                      <p className="text-[11px] text-neutral-500">{bo.role} &middot; {bo.ownershipPct}% &middot; {bo.nationality}</p>
                      <p className="text-[11px] text-neutral-400 font-mono mt-0.5">ID : {bo.idNumber}</p>
                    </div>
                    <span className={"inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold shrink-0 " + (bo.verified ? "bg-emerald-50 text-status-success" : "bg-amber-50 text-amber-700")}>
                      {bo.verified ? <CheckCircle2 size={10} /> : <Clock size={10} />}
                      {bo.verified ? "V\u00e9rifi\u00e9" : "En attente"}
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
                    { label: "D\u00e9cision", date: dossier.decisionAt, icon: ShieldCheck },
                  ].filter(e => e.date).map((e, i) => {
                    const EIcon = e.icon;
                    return (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-xl bg-secky-blue-50 flex items-center justify-center text-secky-blue-600 shrink-0">
                          <EIcon size={16} />
                        </div>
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
              <p className="text-sm font-bold text-secky-blue-900">Donn&eacute;es prot&eacute;g&eacute;es</p>
              <p className="text-xs text-neutral-500 mt-1">Vos documents KYC/KYB sont chiffr&eacute;s au repos et trait&eacute;s de mani&egrave;re confidentielle. Consultez notre <Link href="/legal/privacy" className="text-secky-blue-600 font-bold hover:underline">politique de confidentialit&eacute;</Link>.</p>
            </div>
          </div>

        </div>
      </main>
      <BottomNav />
    </div>
  );
}
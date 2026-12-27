"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, FileCheck, FileText, Clock, AlertTriangle, CheckCircle2, XCircle, Eye, X, Send, Building2, Briefcase, Calendar } from "lucide-react";

type Doc = { type: string; label: string; required: boolean; status: string; fileName?: string; reason?: string };
type Dossier = {
  id: string; profileType: "startup" | "entreprise"; status: string;
  companyName: string; rccm?: string; ifu?: string; city: string; sector: string;
  legalRepName: string; legalRepEmail: string; legalRepPhone: string;
  projectName?: string; projectDescription?: string; projectUrl?: string;
  legalForm?: string; creationDate?: string; country?: string; headquartersAddress?: string;
  legalRepRole?: string; legalRepAuthority?: string;
  activityDescription?: string; productsServices?: string; targetCustomers?: string;
  countriesServed?: string[]; sectorLicenses?: string;
  websiteUrl?: string; appUrl?: string; socialPages?: string; refundPolicy?: string; supportContact?: string;
  settlementAccount?: { type: "bank" | "momo"; provider: string; number: string; holderName: string; verified?: boolean };
  declarations?: { sourceOfFunds?: string; estimatedMonthlyVolume?: number; averageTicket?: number; transactionFrequency?: "low" | "medium" | "high" };
  startup?: { founderDob?: string; founderPresenceVerified?: boolean; useCase?: string; revenueModel?: string; targetUsers?: string; expectedFlows?: string; demoUrl?: string; noRegistrationDeclaration?: boolean; personalCommitment?: boolean; projectOwner?: string };
  documents: Doc[]; submittedAt?: string; createdAt: string; notes?: string;
  beneficialOwners?: Array<{ id: string; fullName: string; role: string; ownershipPct: number; nationality: string; idNumber: string; verified: boolean }>;
};
type Item = { dossier: Dossier; company?: { id: string; name: string; status: string }; profile: "startup" | "entreprise" };

const STATUS_LABEL: Record<string, string> = {
  SUBMITTED: "Soumis",
  UNDER_REVIEW: "En examen",
  MORE_INFO_REQUIRED: "Complement requis",
};

const STATUS_STYLE: Record<string, string> = {
  SUBMITTED: "bg-blue-50 text-blue-700",
  UNDER_REVIEW: "bg-amber-50 text-amber-700",
  MORE_INFO_REQUIRED: "bg-orange-50 text-orange-700",
};

function fmtDate(s?: string) {
  if (!s) return "-";
  try { return new Date(s).toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" }); }
  catch { return s; }
}

function daysAgo(s?: string) {
  if (!s) return 0;
  return Math.max(0, Math.floor((Date.now() - new Date(s).getTime()) / 86400000));
}

export default function AdminOnboardingPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "SUBMITTED" | "UNDER_REVIEW" | "MORE_INFO_REQUIRED">("all");
  const [selected, setSelected] = useState<Item | null>(null);
  const [decision, setDecision] = useState<string>("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/onboarding");
      const j = await res.json();
      setItems(j.data || []);
    } finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  const filtered = filter === "all" ? items : items.filter(i => i.dossier.status === filter);

  async function submitDecision() {
    if (!selected || !decision) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/onboarding/" + selected.dossier.id + "/decision", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ decision, notes: notes || undefined }),
      });
      if (res.ok) {
        setSelected(null);
        setDecision("");
        setNotes("");
        await load();
      }
    } finally { setSubmitting(false); }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-6">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-secky-blue-900 tracking-tight">File d&apos;attente onboarding</h1>
              <p className="text-sm text-neutral-500 font-medium mt-1">Dossiers KYC/KYB en attente de revue conformite</p>
            </div>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secky-blue-50 border border-secky-blue-100 text-xs font-bold text-secky-blue-800">
              <FileCheck size={14} /> {items.length} dossier{items.length > 1 ? "s" : ""} en attente
            </span>
          </div>
        </header>

        <div className="bg-white rounded-2xl border border-neutral-100 p-3 mb-4 flex gap-1 overflow-x-auto">
          {[
            { id: "all", label: "Tout", count: items.length },
            { id: "SUBMITTED", label: "Soumis", count: items.filter(i => i.dossier.status === "SUBMITTED").length },
            { id: "UNDER_REVIEW", label: "En examen", count: items.filter(i => i.dossier.status === "UNDER_REVIEW").length },
            { id: "MORE_INFO_REQUIRED", label: "Complement", count: items.filter(i => i.dossier.status === "MORE_INFO_REQUIRED").length },
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id as any)}
              className={"h-9 px-4 rounded-lg text-xs font-bold transition-colors whitespace-nowrap " + (filter === f.id ? "bg-secky-blue-600 text-white" : "text-neutral-500 hover:text-secky-blue-900")}
            >
              {f.label} <span className="opacity-70">({f.count})</span>
            </button>
          ))}
        </div>

        {loading ? (
          <div className="bg-white rounded-2xl border border-neutral-100 p-12 text-center">
            <Loader2 size={28} className="animate-spin mx-auto text-secky-blue-600" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-neutral-100 p-12 text-center">
            <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-status-success mx-auto mb-4">
              <CheckCircle2 size={32} />
            </div>
            <h2 className="text-lg font-extrabold text-secky-blue-900 mb-2">Aucun dossier en attente</h2>
            <p className="text-sm text-neutral-500">Tous les dossiers ont ete traites.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-3">
            {filtered.map(item => {
              const d = item.dossier;
              const missing = d.documents.filter(x => x.status === "missing" && x.required).length;
              const pending = d.documents.filter(x => x.status === "uploaded" || x.status === "rejected").length;
              const age = daysAgo(d.submittedAt || d.createdAt);
              const urgent = age >= 3;
              return (
                <button
                  key={d.id}
                  onClick={() => { setSelected(item); setDecision(""); setNotes(d.notes || ""); }}
                  className="text-left bg-white rounded-2xl border border-neutral-100 hover:border-secky-blue-300 hover:shadow-lg transition-all p-5"
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={"w-10 h-10 rounded-xl flex items-center justify-center shrink-0 " + (d.profileType === "startup" ? "bg-purple-50 text-purple-600" : "bg-secky-blue-50 text-secky-blue-600")}>
                        {d.profileType === "startup" ? <Briefcase size={18} /> : <Building2 size={18} />}
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-secky-blue-900 truncate">{d.companyName}</p>
                        <p className="text-[11px] text-neutral-500">{d.sector} &middot; {d.city}</p>
                      </div>
                    </div>
                    <span className={"inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 " + (STATUS_STYLE[d.status] || "bg-neutral-100 text-neutral-500")}>
                      {STATUS_LABEL[d.status] || d.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mb-3">
                    <div className="bg-neutral-50 rounded-lg p-2">
                      <p className="text-[9px] font-bold text-neutral-400 uppercase">Type</p>
                      <p className="text-xs font-bold text-secky-blue-900 capitalize">{d.profileType}</p>
                    </div>
                    <div className="bg-neutral-50 rounded-lg p-2">
                      <p className="text-[9px] font-bold text-neutral-400 uppercase">Docs manquants</p>
                      <p className={"text-xs font-bold " + (missing > 0 ? "text-status-error" : "text-status-success")}>{missing}</p>
                    </div>
                    <div className="bg-neutral-50 rounded-lg p-2">
                      <p className="text-[9px] font-bold text-neutral-400 uppercase">En revue</p>
                      <p className="text-xs font-bold text-blue-700">{pending}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-neutral-500">
                    <span className="font-mono flex items-center gap-1">
                      <Clock size={11} /> Soumis il y a {age}j
                    </span>
                    {urgent && (
                      <span className="inline-flex items-center gap-1 text-amber-700 font-bold">
                        <AlertTriangle size={11} /> Urgent
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 font-bold text-secky-blue-600">
                      <Eye size={11} /> Examiner
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Review modal */}
      {selected && (
        <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => !submitting && setSelected(null)}>
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>

            <div className="p-5 border-b border-neutral-100 flex items-center justify-between gap-3 sticky top-0 bg-white">
              <div>
                <h3 className="text-xl font-extrabold text-secky-blue-900">{selected.dossier.companyName}</h3>
                <p className="text-xs text-neutral-500 font-medium capitalize">{selected.dossier.profileType} &middot; {selected.dossier.sector} &middot; {selected.dossier.city}</p>
              </div>
              <button onClick={() => setSelected(null)} disabled={submitting} className="w-9 h-9 rounded-lg hover:bg-neutral-100 flex items-center justify-center text-neutral-400">
                <X size={18} />
              </button>
            </div>

            <div className="p-5 space-y-5">
              {/* Info */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-neutral-50 rounded-xl p-3">
                  <p className="text-[10px] font-bold text-neutral-400 uppercase">Representant</p>
                  <p className="text-sm font-bold text-secky-blue-900 mt-0.5">{selected.dossier.legalRepName}</p>
                  <p className="text-[11px] text-neutral-500 font-mono">{selected.dossier.legalRepEmail}</p>
                </div>
                <div className="bg-neutral-50 rounded-xl p-3">
                  <p className="text-[10px] font-bold text-neutral-400 uppercase">Contact</p>
                  <p className="text-sm font-mono text-secky-blue-900 mt-0.5">{selected.dossier.legalRepPhone}</p>
                  {selected.dossier.rccm && <p className="text-[11px] text-neutral-500 font-mono">RCCM: {selected.dossier.rccm}</p>}
                </div>
              </div>

              {/* Docs */}
              <div>
                <p className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2">Documents ({selected.dossier.documents.length})</p>
                <div className="space-y-2">
                  {selected.dossier.documents.map((doc, i) => {
                    const sc = doc.status === "verified" ? "bg-emerald-50 text-status-success" : doc.status === "uploaded" ? "bg-blue-50 text-blue-700" : doc.status === "rejected" ? "bg-red-50 text-status-error" : "bg-neutral-100 text-neutral-500";
                    const Icon = doc.status === "verified" ? CheckCircle2 : doc.status === "uploaded" ? FileCheck : doc.status === "rejected" ? XCircle : FileText;
                    return (
                      <div key={i} className="flex items-center justify-between gap-2 border border-neutral-200 rounded-lg px-3 py-2">
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-secky-blue-900">{doc.label}</p>
                          <p className="text-[11px] text-neutral-500 font-mono">{doc.fileName || "Non fourni"}</p>
                        </div>
                        <span className={"inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold " + sc}>
                          <Icon size={10} /> {doc.status}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Details CDC */}
              {(selected.dossier as any).legalForm || (selected.dossier as any).activityDescription || (selected.dossier as any).settlementAccount || (selected.dossier as any).startup ? (
                <div>
                  <p className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2">Détails CDC</p>
                  <div className="bg-neutral-50 rounded-xl p-3 space-y-2 text-xs">
                    {(selected.dossier as any).legalForm && (<div><span className="font-bold text-neutral-400">Forme juridique : </span><span className="text-secky-blue-900">{(selected.dossier as any).legalForm}</span></div>)}
                    {(selected.dossier as any).creationDate && (<div><span className="font-bold text-neutral-400">Date création : </span><span className="text-secky-blue-900">{(selected.dossier as any).creationDate}</span></div>)}
                    {(selected.dossier as any).headquartersAddress && (<div><span className="font-bold text-neutral-400">Siège : </span><span className="text-secky-blue-900">{(selected.dossier as any).headquartersAddress}</span></div>)}
                    {(selected.dossier as any).legalRepRole && (<div><span className="font-bold text-neutral-400">Qualité représentant : </span><span className="text-secky-blue-900">{(selected.dossier as any).legalRepRole}</span></div>)}
                    {(selected.dossier as any).activityDescription && (<div><span className="font-bold text-neutral-400">Activité : </span><span className="text-secky-blue-900">{(selected.dossier as any).activityDescription}</span></div>)}
                    {(selected.dossier as any).websiteUrl && (<div><span className="font-bold text-neutral-400">Site : </span><a href={(selected.dossier as any).websiteUrl} target="_blank" rel="noopener noreferrer" className="text-secky-blue-600 underline">{(selected.dossier as any).websiteUrl}</a></div>)}
                    {(selected.dossier as any).settlementAccount && (<div><span className="font-bold text-neutral-400">Compte règlement : </span><span className="text-secky-blue-900 font-mono">{(selected.dossier as any).settlementAccount.type === "bank" ? "Bank" : "MoMo"} — {(selected.dossier as any).settlementAccount.provider} — {(selected.dossier as any).settlementAccount.number} — {(selected.dossier as any).settlementAccount.holderName}</span></div>)}
                    {(selected.dossier as any).declarations && (<div><span className="font-bold text-neutral-400">Déclarations : </span><span className="text-secky-blue-900">Volume {(selected.dossier as any).declarations.estimatedMonthlyVolume?.toLocaleString("fr-FR")} XOF/mois · panier {(selected.dossier as any).declarations.averageTicket?.toLocaleString("fr-FR")} XOF · {((selected.dossier as any).declarations.transactionFrequency || "")}</span></div>)}
                    {(selected.dossier as any).startup?.useCase && (<div><span className="font-bold text-neutral-400">Cas d&apos;usage : </span><span className="text-secky-blue-900">{(selected.dossier as any).startup.useCase}</span></div>)}
                    {(selected.dossier as any).startup?.revenueModel && (<div><span className="font-bold text-neutral-400">Modèle revenus : </span><span className="text-secky-blue-900">{(selected.dossier as any).startup.revenueModel}</span></div>)}
                  </div>
                </div>
              ) : null}

              {/* Beneficial owners */}
              {selected.dossier.beneficialOwners && selected.dossier.beneficialOwners.length > 0 && (
                <div>
                  <p className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2">Bénéficiaires effectifs ({selected.dossier.beneficialOwners.length})</p>
                  <div className="space-y-2">
                    {selected.dossier.beneficialOwners.map((bo) => (
                      <div key={bo.id} className="border border-neutral-200 rounded-lg px-3 py-2 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-secky-blue-900">{bo.fullName}</p>
                          <p className="text-[11px] text-neutral-500">{bo.role} · {bo.ownershipPct}% · {bo.nationality}</p>
                          <p className="text-[11px] text-neutral-400 font-mono">ID : {bo.idNumber}</p>
                        </div>
                        <span className={"inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 " + (bo.verified ? "bg-emerald-50 text-status-success" : "bg-amber-50 text-amber-700")}>
                          {bo.verified ? "Vérifié" : "En attente"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Decision */}
              <div>
                <p className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2">Decision</p>
                <div className="space-y-2">
                  {[
                    { id: "APPROVED_SANDBOX", label: "Approuver Sandbox", desc: "Acces de test uniquement", color: "text-status-success" },
                    { id: "APPROVED_PRODUCTION", label: "Approuver Production", desc: "Acces complet live", color: "text-status-success" },
                    { id: "MORE_INFO_REQUIRED", label: "Demander complement", desc: "Le marchand doit re-uploader", color: "text-amber-700" },
                    { id: "REJECTED", label: "Refuser", desc: "Dossier rejete definitivement", color: "text-status-error" },
                  ].map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => setDecision(opt.id)}
                      className={"w-full text-left p-3 rounded-xl border-2 transition-all " + (decision === opt.id ? "border-secky-blue-600 bg-secky-blue-50" : "border-neutral-200 bg-white hover:border-neutral-300")}
                    >
                      <p className={"text-sm font-bold " + opt.color}>{opt.label}</p>
                      <p className="text-[11px] text-neutral-500 mt-0.5">{opt.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2">
                  Notes {decision === "MORE_INFO_REQUIRED" || decision === "REJECTED" ? "(obligatoire)" : "(optionnel)"}
                </label>
                <textarea
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  rows={3}
                  placeholder="Message pour le marchand..."
                  className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 font-medium text-secky-blue-900 resize-none"
                />
              </div>

              {!decision && <p className="text-xs text-amber-700 font-bold bg-amber-50 rounded-lg px-3 py-2">Selectionnez une decision</p>}
            </div>

            <div className="p-5 border-t border-neutral-100 flex gap-2 sticky bottom-0 bg-white">
              <button onClick={() => setSelected(null)} disabled={submitting} className="flex-1 h-11 rounded-xl border border-neutral-200 font-bold text-sm text-neutral-600 hover:bg-neutral-50 disabled:opacity-50">Annuler</button>
              <button onClick={submitDecision} disabled={!decision || submitting} className="flex-1 h-11 rounded-xl bg-secky-blue-600 text-white font-bold text-sm hover:bg-secky-blue-800 disabled:opacity-50 flex items-center justify-center gap-2">
                {submitting ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
                Confirmer la decision
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
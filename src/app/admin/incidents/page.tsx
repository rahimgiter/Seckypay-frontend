"use client";
import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, AlertTriangle, CheckCircle2, Clock, XCircle, Plus, X, Filter, Activity } from "lucide-react";

type Incident = {
  id: string; connectorId: string; connectorName: string;
  severity: "low" | "medium" | "high" | "critical";
  status: "open" | "investigating" | "resolved";
  title: string; description: string;
  startedAt: string; resolvedAt?: string; affectedTransactions?: number;
};

const SEV_STYLE: Record<string, { bg: string; text: string; label: string }> = {
  low: { bg: "bg-blue-50", text: "text-blue-700", label: "Faible" },
  medium: { bg: "bg-amber-50", text: "text-amber-700", label: "Moyen" },
  high: { bg: "bg-orange-50", text: "text-orange-700", label: "Eleve" },
  critical: { bg: "bg-red-50", text: "text-status-error", label: "Critique" },
};

const STA_STYLE: Record<string, { bg: string; text: string; label: string; Icon: any }> = {
  open:          { bg: "bg-red-50",    text: "text-status-error",  label: "Ouvert",       Icon: AlertTriangle },
  investigating: { bg: "bg-amber-50",  text: "text-amber-700",     label: "Investigation", Icon: Clock },
  resolved:      { bg: "bg-emerald-50", text: "text-status-success", label: "Resolu",       Icon: CheckCircle2 },
};

function timeAgo(s: string) {
  const diff = Date.now() - new Date(s).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return mins + "min";
  const hours = Math.floor(mins / 60);
  if (hours < 24) return hours + "h";
  return Math.floor(hours / 24) + "j";
}

export default function AdminIncidentsPage() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selected, setSelected] = useState<Incident | null>(null);
  const [acting, setActing] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/incidents");
      const j = await res.json();
      setIncidents(j.data || []);
    } finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => {
    if (statusFilter === "all") return incidents;
    return incidents.filter(i => i.status === statusFilter);
  }, [incidents, statusFilter]);

  const stats = useMemo(() => ({
    total: incidents.length,
    open: incidents.filter(i => i.status === "open").length,
    investigating: incidents.filter(i => i.status === "investigating").length,
    resolved: incidents.filter(i => i.status === "resolved").length,
  }), [incidents]);

  async function resolve(id: string) {
    setActing(true);
    try {
      await fetch("/api/admin/incidents/" + id + "/resolve", { method: "POST" });
      setSelected(null);
      await load();
    } finally { setActing(false); }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <header className="mb-6">
          <Link href="/admin" className="inline-flex items-center gap-2 text-sm font-bold text-secky-blue-600 hover:underline mb-3">
            <ArrowLeft size={16} /> Retour admin
          </Link>
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-secky-blue-900 tracking-tight">Incidents</h1>
              <p className="text-sm text-neutral-500 font-medium mt-1">Suivi des incidents connecteurs et interventions</p>
            </div>
            <Link href="/admin/connectors" className="inline-flex items-center gap-2 h-10 px-4 bg-white border border-neutral-200 rounded-xl text-xs font-bold text-secky-blue-900 hover:bg-neutral-50">
              <Activity size={14} /> Voir connecteurs
            </Link>
          </div>
        </header>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
          <div className="bg-white rounded-xl border border-neutral-100 p-4">
            <p className="text-[10px] font-bold text-neutral-400 uppercase">Total</p>
            <p className="text-2xl font-extrabold text-secky-blue-900 mt-1">{stats.total}</p>
          </div>
          <div className="bg-white rounded-xl border border-neutral-100 p-4">
            <p className="text-[10px] font-bold text-neutral-400 uppercase">Ouverts</p>
            <p className="text-2xl font-extrabold text-status-error mt-1">{stats.open}</p>
          </div>
          <div className="bg-white rounded-xl border border-neutral-100 p-4">
            <p className="text-[10px] font-bold text-neutral-400 uppercase">Investigation</p>
            <p className="text-2xl font-extrabold text-amber-600 mt-1">{stats.investigating}</p>
          </div>
          <div className="bg-white rounded-xl border border-neutral-100 p-4">
            <p className="text-[10px] font-bold text-neutral-400 uppercase">Resolus</p>
            <p className="text-2xl font-extrabold text-status-success mt-1">{stats.resolved}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-neutral-100 p-3 mb-4 flex gap-1">
          {[
            { id: "all", label: "Tout", count: stats.total },
            { id: "open", label: "Ouverts", count: stats.open },
            { id: "investigating", label: "Investigation", count: stats.investigating },
            { id: "resolved", label: "Resolus", count: stats.resolved },
          ].map(f => (
            <button key={f.id} onClick={() => setStatusFilter(f.id)} className={"h-9 px-4 rounded-lg text-xs font-bold transition-colors " + (statusFilter === f.id ? "bg-secky-blue-600 text-white" : "text-neutral-500 hover:text-secky-blue-900")}>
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
            <h2 className="text-lg font-extrabold text-secky-blue-900 mb-2">Aucun incident</h2>
            <p className="text-sm text-neutral-500">Tous les systemes sont operationnels.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(inc => {
              const sev = SEV_STYLE[inc.severity];
              const sta = STA_STYLE[inc.status];
              const StaIcon = sta.Icon;
              return (
                <button key={inc.id} onClick={() => setSelected(inc)} className="w-full text-left bg-white rounded-2xl border border-neutral-100 hover:border-secky-blue-300 hover:shadow-lg transition-all p-5">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2 min-w-0 flex-wrap">
                      <span className={"inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold " + sev.bg + " " + sev.text}>
                        {sev.label}
                      </span>
                      <span className={"inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold " + sta.bg + " " + sta.text}>
                        <StaIcon size={10} /> {sta.label}
                      </span>
                      <code className="text-[11px] font-mono text-neutral-400">{inc.connectorName}</code>
                    </div>
                    <span className="text-[11px] font-mono text-neutral-400 shrink-0">
                      il y a {inc.status === "resolved" && inc.resolvedAt ? timeAgo(inc.resolvedAt) : timeAgo(inc.startedAt)}
                    </span>
                  </div>
                  <h3 className="font-bold text-secky-blue-900">{inc.title}</h3>
                  <p className="text-xs text-neutral-500 mt-1 line-clamp-2">{inc.description}</p>
                  {inc.affectedTransactions && inc.affectedTransactions > 0 && (
                    <p className="text-[11px] text-status-error font-bold mt-2">{inc.affectedTransactions} transactions affectees</p>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {selected && (
        <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => !acting && setSelected(null)}>
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="p-5 border-b border-neutral-100 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-extrabold text-secky-blue-900">{selected.title}</h3>
                <p className="text-xs text-neutral-500 font-medium mt-0.5">{selected.connectorName}</p>
              </div>
              <button onClick={() => setSelected(null)} disabled={acting} className="w-9 h-9 rounded-lg hover:bg-neutral-100 flex items-center justify-center text-neutral-400">
                <X size={18} />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-neutral-50 rounded-xl p-3">
                  <p className="text-[10px] font-bold text-neutral-400 uppercase">Severite</p>
                  <p className={"text-sm font-bold mt-0.5 " + SEV_STYLE[selected.severity].text}>{SEV_STYLE[selected.severity].label}</p>
                </div>
                <div className="bg-neutral-50 rounded-xl p-3">
                  <p className="text-[10px] font-bold text-neutral-400 uppercase">Statut</p>
                  <p className={"text-sm font-bold mt-0.5 " + STA_STYLE[selected.status].text}>{STA_STYLE[selected.status].label}</p>
                </div>
                <div className="bg-neutral-50 rounded-xl p-3">
                  <p className="text-[10px] font-bold text-neutral-400 uppercase">Debut</p>
                  <p className="text-xs font-mono text-secky-blue-900 mt-0.5">{new Date(selected.startedAt).toLocaleString("fr-FR")}</p>
                </div>
                {selected.resolvedAt && (
                  <div className="bg-neutral-50 rounded-xl p-3">
                    <p className="text-[10px] font-bold text-neutral-400 uppercase">Resolu</p>
                    <p className="text-xs font-mono text-secky-blue-900 mt-0.5">{new Date(selected.resolvedAt).toLocaleString("fr-FR")}</p>
                  </div>
                )}
              </div>

              <div>
                <p className="text-[10px] font-bold text-neutral-400 uppercase mb-1.5">Description</p>
                <p className="text-sm text-secky-blue-900 leading-relaxed">{selected.description}</p>
              </div>

              {selected.affectedTransactions && selected.affectedTransactions > 0 && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-3">
                  <p className="text-xs text-status-error font-bold">{selected.affectedTransactions} transactions affectees</p>
                </div>
              )}
            </div>

            <div className="p-5 border-t border-neutral-100 flex gap-2">
              <button onClick={() => setSelected(null)} disabled={acting} className="flex-1 h-11 rounded-xl border border-neutral-200 font-bold text-sm text-neutral-600 hover:bg-neutral-50 disabled:opacity-50">Fermer</button>
              {selected.status !== "resolved" && (
                <button onClick={() => resolve(selected.id)} disabled={acting} className="flex-1 h-11 rounded-xl bg-secky-blue-600 text-white font-bold text-sm hover:bg-secky-blue-800 disabled:opacity-50 flex items-center justify-center gap-2">
                  {acting ? <Loader2 size={14} className="animate-spin" /> : <CheckCircle2 size={14} />}
                  Marquer resolu
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
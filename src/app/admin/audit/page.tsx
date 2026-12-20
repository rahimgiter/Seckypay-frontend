"use client";
import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, FileText, Search, Filter, Shield, Building2, Activity, Settings2, AlertTriangle, Users, X } from "lucide-react";

type AuditLog = {
  id: string; actor: string; actorRole: string; action: string;
  targetId: string; targetType: string; details: string; ip: string; timestamp: string;
};

const ACTION_META: Record<string, { label: string; icon: any; color: string }> = {
  company_decision:   { label: "Decision KYC",   icon: Shield,        color: "bg-blue-50 text-blue-700" },
  company_suspend:    { label: "Suspension",     icon: AlertTriangle, color: "bg-red-50 text-status-error" },
  company_reactivate: { label: "Reactivation",   icon: Building2,     color: "bg-emerald-50 text-status-success" },
  connector_status:   { label: "Statut connecteur", icon: Activity,   color: "bg-amber-50 text-amber-700" },
  routing_rule_update:{ label: "Regle routage",  icon: Settings2,     color: "bg-purple-50 text-purple-600" },
  incident_resolve:   { label: "Incident resolu", icon: AlertTriangle, color: "bg-emerald-50 text-status-success" },
  team_add:           { label: "Admin ajoute",   icon: Users,         color: "bg-pink-50 text-pink-700" },
  team_update:        { label: "Admin modifie",  icon: Users,         color: "bg-pink-50 text-pink-700" },
  team_remove:        { label: "Admin supprime", icon: Users,         color: "bg-red-50 text-status-error" },
};

function fmtDate(s: string) {
  try {
    return new Date(s).toLocaleString("fr-FR", {
      day: "2-digit", month: "short", year: "numeric",
      hour: "2-digit", minute: "2-digit", second: "2-digit"
    });
  } catch { return s; }
}

function timeAgo(s: string) {
  const d = Date.now() - new Date(s).getTime();
  const m = Math.floor(d / 60000);
  if (m < 1) return "a l'instant";
  if (m < 60) return "il y a " + m + "min";
  const h = Math.floor(m / 60);
  if (h < 24) return "il y a " + h + "h";
  return "il y a " + Math.floor(h / 24) + "j";
}

export default function AdminAuditPage() {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [actionFilter, setActionFilter] = useState("all");
  const [selected, setSelected] = useState<AuditLog | null>(null);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/audit");
      const j = await res.json();
      setLogs(j.data || []);
    } finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  const actions = useMemo(() => {
    const s = new Set(logs.map(l => l.action));
    return Array.from(s);
  }, [logs]);

  const filtered = useMemo(() => {
    return logs.filter(l => {
      if (actionFilter !== "all" && l.action !== actionFilter) return false;
      if (search) {
        const q = search.toLowerCase();
        if (!l.actor.toLowerCase().includes(q) && !l.details.toLowerCase().includes(q) && !l.targetId.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }, [logs, search, actionFilter]);

  const stats = useMemo(() => ({
    total: logs.length,
    today: logs.filter(l => new Date(l.timestamp).toDateString() === new Date().toDateString()).length,
    actors: new Set(logs.map(l => l.actor)).size,
  }), [logs]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-6">
          <Link href="/admin" className="inline-flex items-center gap-2 text-sm font-bold text-secky-blue-600 hover:underline mb-3">
            <ArrowLeft size={16} /> Retour admin
          </Link>
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-secky-blue-900 tracking-tight">Journal d&apos;audit</h1>
            <p className="text-sm text-neutral-500 font-medium mt-1">Historique complet des actions administrateurs</p>
          </div>
        </header>

        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="bg-white rounded-xl border border-neutral-100 p-4">
            <p className="text-[10px] font-bold text-neutral-400 uppercase">Total</p>
            <p className="text-2xl font-extrabold text-secky-blue-900 mt-1">{stats.total}</p>
          </div>
          <div className="bg-white rounded-xl border border-neutral-100 p-4">
            <p className="text-[10px] font-bold text-neutral-400 uppercase">Aujourd&apos;hui</p>
            <p className="text-2xl font-extrabold text-secky-blue-600 mt-1">{stats.today}</p>
          </div>
          <div className="bg-white rounded-xl border border-neutral-100 p-4">
            <p className="text-[10px] font-bold text-neutral-400 uppercase">Acteurs uniques</p>
            <p className="text-2xl font-extrabold text-secky-blue-900 mt-1">{stats.actors}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-neutral-100 p-3 mb-4 flex flex-col md:flex-row gap-2">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Rechercher acteur, details, cible..."
              className="w-full h-10 pl-10 pr-4 bg-neutral-50 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:border-secky-blue-600 font-medium text-secky-blue-900"
            />
          </div>
          <select value={actionFilter} onChange={e => setActionFilter(e.target.value)} className="h-10 px-3 bg-neutral-50 border border-neutral-200 rounded-lg text-sm font-medium text-secky-blue-900 focus:outline-none">
            <option value="all">Toutes actions</option>
            {actions.map(a => <option key={a} value={a}>{ACTION_META[a]?.label || a}</option>)}
          </select>
        </div>

        {loading ? (
          <div className="bg-white rounded-2xl border border-neutral-100 p-12 text-center">
            <Loader2 size={28} className="animate-spin mx-auto text-secky-blue-600" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-neutral-100 p-12 text-center">
            <div className="w-16 h-16 bg-secky-blue-50 rounded-2xl flex items-center justify-center text-secky-blue-600 mx-auto mb-4">
              <FileText size={32} />
            </div>
            <h2 className="text-lg font-extrabold text-secky-blue-900 mb-2">Aucun log</h2>
            <p className="text-sm text-neutral-500">Aucune action enregistree pour ces filtres.</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-neutral-100 overflow-hidden">
            <div className="hidden md:grid grid-cols-12 gap-2 px-4 py-2.5 bg-neutral-50 border-b border-neutral-100 text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
              <div className="col-span-2">Date</div>
              <div className="col-span-2">Acteur</div>
              <div className="col-span-2">Action</div>
              <div className="col-span-6">Details</div>
            </div>
            <div className="divide-y divide-neutral-100">
              {filtered.slice(0, 100).map(l => {
                const am = ACTION_META[l.action] || { label: l.action, icon: FileText, color: "bg-neutral-100 text-neutral-600" };
                const AIcon = am.icon;
                return (
                  <button key={l.id} onClick={() => setSelected(l)} className="w-full text-left grid grid-cols-1 md:grid-cols-12 gap-2 px-4 py-3 hover:bg-neutral-50/60 transition-colors items-center">
                    <div className="md:col-span-2 text-[11px] text-neutral-500 font-mono">
                      <p className="font-bold text-secky-blue-900">{timeAgo(l.timestamp)}</p>
                      <p className="text-[10px] text-neutral-400">{fmtDate(l.timestamp)}</p>
                    </div>
                    <div className="md:col-span-2 min-w-0">
                      <p className="text-xs font-bold text-secky-blue-900 truncate">{l.actor}</p>
                      <p className="text-[10px] text-neutral-500 font-mono">{l.actorRole}</p>
                    </div>
                    <div className="md:col-span-2">
                      <span className={"inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold " + am.color}>
                        <AIcon size={10} /> {am.label}
                      </span>
                    </div>
                    <div className="md:col-span-6 text-xs text-secky-blue-900 truncate">{l.details}</div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {selected && (
        <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="p-5 border-b border-neutral-100 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-extrabold text-secky-blue-900">Detail de l&apos;action</h3>
                <p className="text-[11px] text-neutral-500 font-mono mt-0.5">{selected.id}</p>
              </div>
              <button onClick={() => setSelected(null)} className="w-9 h-9 rounded-lg hover:bg-neutral-100 flex items-center justify-center text-neutral-400">
                <X size={18} />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-neutral-50 rounded-xl p-3">
                  <p className="text-[10px] font-bold text-neutral-400 uppercase">Date</p>
                  <p className="text-xs font-mono text-secky-blue-900 mt-0.5">{fmtDate(selected.timestamp)}</p>
                </div>
                <div className="bg-neutral-50 rounded-xl p-3">
                  <p className="text-[10px] font-bold text-neutral-400 uppercase">IP</p>
                  <p className="text-xs font-mono text-secky-blue-900 mt-0.5">{selected.ip}</p>
                </div>
                <div className="bg-neutral-50 rounded-xl p-3">
                  <p className="text-[10px] font-bold text-neutral-400 uppercase">Acteur</p>
                  <p className="text-xs font-bold text-secky-blue-900 mt-0.5">{selected.actor}</p>
                  <p className="text-[10px] text-neutral-500 font-mono">{selected.actorRole}</p>
                </div>
                <div className="bg-neutral-50 rounded-xl p-3">
                  <p className="text-[10px] font-bold text-neutral-400 uppercase">Cible</p>
                  <p className="text-xs font-mono text-secky-blue-900 mt-0.5">{selected.targetType}</p>
                  <p className="text-[10px] text-neutral-400 font-mono">{selected.targetId}</p>
                </div>
              </div>
              <div>
                <p className="text-[10px] font-bold text-neutral-400 uppercase mb-1.5">Action</p>
                <p className="text-sm font-bold text-secky-blue-900">{ACTION_META[selected.action]?.label || selected.action}</p>
                <p className="text-[11px] text-neutral-400 font-mono mt-0.5">{selected.action}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-neutral-400 uppercase mb-1.5">Details</p>
                <p className="text-sm text-secky-blue-900 leading-relaxed bg-neutral-50 rounded-xl p-3">{selected.details}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
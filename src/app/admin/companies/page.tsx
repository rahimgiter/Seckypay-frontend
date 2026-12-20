"use client";
import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, Search, Building2, Briefcase, X, AlertTriangle, CheckCircle2, XCircle, Clock, Pause, Play, TrendingUp } from "lucide-react";

type Company = {
  id: string; dossierId: string; name: string; profileType: "startup" | "entreprise";
  city: string; sector: string; status: string; kycStatus: string;
  volume30d: number; transactions30d: number; successRate: number;
  createdAt: string; approvedAt?: string; suspendedAt?: string; suspendedReason?: string;
};

const STATUS_LABEL: Record<string, string> = {
  active: "Actif",
  pending: "En attente",
  suspended: "Suspendu",
  rejected: "Refuse",
};

const STATUS_STYLE: Record<string, string> = {
  active: "bg-emerald-50 text-status-success",
  pending: "bg-amber-50 text-amber-700",
  suspended: "bg-red-50 text-status-error",
  rejected: "bg-neutral-200 text-neutral-600",
};

function fmt(n: number) { return Math.round(n).toLocaleString("fr-FR"); }

export default function AdminCompaniesPage() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [selected, setSelected] = useState<Company | null>(null);
  const [suspendReason, setSuspendReason] = useState("");
  const [acting, setActing] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/companies");
      const j = await res.json();
      setCompanies(j.data || []);
    } finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => {
    return companies.filter(c => {
      if (statusFilter !== "all" && c.status !== statusFilter) return false;
      if (typeFilter !== "all" && c.profileType !== typeFilter) return false;
      if (search && !c.name.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [companies, search, statusFilter, typeFilter]);

  const stats = useMemo(() => ({
    total: companies.length,
    active: companies.filter(c => c.status === "active").length,
    pending: companies.filter(c => c.status === "pending").length,
    suspended: companies.filter(c => c.status === "suspended").length,
    volume: companies.reduce((s, c) => s + c.volume30d, 0),
  }), [companies]);

  async function handleAction(action: "suspend" | "reactivate") {
    if (!selected) return;
    setActing(true);
    try {
      const body = action === "suspend"
        ? { status: "suspended", suspendedReason: suspendReason || "Suspendu par un admin" }
        : { status: "active" };
      const res = await fetch("/api/admin/companies/" + selected.id, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (res.ok) {
        setSelected(null);
        setSuspendReason("");
        await load();
      }
    } finally { setActing(false); }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-6">
          <Link href="/admin" className="inline-flex items-center gap-2 text-sm font-bold text-secky-blue-600 hover:underline mb-3">
            <ArrowLeft size={16} /> Retour admin
          </Link>
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-secky-blue-900 tracking-tight">Marchands</h1>
            <p className="text-sm text-neutral-500 font-medium mt-1">Gestion des comptes marchands SeckyPay</p>
          </div>
        </header>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-4">
          <div className="bg-white rounded-xl border border-neutral-100 p-4">
            <p className="text-[10px] font-bold text-neutral-400 uppercase">Total</p>
            <p className="text-2xl font-extrabold text-secky-blue-900 mt-1">{stats.total}</p>
          </div>
          <div className="bg-white rounded-xl border border-neutral-100 p-4">
            <p className="text-[10px] font-bold text-neutral-400 uppercase">Actifs</p>
            <p className="text-2xl font-extrabold text-status-success mt-1">{stats.active}</p>
          </div>
          <div className="bg-white rounded-xl border border-neutral-100 p-4">
            <p className="text-[10px] font-bold text-neutral-400 uppercase">En attente</p>
            <p className="text-2xl font-extrabold text-amber-600 mt-1">{stats.pending}</p>
          </div>
          <div className="bg-white rounded-xl border border-neutral-100 p-4">
            <p className="text-[10px] font-bold text-neutral-400 uppercase">Suspendus</p>
            <p className="text-2xl font-extrabold text-status-error mt-1">{stats.suspended}</p>
          </div>
          <div className="bg-white rounded-xl border border-neutral-100 p-4">
            <p className="text-[10px] font-bold text-neutral-400 uppercase">Volume 30j</p>
            <p className="text-lg font-extrabold text-secky-blue-900 mt-1 font-mono tabular-nums">{fmt(stats.volume)}</p>
            <p className="text-[10px] text-neutral-400">XOF</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-neutral-100 p-3 mb-4 flex flex-col md:flex-row gap-2">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Rechercher un marchand..."
              className="w-full h-10 pl-10 pr-4 bg-neutral-50 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:border-secky-blue-600 font-medium text-secky-blue-900"
            />
          </div>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="h-10 px-3 bg-neutral-50 border border-neutral-200 rounded-lg text-sm font-medium text-secky-blue-900 focus:outline-none">
            <option value="all">Tous statuts</option>
            <option value="active">Actif</option>
            <option value="pending">En attente</option>
            <option value="suspended">Suspendu</option>
            <option value="rejected">Refuse</option>
          </select>
          <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className="h-10 px-3 bg-neutral-50 border border-neutral-200 rounded-lg text-sm font-medium text-secky-blue-900 focus:outline-none">
            <option value="all">Tous types</option>
            <option value="startup">Startup</option>
            <option value="entreprise">Entreprise</option>
          </select>
        </div>

        {loading ? (
          <div className="bg-white rounded-2xl border border-neutral-100 p-12 text-center">
            <Loader2 size={28} className="animate-spin mx-auto text-secky-blue-600" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-neutral-100 p-12 text-center">
            <div className="w-16 h-16 bg-secky-blue-50 rounded-2xl flex items-center justify-center text-secky-blue-600 mx-auto mb-4">
              <Building2 size={32} />
            </div>
            <h2 className="text-lg font-extrabold text-secky-blue-900 mb-2">Aucun marchand</h2>
            <p className="text-sm text-neutral-500">Aucun resultat pour ces filtres.</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-neutral-100 overflow-hidden">
            <div className="hidden md:grid grid-cols-12 gap-2 px-4 py-2.5 bg-neutral-50 border-b border-neutral-100 text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
              <div className="col-span-3">Marchand</div>
              <div className="col-span-2">Type</div>
              <div className="col-span-2">KYC</div>
              <div className="col-span-2 text-right">Volume 30j</div>
              <div className="col-span-1 text-right">Trans.</div>
              <div className="col-span-2">Statut</div>
            </div>
            <div className="divide-y divide-neutral-100">
              {filtered.map(c => (
                <button
                  key={c.id}
                  onClick={() => setSelected(c)}
                  className="w-full text-left grid grid-cols-1 md:grid-cols-12 gap-2 px-4 py-3 hover:bg-neutral-50/60 transition-colors items-center"
                >
                  <div className="md:col-span-3 flex items-center gap-2 min-w-0">
                    <div className={"w-8 h-8 rounded-lg flex items-center justify-center shrink-0 " + (c.profileType === "startup" ? "bg-purple-50 text-purple-600" : "bg-secky-blue-50 text-secky-blue-600")}>
                      {c.profileType === "startup" ? <Briefcase size={14} /> : <Building2 size={14} />}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-secky-blue-900 truncate">{c.name}</p>
                      <p className="text-[11px] text-neutral-400">{c.city}</p>
                    </div>
                  </div>
                  <div className="md:col-span-2 text-xs text-secky-blue-900 capitalize">{c.profileType}</div>
                  <div className="md:col-span-2 text-[11px] font-mono text-neutral-500 truncate">{c.kycStatus}</div>
                  <div className="md:col-span-2 text-right">
                    <p className="text-sm font-bold text-secky-blue-900 font-mono tabular-nums">{fmt(c.volume30d)}</p>
                    <p className="text-[10px] text-neutral-400 font-mono">XOF</p>
                  </div>
                  <div className="md:col-span-1 text-right text-xs font-mono text-neutral-500">{c.transactions30d}</div>
                  <div className="md:col-span-2 flex items-center">
                    <span className={"inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold " + (STATUS_STYLE[c.status] || "bg-neutral-100 text-neutral-500")}>
                      {c.status === "active" ? <CheckCircle2 size={10} /> : c.status === "pending" ? <Clock size={10} /> : c.status === "suspended" ? <Pause size={10} /> : <XCircle size={10} />}
                      {STATUS_LABEL[c.status] || c.status}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Detail modal */}
      {selected && (
        <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => !acting && setSelected(null)}>
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="p-5 border-b border-neutral-100 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-xl font-extrabold text-secky-blue-900">{selected.name}</h3>
                <p className="text-xs text-neutral-500 font-medium capitalize">{selected.profileType} &middot; {selected.sector} &middot; {selected.city}</p>
              </div>
              <button onClick={() => setSelected(null)} disabled={acting} className="w-9 h-9 rounded-lg hover:bg-neutral-100 flex items-center justify-center text-neutral-400">
                <X size={18} />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-neutral-50 rounded-xl p-3">
                  <p className="text-[10px] font-bold text-neutral-400 uppercase">Statut</p>
                  <p className="text-sm font-bold text-secky-blue-900 mt-0.5">{STATUS_LABEL[selected.status]}</p>
                </div>
                <div className="bg-neutral-50 rounded-xl p-3">
                  <p className="text-[10px] font-bold text-neutral-400 uppercase">KYC</p>
                  <p className="text-sm font-mono font-bold text-secky-blue-900 mt-0.5">{selected.kycStatus}</p>
                </div>
                <div className="bg-neutral-50 rounded-xl p-3">
                  <p className="text-[10px] font-bold text-neutral-400 uppercase">Volume 30j</p>
                  <p className="text-sm font-mono font-bold text-secky-blue-900 mt-0.5">{fmt(selected.volume30d)} XOF</p>
                </div>
                <div className="bg-neutral-50 rounded-xl p-3">
                  <p className="text-[10px] font-bold text-neutral-400 uppercase">Transactions 30j</p>
                  <p className="text-sm font-mono font-bold text-secky-blue-900 mt-0.5">{selected.transactions30d} ({selected.successRate}%)</p>
                </div>
              </div>

              {selected.status === "suspended" && selected.suspendedReason && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-3">
                  <p className="text-[10px] font-bold text-status-error uppercase">Raison de suspension</p>
                  <p className="text-xs text-red-900 mt-1">{selected.suspendedReason}</p>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2">Actions</label>
                {selected.status === "active" && (
                  <>
                    <textarea
                      value={suspendReason}
                      onChange={e => setSuspendReason(e.target.value)}
                      rows={2}
                      placeholder="Raison de la suspension..."
                      className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 font-medium text-secky-blue-900 resize-none mb-2"
                    />
                    <button onClick={() => handleAction("suspend")} disabled={acting} className="w-full h-11 rounded-xl bg-status-error text-white font-bold text-sm hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2">
                      {acting ? <Loader2 size={14} className="animate-spin" /> : <Pause size={14} />}
                      Suspendre le marchand
                    </button>
                  </>
                )}
                {selected.status === "suspended" && (
                  <button onClick={() => handleAction("reactivate")} disabled={acting} className="w-full h-11 rounded-xl bg-secky-blue-600 text-white font-bold text-sm hover:bg-secky-blue-800 disabled:opacity-50 flex items-center justify-center gap-2">
                    {acting ? <Loader2 size={14} className="animate-spin" /> : <Play size={14} />}
                    Reactiver le marchand
                  </button>
                )}
                {selected.status === "pending" && (
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900 font-medium">
                    <AlertTriangle size={14} className="inline mr-1" />
                    Le dossier KYC de ce marchand est en attente de revue. Voir la file <Link href="/admin/onboarding" className="font-bold underline">onboarding</Link>.
                  </div>
                )}
                {selected.status === "rejected" && (
                  <div className="bg-neutral-100 border border-neutral-200 rounded-xl p-3 text-xs text-neutral-600 font-medium">
                    Ce marchand a ete refuse. Aucune action possible.
                  </div>
                )}
              </div>
            </div>

            <div className="p-5 border-t border-neutral-100">
              <button onClick={() => setSelected(null)} disabled={acting} className="w-full h-11 rounded-xl border border-neutral-200 font-bold text-sm text-neutral-600 hover:bg-neutral-50">Fermer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
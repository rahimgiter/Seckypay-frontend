"use client";
import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, Search, TrendingUp, Building2, Briefcase, Filter, ChevronDown, ChevronRight } from "lucide-react";

type Tx = {
  id: string; reference: string; date: string;
  companyId: string; companyName: string; profileType: "startup" | "entreprise";
  subject: string; operator: string;
  amount: number; partnerFee: number; seckypayFee: number; net: number;
  status: string;
};

function fmt(n: number) { return Math.round(n).toLocaleString("fr-FR"); }
function fmtDate(s: string) { try { return new Date(s).toLocaleDateString("fr-FR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }); } catch { return s; } }

const STATUS_STYLE: Record<string, string> = {
  CONFIRMED: "bg-emerald-50 text-status-success",
  PENDING: "bg-amber-50 text-amber-700",
  FAILED: "bg-red-50 text-status-error",
};
const STATUS_LABEL: Record<string, string> = {
  CONFIRMED: "Confirm\u00e9", PENDING: "En attente", FAILED: "\u00c9chou\u00e9",
};
function opColor(op: string) {
  const o = op.toLowerCase();
  if (o.includes("orange")) return "bg-[#FF7900]";
  if (o.includes("moov")) return "bg-[#0066B3]";
  if (o.includes("telecel")) return "bg-[#E30613]";
  if (o.includes("wave")) return "bg-[#1DC3F3]";
  return "bg-[#1A1F71]";
}

export default function AdminTransactionsPage() {
  const [tx, setTx] = useState<Tx[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [companyFilter, setCompanyFilter] = useState("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/transactions");
      const j = await res.json();
      setTx(j.data || []);
    } finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  const companies = useMemo(() => {
    const m = new Map<string, { id: string; name: string }>();
    tx.forEach(t => { if (!m.has(t.companyId)) m.set(t.companyId, { id: t.companyId, name: t.companyName }); });
    return Array.from(m.values()).sort((a, b) => a.name.localeCompare(b.name));
  }, [tx]);

  const filtered = useMemo(() => {
    return tx.filter(t => {
      if (statusFilter !== "all" && t.status !== statusFilter) return false;
      if (companyFilter !== "all" && t.companyId !== companyFilter) return false;
      if (search) {
        const q = search.toLowerCase();
        if (!t.reference.toLowerCase().includes(q) && !t.companyName.toLowerCase().includes(q) && !t.subject.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }, [tx, search, statusFilter, companyFilter]);

  const stats = useMemo(() => ({
    total: tx.length,
    volume: tx.reduce((s, t) => s + t.amount, 0),
    commission: tx.reduce((s, t) => s + t.seckypayFee, 0),
    partners: tx.reduce((s, t) => s + t.partnerFee, 0),
  }), [tx]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-6">
          <Link href="/admin" className="inline-flex items-center gap-2 text-sm font-bold text-secky-blue-600 hover:underline mb-3">
            <ArrowLeft size={16} /> Retour admin
          </Link>
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-secky-blue-900 tracking-tight">Transactions cross-marchands</h1>
            <p className="text-sm text-neutral-500 font-medium mt-1">Vue globale toutes enseignes</p>
          </div>
        </header>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
          <div className="bg-secky-blue-900 text-white rounded-2xl p-5">
            <p className="text-[10px] font-bold uppercase opacity-70">Volume total</p>
            <p className="text-2xl font-extrabold mt-2 font-mono tabular-nums">{fmt(stats.volume)}</p>
            <p className="text-xs opacity-70">XOF</p>
          </div>
          <div className="bg-white rounded-xl border border-neutral-100 p-4">
            <p className="text-[10px] font-bold text-neutral-400 uppercase">Transactions</p>
            <p className="text-2xl font-extrabold text-secky-blue-900 mt-1">{stats.total}</p>
          </div>
          <div className="bg-white rounded-xl border border-neutral-100 p-4">
            <p className="text-[10px] font-bold text-neutral-400 uppercase">Commissions SeckyPay</p>
            <p className="text-lg font-extrabold text-secky-blue-600 mt-1 font-mono tabular-nums">{fmt(stats.commission)}</p>
            <p className="text-[10px] text-neutral-400">XOF</p>
          </div>
          <div className="bg-white rounded-xl border border-neutral-100 p-4">
            <p className="text-[10px] font-bold text-neutral-400 uppercase">Frais partenaires</p>
            <p className="text-lg font-extrabold text-neutral-600 mt-1 font-mono tabular-nums">{fmt(stats.partners)}</p>
            <p className="text-[10px] text-neutral-400">XOF</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-neutral-100 p-3 mb-4 flex flex-col md:flex-row gap-2">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher reference, marchand..." className="w-full h-10 pl-10 pr-4 bg-neutral-50 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:border-secky-blue-600 font-medium text-secky-blue-900" />
          </div>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="h-10 px-3 bg-neutral-50 border border-neutral-200 rounded-lg text-sm font-medium text-secky-blue-900">
            <option value="all">Tous statuts</option>
            <option value="CONFIRMED">Confirm\u00e9</option>
            <option value="PENDING">En attente</option>
            <option value="FAILED">\u00c9chou\u00e9</option>
          </select>
          <select value={companyFilter} onChange={e => setCompanyFilter(e.target.value)} className="h-10 px-3 bg-neutral-50 border border-neutral-200 rounded-lg text-sm font-medium text-secky-blue-900">
            <option value="all">Tous marchands</option>
            {companies.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>

        {loading ? (
          <div className="bg-white rounded-2xl border border-neutral-100 p-12 text-center"><Loader2 size={28} className="animate-spin mx-auto text-secky-blue-600" /></div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-neutral-100 p-12 text-center">
            <div className="w-16 h-16 bg-secky-blue-50 rounded-2xl flex items-center justify-center text-secky-blue-600 mx-auto mb-4"><TrendingUp size={32} /></div>
            <h2 className="text-lg font-extrabold text-secky-blue-900 mb-2">Aucune transaction</h2>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-neutral-100 overflow-hidden">
            <div className="divide-y divide-neutral-100">
              {filtered.map(t => {
                const isExp = expandedId === t.id;
                return (
                  <div key={t.id}>
                    <button onClick={() => setExpandedId(isExp ? null : t.id)} className="w-full text-left grid grid-cols-1 md:grid-cols-12 gap-2 px-4 py-3 hover:bg-neutral-50/60 items-center">
                      <div className="md:col-span-1 flex justify-center">{isExp ? <ChevronDown size={16} className="text-neutral-400" /> : <ChevronRight size={16} className="text-neutral-400" />}</div>
                      <div className="md:col-span-2 text-[11px] text-neutral-500 font-mono">{fmtDate(t.date)}</div>
                      <div className="md:col-span-3 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          {t.profileType === "startup" ? <Briefcase size={11} className="text-purple-600" /> : <Building2 size={11} className="text-secky-blue-600" />}
                          <p className="text-xs font-bold text-secky-blue-900 truncate">{t.companyName}</p>
                        </div>
                        <p className="text-[11px] text-neutral-400 font-mono truncate">{t.reference}</p>
                      </div>
                      <div className="md:col-span-2 flex items-center gap-2">
                        <span className={"w-6 h-6 rounded-md flex items-center justify-center text-white text-[9px] font-bold shrink-0 " + opColor(t.operator)}>{t.operator.slice(0, 2).toUpperCase()}</span>
                        <span className="text-xs font-medium text-secky-blue-900 truncate">{t.operator}</span>
                      </div>
                      <div className="md:col-span-2 text-right">
                        <p className="text-sm font-extrabold text-secky-blue-900 font-mono tabular-nums">{fmt(t.amount)}</p>
                        <p className="text-[10px] text-neutral-400 font-mono">XOF</p>
                      </div>
                      <div className="md:col-span-2 flex items-center">
                        <span className={"inline-flex items-center px-2 py-1 rounded-full text-[10px] font-bold " + (STATUS_STYLE[t.status] || "bg-neutral-100 text-neutral-500")}>{STATUS_LABEL[t.status] || t.status}</span>
                      </div>
                    </button>
                    {isExp && (
                      <div className="px-4 pb-4 bg-neutral-50/40 border-t border-neutral-100 pt-4">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="bg-white rounded-xl border border-neutral-100 p-4">
                            <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-3">D\u00e9tail financier</p>
                            <div className="space-y-2">
                              <div className="flex justify-between"><span className="text-xs text-neutral-500">Montant brut</span><span className="text-sm font-bold font-mono text-secky-blue-900">{fmt(t.amount)} XOF</span></div>
                              <div className="flex justify-between"><span className="text-xs text-neutral-500">Frais partenaires</span><span className="text-sm font-mono text-neutral-600">-{fmt(t.partnerFee)} XOF</span></div>
                              <div className="flex justify-between"><span className="text-xs text-neutral-500">Commission SeckyPay</span><span className="text-sm font-mono text-secky-blue-600">-{fmt(t.seckypayFee)} XOF</span></div>
                              <div className="pt-2 border-t border-neutral-100 flex justify-between"><span className="text-xs font-bold text-secky-blue-900">Net marchand</span><span className="text-base font-extrabold font-mono text-status-success">{fmt(t.net)} XOF</span></div>
                            </div>
                          </div>
                          <div className="bg-white rounded-xl border border-neutral-100 p-4">
                            <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-3">M\u00e9tadonn\u00e9es</p>
                            <div className="space-y-1.5 text-xs">
                              <div className="flex justify-between"><span className="text-neutral-500">Marchand</span><span className="font-bold text-secky-blue-900">{t.companyName}</span></div>
                              <div className="flex justify-between"><span className="text-neutral-500">Profil</span><span className="font-mono capitalize text-secky-blue-900">{t.profileType}</span></div>
                              <div className="flex justify-between"><span className="text-neutral-500">Objet</span><span className="text-secky-blue-900">{t.subject}</span></div>
                              <div className="flex justify-between"><span className="text-neutral-500">R\u00e9f\u00e9rence</span><span className="font-mono text-secky-blue-900">{t.reference}</span></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
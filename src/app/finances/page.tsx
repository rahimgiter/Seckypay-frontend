"use client";
import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowDownLeft, ArrowUpRight, Wallet, Loader2, Plus, X, CheckCircle2, Clock, XCircle, Copy, Check, TrendingUp, FileText } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import BottomNav from "@/components/BottomNav";

type Ledger = {
  id: string; date: string; reference: string; type: string;
  direction: "in" | "out"; amount: number; partnerFee: number; seckypayFee: number;
  net: number; status: string; balanceAfter: number;
};
type Withdrawal = {
  id: string; reference: string; amount: number;
  destination: { type: string; operator: string; number: string; holder: string };
  status: string; requestedAt: string; processedAt: string | null; completedAt: string | null;
};

function fmt(n: number) { return Math.round(n).toLocaleString("fr-FR"); }

function fmtDate(s: string) {
  try { return new Date(s).toLocaleDateString("fr-FR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }); }
  catch { return s; }
}

export default function FinancesPage() {
  const [balances, setBalances] = useState({ available: 0, pending: 0, settled: 0, withdrawPending: 0 });
  const [ledger, setLedger] = useState<Ledger[]>([]);
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>([]);
  const [loading, setLoading] = useState(true);
  const [showNew, setShowNew] = useState(false);
  const [amount, setAmount] = useState("");
  const [operator, setOperator] = useState("Orange Money");
  const [number, setNumber] = useState("");
  const [holder, setHolder] = useState("");
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");
  const [ledgerFilter, setLedgerFilter] = useState("all");

  async function load() {
    setLoading(true);
    try {
      const [f, w] = await Promise.all([
        fetch("/api/finances").then(r => r.json()),
        fetch("/api/withdrawals").then(r => r.json()),
      ]);
      setBalances(f.data?.balances || balances);
      setLedger(f.data?.ledger || []);
      setWithdrawals(w.data || []);
    } finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  const filteredLedger = useMemo(() => {
    if (ledgerFilter === "all") return ledger;
    if (ledgerFilter === "in") return ledger.filter(l => l.direction === "in");
    if (ledgerFilter === "out") return ledger.filter(l => l.direction === "out");
    if (ledgerFilter === "pending") return ledger.filter(l => l.status === "PENDING");
    return ledger;
  }, [ledger, ledgerFilter]);

  async function handleWithdraw() {
    setError("");
    const amt = Number(amount);
    if (!amt || amt < 1000) { setError("Montant minimum : 1 000 XOF"); return; }
    if (amt > balances.available) { setError("Solde disponible insuffisant"); return; }
    if (!number) { setError("Numero requis"); return; }
    setCreating(true);
    try {
      const res = await fetch("/api/withdrawals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: amt,
          destination: { type: "mobile_money", operator, number, holder: holder || "Secky Tech SARL" },
        }),
      });
      const j = await res.json();
      if (res.ok) {
        setShowNew(false); setAmount(""); setNumber(""); setHolder("");
        await load();
      } else {
        setError(j.message || j.error || "Erreur");
      }
    } finally { setCreating(false); }
  }

  function copy(text: string, tag: string) {
    navigator.clipboard.writeText(text);
    setCopied(tag);
    setTimeout(() => setCopied(""), 1500);
  }

  const typeLabel = (t: string) => ({ collect: "Collect", payout: "Payout", withdraw: "Retrait", refund: "Remboursement", commission: "Commission", settlement: "Reglement" }[t] || t);
  const statusColor = (s: string) => s === "SETTLED" || s === "COMPLETED" ? "text-status-success" : s === "FAILED" ? "text-status-error" : "text-amber-600";
  const statusBg = (s: string) => s === "SETTLED" || s === "COMPLETED" ? "bg-emerald-50" : s === "FAILED" ? "bg-red-50" : "bg-amber-50";

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      <Sidebar />
      <main className="flex-1 md:ml-64 pb-32 md:pb-8">
        <header className="pt-8 pb-4 px-5 md:px-8 flex items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-secky-blue-900 tracking-tight">Finances</h1>
            <p className="text-sm text-neutral-500 font-medium mt-1">Solde, ledger et retraits marchands</p>
          </div>
          <button onClick={() => setShowNew(true)} className="hidden md:inline-flex items-center gap-2 h-11 px-5 bg-secky-blue-600 text-white font-bold text-sm rounded-xl hover:bg-secky-blue-800 transition-colors shadow-lg shadow-secky-blue-600/20">
            <Plus size={16} /> Nouveau retrait
          </button>
        </header>

        <div className="px-5 md:px-8 mt-4 max-w-5xl mx-auto space-y-4">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-secky-blue-900 text-white rounded-2xl p-5 relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-secky-cyan-400/20 blur-2xl" />
              <div className="relative">
                <p className="text-[10px] font-bold uppercase tracking-wider opacity-70">Solde disponible</p>
                <p className="text-3xl font-extrabold mt-2 tabular-nums">{fmt(balances.available)}</p>
                <p className="text-xs opacity-70 font-medium mt-1">XOF</p>
                <button onClick={() => setShowNew(true)} className="mt-4 w-full h-10 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-lg flex items-center justify-center gap-1.5">
                  <ArrowUpRight size={14} /> Retirer mes fonds
                </button>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-neutral-100 p-5">
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">En attente</p>
              <p className="text-2xl font-extrabold text-amber-600 mt-2 tabular-nums">{fmt(balances.pending)}</p>
              <p className="text-xs text-neutral-500 font-medium mt-1">XOF &middot; sera regl&eacute; automatiquement</p>
            </div>
            <div className="bg-white rounded-2xl border border-neutral-100 p-5">
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Retraits en cours</p>
              <p className="text-2xl font-extrabold text-secky-blue-900 mt-2 tabular-nums">{fmt(balances.withdrawPending)}</p>
              <p className="text-xs text-neutral-500 font-medium mt-1">XOF &middot; en traitement</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-neutral-100 overflow-hidden">
            <div className="p-5 border-b border-neutral-100 flex items-center justify-between gap-3">
              <h3 className="text-sm font-extrabold text-secky-blue-900">Ledger (journal financier)</h3>
              <div className="flex gap-1 p-1 bg-neutral-50 border border-neutral-200 rounded-xl">
                {[
                  { id: "all", label: "Tout" },
                  { id: "in", label: "Entr&eacute;es" },
                  { id: "out", label: "Sorties" },
                  { id: "pending", label: "En attente" },
                ].map(f => (
                  <button key={f.id} onClick={() => setLedgerFilter(f.id)} className={"h-8 px-3 rounded-lg text-[11px] font-bold transition-colors " + (ledgerFilter === f.id ? "bg-secky-blue-600 text-white" : "text-neutral-500 hover:text-secky-blue-900")}>
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
            {loading ? (
              <div className="p-12 text-center"><Loader2 size={28} className="animate-spin mx-auto text-secky-blue-600" /></div>
            ) : filteredLedger.length === 0 ? (
              <div className="p-12 text-center text-sm text-neutral-500">Aucune op&eacute;ration.</div>
            ) : (
              <div className="divide-y divide-neutral-100">
                {filteredLedger.slice(0, 20).map(l => (
                  <div key={l.id} className="px-5 py-3 flex items-center gap-3 hover:bg-neutral-50/40">
                    <div className={"w-9 h-9 rounded-xl flex items-center justify-center shrink-0 " + (l.direction === "in" ? "bg-emerald-50 text-status-success" : "bg-red-50 text-status-error")}>
                      {l.direction === "in" ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-secky-blue-900 truncate">{typeLabel(l.type)} &middot; {l.reference}</p>
                      <p className="text-[11px] text-neutral-500 font-mono">{fmtDate(l.date)}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className={"text-sm font-extrabold font-mono tabular-nums " + (l.direction === "in" ? "text-status-success" : "text-status-error")}>
                        {l.direction === "in" ? "+" : "-"}{fmt(Math.abs(l.net))}
                      </p>
                      <p className="text-[10px] text-neutral-400 font-mono">solde: {fmt(l.balanceAfter)}</p>
                    </div>
                    <span className={"hidden md:inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold " + statusBg(l.status) + " " + statusColor(l.status)}>
                      {l.status === "SETTLED" ? <CheckCircle2 size={10} /> : l.status === "FAILED" ? <XCircle size={10} /> : <Clock size={10} />}
                      {l.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-neutral-100 overflow-hidden">
            <div className="p-5 border-b border-neutral-100">
              <h3 className="text-sm font-extrabold text-secky-blue-900">Historique des retraits</h3>
            </div>
            {withdrawals.length === 0 ? (
              <div className="p-8 text-center text-sm text-neutral-500">Aucun retrait effectu&eacute;.</div>
            ) : (
              <div className="divide-y divide-neutral-100">
                {withdrawals.slice(0, 10).map(w => (
                  <div key={w.id} className="px-5 py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-secky-blue-900">{w.destination.operator} &middot; {w.destination.number}</p>
                      <p className="text-[11px] text-neutral-400 font-mono">{w.reference} &middot; {fmtDate(w.requestedAt)}</p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <p className="text-sm font-extrabold font-mono text-secky-blue-900 tabular-nums">{fmt(w.amount)} XOF</p>
                      <span className={"inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold " + statusBg(w.status) + " " + statusColor(w.status)}>
                        {w.status === "COMPLETED" ? <CheckCircle2 size={10} /> : w.status === "FAILED" ? <XCircle size={10} /> : <Clock size={10} />}
                        {w.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </main>

      {showNew && (
        <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => !creating && setShowNew(false)}>
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
            <h3 className="text-xl font-extrabold text-secky-blue-900 mb-1">Nouveau retrait</h3>
            <p className="text-sm text-neutral-500 mb-5">Retrait de vos fonds disponibles vers votre compte v&eacute;rifi&eacute;.</p>

            <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Montant (XOF)</label>
            <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="Min 1 000" className="w-full h-12 px-4 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-mono focus:outline-none focus:border-secky-blue-600 text-secky-blue-900 mb-1" />
            <p className="text-[10px] text-neutral-400 mb-4">Disponible : {fmt(balances.available)} XOF</p>

            <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Op&eacute;rateur</label>
            <select value={operator} onChange={e => setOperator(e.target.value)} className="w-full h-12 px-4 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-medium focus:outline-none focus:border-secky-blue-600 text-secky-blue-900 mb-4">
              <option value="Orange Money">Orange Money</option>
              <option value="Moov Money">Moov Money</option>
              <option value="Telecel Money">Telecel Money</option>
            </select>

            <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Num&eacute;ro v&eacute;rifi&eacute;</label>
            <input type="text" value={number} onChange={e => setNumber(e.target.value)} placeholder="+22670000000" className="w-full h-12 px-4 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-mono focus:outline-none focus:border-secky-blue-600 text-secky-blue-900 mb-4" />

            <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Titulaire</label>
            <input type="text" value={holder} onChange={e => setHolder(e.target.value)} placeholder="Secky Tech SARL" className="w-full h-12 px-4 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 text-secky-blue-900 mb-4" />

            {error && <p className="text-xs text-status-error font-bold mb-3">{error}</p>}

            <div className="flex gap-2">
              <button onClick={() => setShowNew(false)} disabled={creating} className="flex-1 h-11 rounded-xl border border-neutral-200 font-bold text-sm text-neutral-600 hover:bg-neutral-50 disabled:opacity-50">Annuler</button>
              <button onClick={handleWithdraw} disabled={creating} className="flex-1 h-11 rounded-xl bg-secky-blue-600 text-white font-bold text-sm hover:bg-secky-blue-800 disabled:opacity-50 flex items-center justify-center gap-2">
                {creating ? <Loader2 size={14} className="animate-spin" /> : <ArrowUpRight size={14} />}
                Retirer
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
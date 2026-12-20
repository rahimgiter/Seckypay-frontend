"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, FileText, Loader2, Download, CheckCircle2, Clock, AlertTriangle, TrendingUp } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import BottomNav from "@/components/BottomNav";

type Invoice = {
  id: string; number: string; period: string;
  totalTransactions: number; totalVolume: number;
  commissionRate: number; commissionAmount: number;
  vatAmount: number; totalDue: number;
  status: "PENDING" | "PAID" | "OVERDUE";
  issuedAt: string; paidAt: string | null;
};

function fmt(n: number) { return Math.round(n).toLocaleString("fr-FR"); }

export default function FacturationPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [totals, setTotals] = useState({ pending: 0, paid: 0 });
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/facturation");
      const j = await res.json();
      setInvoices(j.data?.invoices || []);
      setTotals(j.data?.totals || { pending: 0, paid: 0 });
    } finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  function downloadInvoice(inv: Invoice) {
    const lines = [
      "FACTURE " + inv.number,
      "Periode : " + inv.period,
      "Emis le : " + new Date(inv.issuedAt).toLocaleDateString("fr-FR"),
      "",
      "Total transactions : " + inv.totalTransactions,
      "Volume traite : " + fmt(inv.totalVolume) + " XOF",
      "Taux commission : " + (inv.commissionRate * 100).toFixed(2) + "%",
      "Commission SeckyPay : " + fmt(inv.commissionAmount) + " XOF",
      "TVA (18%) : " + fmt(inv.vatAmount) + " XOF",
      "TOTAL A PAYER : " + fmt(inv.totalDue) + " XOF",
      "",
      "Statut : " + inv.status,
      inv.paidAt ? "Paye le : " + new Date(inv.paidAt).toLocaleDateString("fr-FR") : "",
    ].join("\n");
    const blob = new Blob([lines], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = inv.number + ".txt"; a.click();
    URL.revokeObjectURL(url);
  }

  const statusMeta = (s: string) => {
    if (s === "PAID") return { label: "Pay\u00e9e", bg: "bg-emerald-50", text: "text-status-success", Icon: CheckCircle2 };
    if (s === "OVERDUE") return { label: "En retard", bg: "bg-red-50", text: "text-status-error", Icon: AlertTriangle };
    return { label: "En attente", bg: "bg-amber-50", text: "text-amber-600", Icon: Clock };
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      <Sidebar />
      <main className="flex-1 md:ml-64 pb-32 md:pb-8">
        <header className="pt-8 pb-4 px-5 md:px-8 flex items-center gap-4">
          <Link href="/dashboard" className="w-10 h-10 flex items-center justify-center bg-white border border-neutral-200 text-secky-blue-900 rounded-full md:hidden">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-2xl font-extrabold text-secky-blue-900 tracking-tight">Facturation</h1>
            <p className="text-sm text-neutral-500 font-medium mt-1">Commissions SeckyPay et factures mensuelles</p>
          </div>
        </header>

        <div className="px-5 md:px-8 mt-4 max-w-4xl mx-auto space-y-4">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-secky-blue-900 text-white rounded-2xl p-5">
              <p className="text-[10px] font-bold uppercase tracking-wider opacity-70">A payer</p>
              <p className="text-3xl font-extrabold mt-2 tabular-nums">{fmt(totals.pending)}</p>
              <p className="text-xs opacity-70 font-medium mt-1">XOF</p>
            </div>
            <div className="bg-white rounded-2xl border border-neutral-100 p-5">
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Total pay&eacute; (historique)</p>
              <p className="text-2xl font-extrabold text-status-success mt-2 tabular-nums">{fmt(totals.paid)}</p>
              <p className="text-xs text-neutral-500 font-medium mt-1">XOF</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-secky-blue-100 p-4 flex items-start gap-3">
            <TrendingUp size={18} className="text-secky-blue-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-bold text-secky-blue-900">Mod&egrave;le 0 abonnement, commission seule</p>
              <p className="text-xs text-neutral-500 mt-1">Seules les commissions sur transactions &eacute;ligibles sont factur&eacute;es. Pas de frais mensuels, pas d&apos;engagement. D&eacute;tail complet sur chaque ligne du ledger.</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-neutral-100 overflow-hidden">
            <div className="p-5 border-b border-neutral-100">
              <h3 className="text-sm font-extrabold text-secky-blue-900">Factures mensuelles</h3>
            </div>
            {loading ? (
              <div className="p-12 text-center"><Loader2 size={28} className="animate-spin mx-auto text-secky-blue-600" /></div>
            ) : invoices.length === 0 ? (
              <div className="p-12 text-center text-sm text-neutral-500">Aucune facture.</div>
            ) : (
              <div className="divide-y divide-neutral-100">
                {invoices.map(inv => {
                  const m = statusMeta(inv.status);
                  const Icon = m.Icon;
                  return (
                    <div key={inv.id} className="p-5">
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-10 rounded-xl bg-secky-blue-50 flex items-center justify-center text-secky-blue-600 shrink-0">
                            <FileText size={18} />
                          </div>
                          <div className="min-w-0">
                            <p className="font-bold text-secky-blue-900">{inv.number}</p>
                            <p className="text-[11px] text-neutral-500 font-medium">P&eacute;riode : {inv.period} &middot; {inv.totalTransactions} transactions</p>
                          </div>
                        </div>
                        <span className={"inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold shrink-0 " + m.bg + " " + m.text}>
                          <Icon size={11} /> {m.label}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-neutral-50 rounded-xl p-3 mb-3">
                        <div>
                          <p className="text-[9px] font-bold text-neutral-400 uppercase">Volume</p>
                          <p className="text-xs font-mono font-bold text-secky-blue-900 mt-0.5">{fmt(inv.totalVolume)} XOF</p>
                        </div>
                        <div>
                          <p className="text-[9px] font-bold text-neutral-400 uppercase">Commission</p>
                          <p className="text-xs font-mono font-bold text-secky-blue-900 mt-0.5">{fmt(inv.commissionAmount)} XOF</p>
                        </div>
                        <div>
                          <p className="text-[9px] font-bold text-neutral-400 uppercase">TVA</p>
                          <p className="text-xs font-mono font-bold text-secky-blue-900 mt-0.5">{fmt(inv.vatAmount)} XOF</p>
                        </div>
                        <div>
                          <p className="text-[9px] font-bold text-neutral-400 uppercase">Total d&ucirc;</p>
                          <p className="text-sm font-mono font-extrabold text-secky-blue-900 mt-0.5">{fmt(inv.totalDue)} XOF</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[11px] text-neutral-400 font-mono">
                          &Eacute;mise le {new Date(inv.issuedAt).toLocaleDateString("fr-FR")}
                          {inv.paidAt && " &middot; Pay&eacute;e le " + new Date(inv.paidAt).toLocaleDateString("fr-FR")}
                        </p>
                        <button onClick={() => downloadInvoice(inv)} className="inline-flex items-center gap-1.5 h-9 px-3 bg-white border border-neutral-200 rounded-lg text-xs font-bold text-secky-blue-900 hover:bg-neutral-50">
                          <Download size={12} /> T&eacute;l&eacute;charger
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>
      </main>
      <BottomNav />
    </div>
  );
}
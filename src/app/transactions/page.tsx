"use client";
import { useEffect, useState, useMemo } from "react";
import {
  Search, Loader2, Download, Clock, XCircle, CheckCircle2,
  ChevronDown, ChevronRight, Copy, Check, ExternalLink, FileText
} from "lucide-react";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import BottomNav from "@/components/BottomNav";
import { generateExportCSV } from "@/lib/csv";
import { generateExportExcel } from "@/lib/excel";

type Tx = {
  id: string;
  reference: string;
  date: string;
  subject: string;
  operator: string;
  amount: number;
  partnerFee: number | null;
  seckypayFee: number | null;
  net: number | null;
  status: string;
  raw: any;
};

const STATUS_META: Record<string, { label: string; cdc: string; bg: string; text: string; Icon: any }> = {
  succeeded: { label: "Confirm\u00e9", cdc: "CONFIRMED", bg: "bg-emerald-50", text: "text-status-success", Icon: CheckCircle2 },
  confirmed: { label: "Confirm\u00e9", cdc: "CONFIRMED", bg: "bg-emerald-50", text: "text-status-success", Icon: CheckCircle2 },
  pending:   { label: "En attente", cdc: "PENDING", bg: "bg-amber-50", text: "text-amber-600", Icon: Clock },
  submitted: { label: "Soumis", cdc: "SUBMITTED", bg: "bg-blue-50", text: "text-blue-600", Icon: Clock },
  failed:    { label: "\u00c9chou\u00e9", cdc: "FAILED", bg: "bg-red-50", text: "text-status-error", Icon: XCircle },
  refunded:  { label: "Rembours\u00e9", cdc: "REFUNDED", bg: "bg-purple-50", text: "text-purple-600", Icon: CheckCircle2 },
  draft:     { label: "Brouillon", cdc: "DRAFT", bg: "bg-neutral-100", text: "text-neutral-500", Icon: FileText },
};

function getStatusMeta(s: string) {
  const k = (s || "pending").toLowerCase();
  return STATUS_META[k] || { label: k, cdc: k.toUpperCase(), bg: "bg-neutral-100", text: "text-neutral-500", Icon: Clock };
}

function toNum(v: any): number | null {
  if (v === null || v === undefined) return null;
  const n = Number(v);
  return isNaN(n) ? null : n;
}

function normalizeTx(raw: any): Tx {
  const amount = toNum(raw.amount ?? raw.gross_amount ?? raw.grossAmount) ?? 0;
  return {
    id: String(raw.id || raw.reference || "-"),
    reference: String(raw.reference || raw.id || "-"),
    date: String(raw.date || raw.created_at || raw.createdAt || ""),
    subject: String(raw.subject || raw.object || raw.description || "-"),
    operator: String(raw.operator || raw.channel || raw.operator_name || "-"),
    amount,
    partnerFee: toNum(raw.partner_fee ?? raw.fees?.partner ?? raw.partnerFee),
    seckypayFee: toNum(raw.seckypay_fee ?? raw.fees?.seckypay ?? raw.commission ?? raw.seckypayFee),
    net: toNum(raw.net_amount ?? raw.net ?? raw.netAmount),
    status: String(raw.status || raw.cdc_status || "pending").toLowerCase(),
    raw,
  };
}

function formatMoney(n: number | null | undefined) {
  if (n === null || n === undefined || isNaN(n)) return "-";
  return Math.round(Number(n)).toLocaleString("fr-FR");
}

function formatDate(s: string) {
  if (!s) return "-";
  try {
    const d = new Date(s);
    if (isNaN(d.getTime())) return s;
    return d.toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  } catch { return s; }
}

function operatorColor(op: string): string {
  const o = op.toLowerCase();
  if (o.includes("orange")) return "bg-[#FF7900]";
  if (o.includes("moov")) return "bg-[#0066B3]";
  if (o.includes("telecel")) return "bg-[#E30613]";
  if (o.includes("wave")) return "bg-[#1DC3F3]";
  if (o.includes("carte") || o.includes("visa") || o.includes("card")) return "bg-[#1A1F71]";
  return "bg-neutral-400";
}

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Tx[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [operatorFilter, setOperatorFilter] = useState("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState("");

  async function fetchTx() {
    setIsLoading(true);
    try {
      const res = await fetch("/api/transactions");
      const json = await res.json();
      const arr = Array.isArray(json) ? json : (json.data || json.transactions || []);
      setTransactions(arr.map(normalizeTx));
    } catch (e) {
      console.error(e);
      setTransactions([]);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => { fetchTx(); }, []);

  const operators = useMemo(() => {
    const set = new Set<string>();
    transactions.forEach(t => { if (t.operator && t.operator !== "-") set.add(t.operator); });
    return Array.from(set);
  }, [transactions]);

  const filtered = useMemo(() => {
    return transactions.filter(t => {
      if (filter === "succeeded" && !["succeeded", "confirmed"].includes(t.status)) return false;
      if (filter === "pending" && !["pending", "submitted"].includes(t.status)) return false;
      if (filter === "failed" && t.status !== "failed") return false;
      if (operatorFilter !== "all" && t.operator !== operatorFilter) return false;
      if (search) {
        const s = search.toLowerCase();
        if (!t.id.toLowerCase().includes(s) && !t.reference.toLowerCase().includes(s) && !t.subject.toLowerCase().includes(s)) return false;
      }
      return true;
    });
  }, [transactions, filter, operatorFilter, search]);

  const stats = useMemo(() => {
    const total = transactions.length;
    const ok = transactions.filter(t => ["succeeded", "confirmed"].includes(t.status)).length;
    const pending = transactions.filter(t => ["pending", "submitted"].includes(t.status)).length;
    const failed = transactions.filter(t => t.status === "failed").length;
    return { total, ok, pending, failed };
  }, [transactions]);

  const handleExport = (format: "csv" | "excel") => {
    const data = {
      title: "Liste des transactions",
      period: "Toutes les transactions",
      columns: ["Date", "Reference", "Objet", "Operateur", "Montant (FCFA)", "Statut"],
      rows: filtered.map(t => {
        const m = getStatusMeta(t.status);
        return [t.date, t.reference, t.subject, t.operator, formatMoney(t.amount), m.label];
      }),
    };
    if (format === "csv") generateExportCSV(data);
    else generateExportExcel(data);
  };

  function copy(text: string, id: string) {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(""), 1500);
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex overflow-x-hidden">
      <Sidebar />
      <main className="flex-1 md:ml-64 pb-32 md:pb-8">
        <header className="pt-8 pb-4 px-5 md:px-8 flex items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-secky-blue-900 tracking-tight">Transactions</h1>
            <p className="text-sm text-neutral-500 font-medium mt-1">Journal de toutes vos transactions API</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => handleExport("csv")} className="inline-flex items-center gap-1.5 h-10 px-3 bg-white border border-neutral-200 rounded-xl text-xs font-bold text-secky-blue-900 hover:bg-neutral-50 transition-colors">
              <Download size={14} /> CSV
            </button>
            <button onClick={() => handleExport("excel")} className="inline-flex items-center gap-1.5 h-10 px-3 bg-white border border-neutral-200 rounded-xl text-xs font-bold text-secky-blue-900 hover:bg-neutral-50 transition-colors">
              <Download size={14} /> Excel
            </button>
          </div>
        </header>

        <div className="px-5 md:px-8 mt-4 max-w-6xl mx-auto space-y-4">

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-white rounded-xl border border-neutral-100 p-4">
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Total</p>
              <p className="text-2xl font-extrabold text-secky-blue-900 mt-1">{stats.total}</p>
            </div>
            <div className="bg-white rounded-xl border border-neutral-100 p-4">
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Confirm&eacute;es</p>
              <p className="text-2xl font-extrabold text-status-success mt-1">{stats.ok}</p>
            </div>
            <div className="bg-white rounded-xl border border-neutral-100 p-4">
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">En attente</p>
              <p className="text-2xl font-extrabold text-amber-600 mt-1">{stats.pending}</p>
            </div>
            <div className="bg-white rounded-xl border border-neutral-100 p-4">
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">&Eacute;chou&eacute;es</p>
              <p className="text-2xl font-extrabold text-status-error mt-1">{stats.failed}</p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-neutral-100 p-4 flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Rechercher r&eacute;f&eacute;rence, objet..."
                className="w-full h-11 pl-10 pr-4 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 font-medium text-secky-blue-900"
              />
            </div>
            <div className="flex gap-1 p-1 bg-neutral-50 border border-neutral-200 rounded-xl">
              {[
                { id: "all", label: "Tout" },
                { id: "succeeded", label: "Confirm\u00e9" },
                { id: "pending", label: "En attente" },
                { id: "failed", label: "\u00c9chou\u00e9" },
              ].map(f => (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className={"h-9 px-3 rounded-lg text-xs font-bold transition-colors " + (filter === f.id ? "bg-secky-blue-600 text-white" : "text-neutral-500 hover:text-secky-blue-900")}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <select
              value={operatorFilter}
              onChange={e => setOperatorFilter(e.target.value)}
              className="h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-medium text-secky-blue-900 focus:outline-none"
            >
              <option value="all">Tous op&eacute;rateurs</option>
              {operators.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>

          {isLoading ? (
            <div className="bg-white rounded-2xl border border-neutral-100 p-12 text-center">
              <Loader2 size={28} className="animate-spin mx-auto text-secky-blue-600" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="bg-white rounded-2xl border border-neutral-100 p-12 text-center">
              <div className="w-16 h-16 bg-secky-blue-50 rounded-2xl flex items-center justify-center text-secky-blue-600 mx-auto mb-4">
                <FileText size={32} />
              </div>
              <h2 className="text-lg font-extrabold text-secky-blue-900 mb-2">Aucune transaction</h2>
              <p className="text-sm text-neutral-500">Aucun r&eacute;sultat pour ces filtres.</p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-neutral-100 overflow-hidden">
              <div className="hidden md:grid grid-cols-12 gap-2 px-4 py-2.5 bg-neutral-50 border-b border-neutral-100 text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                <div className="col-span-1"></div>
                <div className="col-span-2">Date</div>
                <div className="col-span-3">R&eacute;f&eacute;rence / Objet</div>
                <div className="col-span-2">Op&eacute;rateur</div>
                <div className="col-span-2 text-right">Montant</div>
                <div className="col-span-2">Statut</div>
              </div>
              <div className="divide-y divide-neutral-100">
                {filtered.map(t => {
                  const isExpanded = expandedId === t.id;
                  const meta = getStatusMeta(t.status);
                  const Icon = meta.Icon;
                  return (
                    <div key={t.id}>
                      <button
                        onClick={() => setExpandedId(isExpanded ? null : t.id)}
                        className="w-full text-left grid grid-cols-1 md:grid-cols-12 gap-2 px-4 py-3 hover:bg-neutral-50/60 transition-colors items-center"
                      >
                        <div className="md:col-span-1 flex items-center justify-center">
                          {isExpanded ? <ChevronDown size={16} className="text-neutral-400" /> : <ChevronRight size={16} className="text-neutral-400" />}
                        </div>
                        <div className="md:col-span-2 text-[11px] text-neutral-500 font-mono">
                          {formatDate(t.date)}
                        </div>
                        <div className="md:col-span-3 min-w-0">
                          <p className="text-sm font-bold text-secky-blue-900 truncate">{t.subject}</p>
                          <p className="text-[11px] text-neutral-400 font-mono truncate">{t.reference}</p>
                        </div>
                        <div className="md:col-span-2 flex items-center gap-2">
                          <span className={"w-6 h-6 rounded-md flex items-center justify-center text-white text-[9px] font-bold shrink-0 " + operatorColor(t.operator)}>
                            {t.operator.slice(0, 2).toUpperCase()}
                          </span>
                          <span className="text-xs font-medium text-secky-blue-900 truncate">{t.operator}</span>
                        </div>
                        <div className="md:col-span-2 text-right">
                          <p className="text-sm font-extrabold text-secky-blue-900 font-mono tabular-nums">{formatMoney(t.amount)}</p>
                          <p className="text-[10px] text-neutral-400 font-mono">XOF</p>
                        </div>
                        <div className="md:col-span-2 flex items-center">
                          <span className={"inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold " + meta.bg + " " + meta.text}>
                            <Icon size={11} /> {meta.label}
                          </span>
                        </div>
                      </button>

                      {isExpanded && (
                        <div className="px-4 pb-4 bg-neutral-50/40 border-t border-neutral-100">
                          <div className="grid md:grid-cols-2 gap-4 pt-4">
                            <div className="bg-white rounded-xl border border-neutral-100 p-4">
                              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-3">D&eacute;tail financier</p>
                              <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                  <span className="text-xs text-neutral-500">Montant brut</span>
                                  <span className="text-sm font-bold text-secky-blue-900 font-mono tabular-nums">{formatMoney(t.amount)} XOF</span>
                                </div>
                                <div className="flex justify-between items-center">
                                  <span className="text-xs text-neutral-500">Frais partenaires</span>
                                  <span className="text-sm font-mono tabular-nums text-neutral-600">{t.partnerFee !== null ? "-" + formatMoney(t.partnerFee) + " XOF" : "-"}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                  <span className="text-xs text-neutral-500">Commission SeckyPay</span>
                                  <span className="text-sm font-mono tabular-nums text-neutral-600">{t.seckypayFee !== null ? "-" + formatMoney(t.seckypayFee) + " XOF" : "-"}</span>
                                </div>
                                <div className="pt-2 border-t border-neutral-100 flex justify-between items-center">
                                  <span className="text-xs font-bold text-secky-blue-900">Montant net</span>
                                  <span className="text-base font-extrabold text-status-success font-mono tabular-nums">{t.net !== null ? formatMoney(t.net) + " XOF" : "-"}</span>
                                </div>
                              </div>
                              <p className="text-[10px] text-neutral-400 mt-3 italic">Chaque franc est trac&eacute;. Statut de r&egrave;glement disponible sur chaque transaction.</p>
                            </div>

                            <div className="bg-white rounded-xl border border-neutral-100 p-4">
                              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-3">M&eacute;tadonn&eacute;es</p>
                              <div className="space-y-2">
                                <div>
                                  <p className="text-[10px] text-neutral-400 font-bold uppercase">Statut CDC</p>
                                  <p className="text-sm font-mono font-bold text-secky-blue-900 mt-0.5">{meta.cdc}</p>
                                </div>
                                <div>
                                  <p className="text-[10px] text-neutral-400 font-bold uppercase">R&eacute;f&eacute;rence unique</p>
                                  <div className="flex items-center gap-2 mt-0.5">
                                    <p className="text-sm font-mono text-secky-blue-900 truncate">{t.reference}</p>
                                    <button onClick={() => copy(t.reference, "ref_" + t.id)} className="p-1 rounded hover:bg-neutral-100 text-neutral-400 hover:text-secky-blue-600 shrink-0">
                                      {copiedId === "ref_" + t.id ? <Check size={12} className="text-status-success" /> : <Copy size={12} />}
                                    </button>
                                  </div>
                                </div>
                                <div>
                                  <p className="text-[10px] text-neutral-400 font-bold uppercase">Date</p>
                                  <p className="text-sm font-mono text-secky-blue-900 mt-0.5">{formatDate(t.date)}</p>
                                </div>
                              </div>
                              <Link href={"/logs?q=" + encodeURIComponent(t.reference)} className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-secky-blue-600 hover:text-secky-blue-800">
                                <ExternalLink size={12} /> Voir les logs API de cette transaction
                              </Link>
                            </div>
                          </div>

                          <details className="mt-4">
                            <summary className="cursor-pointer text-xs font-bold text-secky-blue-600 hover:text-secky-blue-800 inline-flex items-center gap-1.5">
                              <FileText size={12} /> Payload API (JSON brut)
                            </summary>
                            <pre className="mt-2 p-3 bg-[#0A1633] text-emerald-300 font-mono text-[11px] rounded-xl overflow-x-auto whitespace-pre">
{JSON.stringify(t.raw, null, 2)}
                            </pre>
                          </details>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
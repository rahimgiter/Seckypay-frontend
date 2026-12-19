"use client";
import { useEffect, useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, FileText, Search, Filter, Loader2, AlertTriangle, CheckCircle2, XCircle, Clock } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import BottomNav from "@/components/BottomNav";

type Log = {
  id: string;
  method: string;
  path: string;
  status: number;
  latencyMs: number;
  ip: string;
  env: "sandbox" | "live";
  requestId: string;
  error?: string;
  createdAt: string;
};

function LogsContent() {
  const searchParams = useSearchParams();
  const [logs, setLogs] = useState<Log[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState(searchParams.get("q") || "");
  const [method, setMethod] = useState("all");
  const [env, setEnv] = useState("all");
  const [statusClass, setStatusClass] = useState("all");

  async function load() {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (q) params.set("q", q);
      if (method !== "all") params.set("method", method);
      if (env !== "all") params.set("env", env);
      if (statusClass !== "all") params.set("status", statusClass);
      const res = await fetch("/api/logs?" + params.toString());
      const j = await res.json();
      setLogs(j.data || []);
    } finally { setLoading(false); }
  }
  useEffect(() => { load(); }, [q, method, env, statusClass]);

  const stats = useMemo(() => {
    const total = logs.length;
    const ok = logs.filter(l => l.status >= 200 && l.status < 300).length;
    const err = logs.filter(l => l.status >= 400).length;
    const avg = total ? Math.round(logs.reduce((s, l) => s + l.latencyMs, 0) / total) : 0;
    return { total, ok, err, avg };
  }, [logs]);

  const statusColor = (s: number) => s >= 200 && s < 300 ? "text-status-success" : s >= 400 ? "text-status-error" : "text-amber-600";
  const statusBg = (s: number) => s >= 200 && s < 300 ? "bg-emerald-50" : s >= 400 ? "bg-red-50" : "bg-amber-50";
  const methodBg = (m: string) => m === "GET" ? "bg-blue-50 text-blue-700" : m === "POST" ? "bg-emerald-50 text-emerald-700" : m === "DELETE" ? "bg-red-50 text-red-700" : "bg-neutral-100 text-neutral-700";

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      <Sidebar />
      <main className="flex-1 md:ml-64 pb-32 md:pb-8">
        <header className="pt-8 pb-4 px-5 md:px-8 flex items-center gap-4">
          <Link href="/dashboard" className="w-10 h-10 flex items-center justify-center bg-white border border-neutral-200 text-secky-blue-900 rounded-full md:hidden">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-2xl font-extrabold text-secky-blue-900 tracking-tight">Logs API</h1>
            <p className="text-sm text-neutral-500 font-medium mt-1">Journal des appels entrants</p>
          </div>
        </header>

        <div className="px-5 md:px-8 mt-4 max-w-6xl mx-auto space-y-4">

          {/* KPI cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-white rounded-xl border border-neutral-100 p-4">
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Total</p>
              <p className="text-2xl font-extrabold text-secky-blue-900 mt-1">{stats.total}</p>
            </div>
            <div className="bg-white rounded-xl border border-neutral-100 p-4">
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Succ&egrave;s</p>
              <p className="text-2xl font-extrabold text-status-success mt-1">{stats.ok}</p>
            </div>
            <div className="bg-white rounded-xl border border-neutral-100 p-4">
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Erreurs</p>
              <p className="text-2xl font-extrabold text-status-error mt-1">{stats.err}</p>
            </div>
            <div className="bg-white rounded-xl border border-neutral-100 p-4">
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Latence moy.</p>
              <p className="text-2xl font-extrabold text-secky-blue-900 mt-1">{stats.avg}<span className="text-sm font-bold text-neutral-400 ml-1">ms</span></p>
            </div>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-xl border border-neutral-100 p-4 flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                value={q}
                onChange={e => setQ(e.target.value)}
                placeholder="Rechercher un path ou requestId..."
                className="w-full h-11 pl-10 pr-4 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 font-medium text-secky-blue-900"
              />
            </div>
            <select value={method} onChange={e => setMethod(e.target.value)} className="h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-medium text-secky-blue-900 focus:outline-none">
              <option value="all">Toutes m&eacute;thodes</option>
              <option value="GET">GET</option>
              <option value="POST">POST</option>
              <option value="DELETE">DELETE</option>
            </select>
            <select value={env} onChange={e => setEnv(e.target.value)} className="h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-medium text-secky-blue-900 focus:outline-none">
              <option value="all">Tous envs</option>
              <option value="sandbox">Sandbox</option>
              <option value="live">Production</option>
            </select>
            <select value={statusClass} onChange={e => setStatusClass(e.target.value)} className="h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-medium text-secky-blue-900 focus:outline-none">
              <option value="all">Tous statuts</option>
              <option value="2xx">2xx</option>
              <option value="4xx">4xx</option>
              <option value="5xx">5xx</option>
            </select>
          </div>

          {/* Table */}
          {loading ? (
            <div className="bg-white rounded-2xl border border-neutral-100 p-12 text-center">
              <Loader2 size={28} className="animate-spin mx-auto text-secky-blue-600" />
            </div>
          ) : logs.length === 0 ? (
            <div className="bg-white rounded-2xl border border-neutral-100 p-12 text-center">
              <div className="w-16 h-16 bg-secky-blue-50 rounded-2xl flex items-center justify-center text-secky-blue-600 mx-auto mb-4">
                <FileText size={32} />
              </div>
              <h2 className="text-lg font-extrabold text-secky-blue-900 mb-2">Aucun log</h2>
              <p className="text-sm text-neutral-500">Aucun appel API correspondant aux filtres.</p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-neutral-100 overflow-hidden">
              <div className="hidden md:grid grid-cols-12 gap-2 px-4 py-2.5 bg-neutral-50 border-b border-neutral-100 text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                <div className="col-span-2">Date</div>
                <div className="col-span-1">Method</div>
                <div className="col-span-4">Path</div>
                <div className="col-span-1">Status</div>
                <div className="col-span-1">Latence</div>
                <div className="col-span-1">Env</div>
                <div className="col-span-2">IP</div>
              </div>
              <div className="divide-y divide-neutral-100">
                {logs.map(l => (
                  <div key={l.id} className="grid grid-cols-1 md:grid-cols-12 gap-2 px-4 py-3 hover:bg-neutral-50/40 transition-colors text-sm">
                    <div className="md:col-span-2 text-[11px] text-neutral-500 font-mono">
                      {new Date(l.createdAt).toLocaleTimeString("fr-FR")}
                    </div>
                    <div className="md:col-span-1">
                      <span className={"inline-block px-1.5 py-0.5 rounded text-[10px] font-bold " + methodBg(l.method)}>{l.method}</span>
                    </div>
                    <div className="md:col-span-4 font-mono text-xs text-secky-blue-900 truncate">{l.path}</div>
                    <div className="md:col-span-1">
                      <span className={"inline-flex items-center gap-1 px-1.5 py-0.5 rounded font-bold text-xs " + statusBg(l.status) + " " + statusColor(l.status)}>
                        {l.status >= 200 && l.status < 300 ? <CheckCircle2 size={11} /> : <XCircle size={11} />}
                        {l.status}
                      </span>
                    </div>
                    <div className="md:col-span-1 text-xs font-mono text-neutral-500">{l.latencyMs}ms</div>
                    <div className="md:col-span-1">
                      <span className={"inline-block px-1.5 py-0.5 rounded text-[10px] font-bold " + (l.env === "live" ? "bg-amber-50 text-amber-700" : "bg-secky-blue-50 text-secky-blue-700")}>
                        {l.env === "live" ? "LIVE" : "SBX"}
                      </span>
                    </div>
                    <div className="md:col-span-2 text-[11px] font-mono text-neutral-400 truncate">{l.ip}</div>
                    {l.error && (
                      <div className="md:col-span-12 text-[11px] text-status-error font-mono mt-1">{l.error}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
export default function LogsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]"><Loader2 size={28} className="animate-spin text-secky-blue-600" /></div>}>
      <LogsContent />
    </Suspense>
  );
}
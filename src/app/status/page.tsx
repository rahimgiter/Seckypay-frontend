"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, AlertTriangle, XCircle, Loader2, Activity, RefreshCw } from "lucide-react";

type Connector = {
  code: string;
  name: string;
  status: string;
  priority: number;
  successRate: number;
  latencyMs: number;
  tx24h: number;
  fails24h: number;
};

type StatusResp = {
  overall: "operational" | "degraded" | "unknown";
  updatedAt: string;
  connectors: Connector[];
};

function statusLabel(s: string): { label: string; cls: string; icon: any } {
  const k = (s || "").toLowerCase();
  if (k === "active" || k === "up" || k === "operational")
    return { label: "Opérationnel", cls: "bg-emerald-50 text-status-success", icon: CheckCircle2 };
  if (k === "degraded")
    return { label: "Dégradé", cls: "bg-amber-50 text-amber-700", icon: AlertTriangle };
  if (k === "down" || k === "offline")
    return { label: "Indisponible", cls: "bg-red-50 text-status-error", icon: XCircle };
  return { label: "Inconnu", cls: "bg-neutral-100 text-neutral-500", icon: AlertTriangle };
}

export default function StatusPage() {
  const [data, setData] = useState<StatusResp | null>(null);
  const [loading, setLoading] = useState(true);
  const [lastRefresh, setLastRefresh] = useState<Date | null>(null);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/status", { cache: "no-store" });
      const j = await res.json();
      setData(j);
      setLastRefresh(new Date());
    } catch {
      setData({ overall: "unknown", updatedAt: new Date().toISOString(), connectors: [] });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    const t = setInterval(load, 30000);
    return () => clearInterval(t);
  }, []);

  const overall = data?.overall || "unknown";
  const overallMeta =
    overall === "operational"
      ? { label: "Tous les systèmes sont opérationnels", cls: "bg-emerald-50 text-status-success border-emerald-200", icon: CheckCircle2 }
      : overall === "degraded"
      ? { label: "Certains services sont dégradés", cls: "bg-amber-50 text-amber-700 border-amber-200", icon: AlertTriangle }
      : { label: "État des services en cours de chargement", cls: "bg-neutral-50 text-neutral-500 border-neutral-200", icon: Activity };

  const OverallIcon = overallMeta.icon;

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-6">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-secky-blue-600 hover:underline mb-3">
            <ArrowLeft size={16} /> Retour à l'accueil
          </Link>
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-secky-blue-900 tracking-tight">État des services</h1>
              <p className="text-sm text-neutral-500 font-medium mt-1">Statut en temps réel des connecteurs de paiement</p>
            </div>
            <button
              onClick={load}
              disabled={loading}
              className="inline-flex items-center gap-2 h-10 px-4 bg-white border border-neutral-200 rounded-xl text-xs font-bold text-secky-blue-900 hover:bg-neutral-50 disabled:opacity-50"
            >
              {loading ? <Loader2 size={14} className="animate-spin" /> : <RefreshCw size={14} />}
              Actualiser
            </button>
          </div>
        </header>

        <div className={"rounded-2xl border p-5 mb-4 flex items-center gap-3 " + overallMeta.cls}>
          <OverallIcon size={24} className="shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="text-base font-extrabold">{overallMeta.label}</p>
            {lastRefresh && (
              <p className="text-xs font-medium opacity-70 mt-0.5">
                Dernière vérification : {lastRefresh.toLocaleTimeString("fr-FR")}
              </p>
            )}
          </div>
        </div>

        {loading && !data ? (
          <div className="bg-white rounded-2xl border border-neutral-100 p-12 text-center">
            <Loader2 size={28} className="animate-spin mx-auto text-secky-blue-600" />
          </div>
        ) : !data || data.connectors.length === 0 ? (
          <div className="bg-white rounded-2xl border border-neutral-100 p-12 text-center">
            <Activity size={32} className="mx-auto text-neutral-300 mb-3" />
            <h2 className="text-lg font-extrabold text-secky-blue-900">Aucun service à afficher</h2>
            <p className="text-sm text-neutral-500 mt-1">Les connecteurs seront listés ici dès qu'ils seront disponibles.</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-neutral-100 overflow-hidden">
            <div className="divide-y divide-neutral-100">
              {data.connectors.map((c) => {
                const meta = statusLabel(c.status);
                const Icon = meta.icon;
                return (
                  <div key={c.code} className="p-4 flex items-center gap-3">
                    <div className={"w-10 h-10 rounded-xl flex items-center justify-center shrink-0 " + meta.cls}>
                      <Icon size={18} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-extrabold text-secky-blue-900 truncate">{c.name}</p>
                      <p className="text-[11px] text-neutral-500 font-mono truncate">{c.code}</p>
                    </div>
                    <div className="hidden md:flex items-center gap-4 text-right shrink-0">
                      <div>
                        <p className="text-[10px] font-bold text-neutral-400 uppercase">Succès</p>
                        <p className="text-sm font-extrabold text-secky-blue-900 font-mono tabular-nums">{c.successRate.toFixed(1)}%</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-neutral-400 uppercase">Latence</p>
                        <p className="text-sm font-extrabold text-secky-blue-900 font-mono tabular-nums">{c.latencyMs}ms</p>
                      </div>
                    </div>
                    <span className={"inline-flex items-center px-2 py-1 rounded-full text-[10px] font-bold shrink-0 " + meta.cls}>
                      {meta.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <p className="text-xs text-neutral-400 text-center mt-6">
          Les données sont actualisées automatiquement toutes les 30 secondes.
        </p>
      </div>
    </div>
  );
}
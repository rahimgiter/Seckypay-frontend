"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Loader2, Shield, Activity, AlertTriangle, Building2, FileCheck, Users, Zap, Settings, FileText, TrendingUp, ArrowRight, CheckCircle2, Clock, LogOut } from "lucide-react";

type Company = { id: string; name: string; status: string; volume30d: number; profileType: string };
type Connector = { id: string; name: string; status: string; successRate: number };
type Incident = { id: string; title: string; connectorName: string; severity: string; status: string; startedAt: string };
type PendingItem = { dossier: { id: string; companyName: string } };

export default function AdminDashboard() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [connectors, setConnectors] = useState<Connector[]>([]);
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [pending, setPending] = useState<PendingItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [admin, setAdmin] = useState<{ email: string; name: string; role: string } | null>(null);

  async function load() {
    setLoading(true);
    try {
      fetch("/api/auth/admin/me").then(r => r.ok ? r.json() : null).then(j => { if (j?.admin) setAdmin(j.admin); }).catch(() => {});
      const [co, cn, inc, pe] = await Promise.all([
        fetch("/api/admin/companies").then(r => r.json()),
        fetch("/api/admin/connectors").then(r => r.json()),
        fetch("/api/admin/incidents").then(r => r.json()),
        fetch("/api/admin/onboarding").then(r => r.json()),
      ]);
      setCompanies(co.data || []);
      setConnectors(cn.data || []);
      setIncidents(inc.data || []);
      setPending(pe.data || []);
    } finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  const stats = {
    totalMerchants: companies.length,
    activeMerchants: companies.filter(c => c.status === "active").length,
    suspendedMerchants: companies.filter(c => c.status === "suspended").length,
    pendingOnboarding: pending.length,
    totalVolume: companies.reduce((s, c) => s + c.volume30d, 0),
    activeConnectors: connectors.filter(c => c.status === "active").length,
    degradedConnectors: connectors.filter(c => c.status === "degraded").length,
    downConnectors: connectors.filter(c => c.status === "down").length,
    openIncidents: incidents.filter(i => i.status !== "resolved").length,
  };

  const fmt = (n: number) => Math.round(n).toLocaleString("fr-FR");

  async function handleLogout() {
    await fetch("/api/auth/admin/logout", { method: "POST" });
    window.location.href = "/admin-login";
  }

  const navCards = [
    { href: "/admin/onboarding", label: "Onboarding", desc: "File d'attente KYC/KYB", icon: FileCheck, color: "text-blue-600 bg-blue-50", badge: stats.pendingOnboarding },
    { href: "/admin/companies", label: "Marchands", desc: "Gestion des comptes", icon: Building2, color: "text-secky-blue-600 bg-secky-blue-50", badge: stats.totalMerchants },
    { href: "/admin/connectors", label: "Connecteurs", desc: "Routage & prestataires", icon: Activity, color: "text-emerald-600 bg-emerald-50", badge: stats.activeConnectors + "/" + connectors.length },
    { href: "/admin/incidents", label: "Incidents", desc: "Suivi & interventions", icon: AlertTriangle, color: "text-amber-600 bg-amber-50", badge: stats.openIncidents },
    { href: "/admin/transactions", label: "Transactions", desc: "Vue cross-marchands", icon: Zap, color: "text-purple-600 bg-purple-50" },
    { href: "/admin/team", label: "Equipe admin", desc: "Admins internes & roles", icon: Users, color: "text-pink-600 bg-pink-50" },
    { href: "/admin/audit", label: "Audit", desc: "Journal des actions", icon: FileText, color: "text-neutral-600 bg-neutral-100" },
    { href: "/admin/settings", label: "Parametres", desc: "Config plateforme", icon: Settings, color: "text-neutral-600 bg-neutral-100" },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <Loader2 size={32} className="animate-spin text-secky-blue-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-secky-blue-900 flex items-center justify-center">
              <Shield size={16} className="text-white" />
            </div>
            <span className="text-xs font-bold text-secky-blue-600 uppercase tracking-wider">Espace admin SeckyPay</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-secky-blue-900 tracking-tight">Tableau de bord plateforme</h1>
          <p className="text-sm text-neutral-500 font-medium mt-1">Vue globale equipe technique</p>
          {admin && (
            <div className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-white border border-neutral-100 p-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-secky-blue-50 flex items-center justify-center text-secky-blue-600 text-xs font-bold">{admin.name.slice(0, 2).toUpperCase()}</div>
                <div>
                  <p className="text-xs font-bold text-secky-blue-900">{admin.name}</p>
                  <p className="text-[10px] text-neutral-500 font-mono">{admin.email} &middot; {admin.role}</p>
                </div>
              </div>
              <button onClick={handleLogout} className="inline-flex items-center gap-1.5 h-9 px-3 bg-red-50 text-status-error text-xs font-bold rounded-lg hover:bg-red-100">
                <LogOut size={12} /> Deconnexion
              </button>
            </div>
          )}
        </header>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div className="bg-secky-blue-900 text-white rounded-2xl p-5 relative overflow-hidden">
            <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-secky-cyan-400/20 blur-2xl" />
            <div className="relative">
              <p className="text-[10px] font-bold uppercase tracking-wider opacity-70">Volume 30j</p>
              <p className="text-2xl font-extrabold mt-2 tabular-nums font-mono">{fmt(stats.totalVolume)}</p>
              <p className="text-xs opacity-70 font-medium">XOF</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-neutral-100 p-5">
            <p className="text-[10px] font-bold text-neutral-400 uppercase">Marchands actifs</p>
            <p className="text-2xl font-extrabold text-status-success mt-2">{stats.activeMerchants}</p>
            <p className="text-xs text-neutral-500 font-medium">{stats.totalMerchants} total &middot; {stats.suspendedMerchants} suspendus</p>
          </div>
          <div className="bg-white rounded-2xl border border-neutral-100 p-5">
            <p className="text-[10px] font-bold text-neutral-400 uppercase">Connecteurs actifs</p>
            <p className="text-2xl font-extrabold text-secky-blue-900 mt-2">{stats.activeConnectors}<span className="text-sm text-neutral-400 font-bold">/{connectors.length}</span></p>
            <p className="text-xs text-neutral-500 font-medium">{stats.degradedConnectors} d\u00e9grad\u00e9s &middot; {stats.downConnectors} down</p>
          </div>
          <div className="bg-white rounded-2xl border border-neutral-100 p-5">
            <p className="text-[10px] font-bold text-neutral-400 uppercase">Incidents ouverts</p>
            <p className={"text-2xl font-extrabold mt-2 " + (stats.openIncidents > 0 ? "text-status-error" : "text-status-success")}>{stats.openIncidents}</p>
            <p className="text-xs text-neutral-500 font-medium">{stats.pendingOnboarding} dossier{stats.pendingOnboarding > 1 ? "s" : ""} en attente</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div className="md:col-span-2 bg-white rounded-2xl border border-neutral-100 p-5">
            <h3 className="text-sm font-extrabold text-secky-blue-900 mb-3">Acc\u00e8s rapide</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {navCards.map(nc => {
                const NIcon = nc.icon;
                return (
                  <Link key={nc.href} href={nc.href} className="group relative rounded-xl border border-neutral-200 p-3 hover:border-secky-blue-600 hover:shadow-md transition-all">
                    <div className={"w-9 h-9 rounded-lg flex items-center justify-center mb-2 " + nc.color}>
                      <NIcon size={16} />
                    </div>
                    <p className="text-sm font-bold text-secky-blue-900 leading-tight">{nc.label}</p>
                    <p className="text-[10px] text-neutral-500 mt-0.5 leading-tight">{nc.desc}</p>
                    {nc.badge !== undefined && nc.badge !== 0 && (
                      <span className="absolute top-2 right-2 min-w-[18px] h-[18px] rounded-full bg-secky-blue-600 text-white text-[10px] font-bold flex items-center justify-center px-1">
                        {nc.badge}
                      </span>
                    )}
                    <ArrowRight size={12} className="absolute bottom-3 right-3 text-neutral-300 group-hover:text-secky-blue-600 group-hover:translate-x-0.5 transition-all" />
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-neutral-100 p-5">
            <h3 className="text-sm font-extrabold text-secky-blue-900 mb-3">Alertes</h3>
            <div className="space-y-2">
              {stats.openIncidents > 0 && (
                <Link href="/admin/incidents" className="block rounded-xl bg-red-50 border border-red-200 p-3 hover:bg-red-100 transition-colors">
                  <div className="flex items-start gap-2">
                    <AlertTriangle size={14} className="text-status-error mt-0.5 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-status-error">{stats.openIncidents} incident{stats.openIncidents > 1 ? "s" : ""} ouvert{stats.openIncidents > 1 ? "s" : ""}</p>
                      <p className="text-[10px] text-red-700 mt-0.5">Intervention requise</p>
                    </div>
                  </div>
                </Link>
              )}
              {stats.pendingOnboarding > 0 && (
                <Link href="/admin/onboarding" className="block rounded-xl bg-amber-50 border border-amber-200 p-3 hover:bg-amber-100 transition-colors">
                  <div className="flex items-start gap-2">
                    <Clock size={14} className="text-amber-700 mt-0.5 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-amber-800">{stats.pendingOnboarding} dossier{stats.pendingOnboarding > 1 ? "s" : ""} KYC en attente</p>
                      <p className="text-[10px] text-amber-700 mt-0.5">\u00c0 examiner</p>
                    </div>
                  </div>
                </Link>
              )}
              {stats.degradedConnectors > 0 && (
                <Link href="/admin/connectors" className="block rounded-xl bg-orange-50 border border-orange-200 p-3 hover:bg-orange-100 transition-colors">
                  <div className="flex items-start gap-2">
                    <Activity size={14} className="text-orange-700 mt-0.5 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-orange-800">{stats.degradedConnectors} connecteur{stats.degradedConnectors > 1 ? "s" : ""} d\u00e9grad\u00e9{stats.degradedConnectors > 1 ? "s" : ""}</p>
                      <p className="text-[10px] text-orange-700 mt-0.5">Performance r\u00e9duite</p>
                    </div>
                  </div>
                </Link>
              )}
              {stats.openIncidents === 0 && stats.pendingOnboarding === 0 && stats.degradedConnectors === 0 && (
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-center">
                  <CheckCircle2 size={20} className="text-status-success mx-auto mb-1.5" />
                  <p className="text-xs font-bold text-status-success">Tout est op\u00e9rationnel</p>
                  <p className="text-[10px] text-emerald-700 mt-0.5">Aucune action requise</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl border border-neutral-100 p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-extrabold text-secky-blue-900">Derniers incidents</h3>
              <Link href="/admin/incidents" className="text-xs font-bold text-secky-blue-600 hover:underline">Voir tout</Link>
            </div>
            {incidents.length === 0 ? (
              <p className="text-xs text-neutral-400 italic text-center py-4">Aucun incident r\u00e9cent</p>
            ) : (
              <div className="space-y-2">
                {incidents.slice(0, 4).map(inc => (
                  <Link key={inc.id} href="/admin/incidents" className="flex items-center gap-2 p-2 rounded-lg hover:bg-neutral-50">
                    <div className={"w-7 h-7 rounded-lg flex items-center justify-center shrink-0 " + (inc.status === "resolved" ? "bg-emerald-50 text-status-success" : inc.severity === "critical" ? "bg-red-50 text-status-error" : "bg-amber-50 text-amber-700")}>
                      {inc.status === "resolved" ? <CheckCircle2 size={13} /> : <AlertTriangle size={13} />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-secky-blue-900 truncate">{inc.title}</p>
                      <p className="text-[10px] text-neutral-500 truncate">{inc.connectorName}</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-neutral-100 p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-extrabold text-secky-blue-900">\u00c9tat connecteurs</h3>
              <Link href="/admin/connectors" className="text-xs font-bold text-secky-blue-600 hover:underline">G\u00e9rer</Link>
            </div>
            <div className="space-y-2">
              {connectors.map(c => (
                <div key={c.id} className="flex items-center justify-between gap-2 p-2 rounded-lg hover:bg-neutral-50">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className={"w-2 h-2 rounded-full shrink-0 " + (c.status === "active" ? "bg-status-success" : c.status === "degraded" ? "bg-amber-500" : "bg-status-error")} />
                    <span className="text-xs font-bold text-secky-blue-900 truncate">{c.name}</span>
                  </div>
                  <span className="text-[11px] font-mono text-neutral-500 shrink-0">{c.successRate}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
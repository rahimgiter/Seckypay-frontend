"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, Activity, AlertTriangle, CheckCircle2, XCircle, Clock, Save, X, Power, Settings2, TrendingUp, Zap } from "lucide-react";

type Conn = {
  id: string; code: string; name: string; type: "mobile_money" | "card";
  status: "active" | "degraded" | "down"; priority: number;
  successRate: number; avgLatencyMs: number; tx24h: number; failures24h: number;
  environment: "live" | "sandbox"; lastIncidentAt?: string; lastIncidentReason?: string;
};
type Rule = {
  id: string; operatorCode: string; operatorName: string;
  primaryConnectorId: string; fallbackConnectorId: string | null;
  thresholdPct: number; cooldownSeconds: number; enabled: boolean;
};

const STATUS = {
  active:   { label: "Actif",     bg: "bg-emerald-50", text: "text-status-success", Icon: CheckCircle2 },
  degraded: { label: "D\u00e9grad\u00e9",   bg: "bg-amber-50",   text: "text-amber-700",    Icon: AlertTriangle },
  down:     { label: "Down",      bg: "bg-red-50",     text: "text-status-error",  Icon: XCircle },
};

export default function AdminConnectorsPage() {
  const [conns, setConns] = useState<Conn[]>([]);
  const [rules, setRules] = useState<Rule[]>([]);
  const [loading, setLoading] = useState(true);
  const [acting, setActing] = useState<string | null>(null);
  const [modal, setModal] = useState<{ conn: Conn; target: "degraded" | "down" } | null>(null);
  const [reason, setReason] = useState("");
  const [editingRule, setEditingRule] = useState<Rule | null>(null);
  const [savingRule, setSavingRule] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const [c, r] = await Promise.all([
        fetch("/api/admin/connectors").then(x => x.json()),
        fetch("/api/admin/routing-rules").then(x => x.json()),
      ]);
      setConns(c.data || []);
      setRules(r.data || []);
    } finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  async function setConnStatus(conn: Conn, status: "active" | "degraded" | "down", incidentReason?: string) {
    setActing(conn.id);
    try {
      await fetch("/api/admin/connectors/" + conn.id, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, incidentReason }),
      });
      setModal(null);
      setReason("");
      await load();
    } finally { setActing(null); }
  }

  async function saveRule() {
    if (!editingRule) return;
    setSavingRule(true);
    try {
      await fetch("/api/admin/routing-rules/" + editingRule.id, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          primaryConnectorId: editingRule.primaryConnectorId,
          fallbackConnectorId: editingRule.fallbackConnectorId,
          thresholdPct: Number(editingRule.thresholdPct),
          cooldownSeconds: Number(editingRule.cooldownSeconds),
          enabled: editingRule.enabled,
        }),
      });
      setEditingRule(null);
      await load();
    } finally { setSavingRule(false); }
  }

  const connById = (id: string | null) => id ? conns.find(c => c.id === id) : undefined;

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-6">
          <Link href="/admin" className="inline-flex items-center gap-2 text-sm font-bold text-secky-blue-600 hover:underline mb-3">
            <ArrowLeft size={16} /> Retour admin
          </Link>
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-secky-blue-900 tracking-tight">Connecteurs &amp; Routage</h1>
              <p className="text-sm text-neutral-500 font-medium mt-1">Prestataires de paiement et r\u00e8gles d&apos;orchestration (CDC \u00a712)</p>
            </div>
          </div>
        </header>

        {loading ? (
          <div className="bg-white rounded-2xl border border-neutral-100 p-12 text-center">
            <Loader2 size={28} className="animate-spin mx-auto text-secky-blue-600" />
          </div>
        ) : (
          <div className="space-y-4">
            {/* Connecteurs */}
            <div className="bg-white rounded-2xl border border-neutral-100 overflow-hidden">
              <div className="p-5 border-b border-neutral-100 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Activity size={18} className="text-secky-blue-600" />
                  <h3 className="text-sm font-extrabold text-secky-blue-900">Connecteurs ({conns.length})</h3>
                </div>
                <span className="text-[11px] text-neutral-400 font-medium">Statut en temps r\u00e9el</span>
              </div>
              <div className="divide-y divide-neutral-100">
                {conns.map(c => {
                  const sm = STATUS[c.status];
                  const SIcon = sm.Icon;
                  return (
                    <div key={c.id} className="p-4 flex flex-col md:flex-row md:items-center gap-3">
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div className={"w-10 h-10 rounded-xl flex items-center justify-center shrink-0 " + sm.bg + " " + sm.text}>
                          <SIcon size={18} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <p className="font-bold text-secky-blue-900 text-sm">{c.name}</p>
                            <code className="text-[10px] font-mono text-neutral-400">{c.code}</code>
                            <span className={"inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold " + sm.bg + " " + sm.text}>
                              <SIcon size={10} /> {sm.label}
                            </span>
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-neutral-100 text-neutral-500 uppercase">P{c.priority}</span>
                            {c.environment === "sandbox" && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-purple-50 text-purple-600">SANDBOX</span>}
                          </div>
                          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1.5 text-[11px] font-mono">
                            <span className="text-neutral-500">Succ\u00e8s <strong className="text-secky-blue-900">{c.successRate}%</strong></span>
                            <span className="text-neutral-500">Latence <strong className="text-secky-blue-900">{c.avgLatencyMs}ms</strong></span>
                            <span className="text-neutral-500">Tx 24h <strong className="text-secky-blue-900">{c.tx24h}</strong></span>
                            <span className="text-neutral-500">\u00c9checs 24h <strong className="text-status-error">{c.failures24h}</strong></span>
                          </div>
                          {c.lastIncidentReason && c.status !== "active" && (
                            <p className="text-[11px] text-neutral-600 mt-1 italic">Incident : {c.lastIncidentReason}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-1.5 shrink-0">
                        {c.status !== "active" && (
                          <button onClick={() => setConnStatus(c, "active")} disabled={acting === c.id} className="h-9 px-3 bg-emerald-50 border border-emerald-200 text-status-success text-xs font-bold rounded-lg hover:bg-emerald-100 disabled:opacity-50 inline-flex items-center gap-1.5">
                            {acting === c.id ? <Loader2 size={12} className="animate-spin" /> : <Power size={12} />} Activer
                          </button>
                        )}
                        {c.status !== "degraded" && c.status !== "down" && (
                          <>
                            <button onClick={() => { setModal({ conn: c, target: "degraded" }); setReason(""); }} className="h-9 px-3 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold rounded-lg hover:bg-amber-100 inline-flex items-center gap-1.5">
                              <AlertTriangle size={12} /> D\u00e9grader
                            </button>
                            <button onClick={() => { setModal({ conn: c, target: "down" }); setReason(""); }} className="h-9 px-3 bg-red-50 border border-red-200 text-status-error text-xs font-bold rounded-lg hover:bg-red-100 inline-flex items-center gap-1.5">
                              <XCircle size={12} /> Down
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Routing rules */}
            <div className="bg-white rounded-2xl border border-neutral-100 overflow-hidden">
              <div className="p-5 border-b border-neutral-100 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Settings2 size={18} className="text-secky-blue-600" />
                  <h3 className="text-sm font-extrabold text-secky-blue-900">R\u00e8gles de routage ({rules.length})</h3>
                </div>
                <span className="text-[11px] text-neutral-400 font-medium">Priorit\u00e9 + bascule + cooldown</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left min-w-[800px]">
                  <thead>
                    <tr className="bg-neutral-50 border-b border-neutral-100 text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                      <th className="px-4 py-2.5">Op\u00e9rateur</th>
                      <th className="px-4 py-2.5">Primaire</th>
                      <th className="px-4 py-2.5">Fallback</th>
                      <th className="px-4 py-2.5 text-right">Seuil</th>
                      <th className="px-4 py-2.5 text-right">Cooldown</th>
                      <th className="px-4 py-2.5">\u00c9tat</th>
                      <th className="px-4 py-2.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {rules.map(r => {
                      const prim = connById(r.primaryConnectorId);
                      const fb = connById(r.fallbackConnectorId);
                      return (
                        <tr key={r.id} className="hover:bg-neutral-50/40">
                          <td className="px-4 py-3 text-sm font-bold text-secky-blue-900">{r.operatorName}</td>
                          <td className="px-4 py-3 text-xs font-mono text-secky-blue-900">{prim?.name || r.primaryConnectorId}</td>
                          <td className="px-4 py-3 text-xs font-mono text-neutral-500">{fb?.name || (r.fallbackConnectorId ? r.fallbackConnectorId : "-")}</td>
                          <td className="px-4 py-3 text-xs font-mono text-right text-secky-blue-900">{r.thresholdPct}%</td>
                          <td className="px-4 py-3 text-xs font-mono text-right text-secky-blue-900">{r.cooldownSeconds}s</td>
                          <td className="px-4 py-3">
                            {r.enabled
                              ? <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-status-success"><CheckCircle2 size={10} /> Active</span>
                              : <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-neutral-100 text-neutral-500"><XCircle size={10} /> D\u00e9sactiv\u00e9e</span>
                            }
                          </td>
                          <td className="px-4 py-3 text-right">
                            <button onClick={() => setEditingRule({ ...r })} className="text-xs font-bold text-secky-blue-600 hover:underline">
                              Modifier
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modal simulate incident */}
      {modal && (
        <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => !acting && setModal(null)}>
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className={"w-12 h-12 rounded-xl flex items-center justify-center mb-4 " + (modal.target === "down" ? "bg-red-50 text-status-error" : "bg-amber-50 text-amber-700")}>
              {modal.target === "down" ? <XCircle size={24} /> : <AlertTriangle size={24} />}
            </div>
            <h3 className="text-xl font-extrabold text-secky-blue-900 mb-1">
              Passer {modal.conn.name} en {modal.target === "down" ? "DOWN" : "D\u00c9GRAD\u00c9"} ?
            </h3>
            <p className="text-sm text-neutral-500 mb-4">
              Un incident sera automatiquement cr\u00e9\u00e9. Le fallback sera activ\u00e9 si configur\u00e9.
            </p>
            <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Raison de l&apos;incident</label>
            <textarea
              value={reason}
              onChange={e => setReason(e.target.value)}
              rows={3}
              placeholder={modal.target === "down" ? "Ex: API indisponible depuis 10h..." : "Ex: Latence > 500ms..."}
              className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 font-medium text-secky-blue-900 resize-none mb-4"
            />
            <div className="flex gap-2">
              <button onClick={() => setModal(null)} disabled={acting === modal.conn.id} className="flex-1 h-11 rounded-xl border border-neutral-200 font-bold text-sm text-neutral-600 hover:bg-neutral-50 disabled:opacity-50">Annuler</button>
              <button onClick={() => setConnStatus(modal.conn, modal.target, reason)} disabled={acting === modal.conn.id} className={"flex-1 h-11 rounded-xl text-white font-bold text-sm disabled:opacity-50 flex items-center justify-center gap-2 " + (modal.target === "down" ? "bg-status-error hover:opacity-90" : "bg-amber-600 hover:opacity-90")}>
                {acting === modal.conn.id ? <Loader2 size={14} className="animate-spin" /> : <AlertTriangle size={14} />}
                Confirmer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal edit rule */}
      {editingRule && (
        <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => !savingRule && setEditingRule(null)}>
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
            <h3 className="text-xl font-extrabold text-secky-blue-900 mb-1">Modifier la r\u00e8gle</h3>
            <p className="text-sm text-neutral-500 mb-5">{editingRule.operatorName}</p>

            <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Connecteur primaire</label>
            <select
              value={editingRule.primaryConnectorId}
              onChange={e => setEditingRule({ ...editingRule, primaryConnectorId: e.target.value })}
              className="w-full h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-medium text-secky-blue-900 mb-4"
            >
              {conns.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>

            <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Fallback (optionnel)</label>
            <select
              value={editingRule.fallbackConnectorId || ""}
              onChange={e => setEditingRule({ ...editingRule, fallbackConnectorId: e.target.value || null })}
              className="w-full h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-medium text-secky-blue-900 mb-4"
            >
              <option value="">Aucun fallback</option>
              {conns.filter(c => c.id !== editingRule.primaryConnectorId).map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Seuil bascule (%)</label>
                <input
                  type="number"
                  min={50} max={100}
                  value={editingRule.thresholdPct}
                  onChange={e => setEditingRule({ ...editingRule, thresholdPct: Number(e.target.value) })}
                  className="w-full h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-mono font-bold text-secky-blue-900"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Cooldown (s)</label>
                <input
                  type="number"
                  min={0}
                  value={editingRule.cooldownSeconds}
                  onChange={e => setEditingRule({ ...editingRule, cooldownSeconds: Number(e.target.value) })}
                  className="w-full h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-mono font-bold text-secky-blue-900"
                />
              </div>
            </div>

            <label className="flex items-center gap-2 mb-5 cursor-pointer">
              <input
                type="checkbox"
                checked={editingRule.enabled}
                onChange={e => setEditingRule({ ...editingRule, enabled: e.target.checked })}
                className="w-4 h-4 rounded border-neutral-300 text-secky-blue-600"
              />
              <span className="text-sm font-bold text-secky-blue-900">R\u00e8gle activ\u00e9e</span>
            </label>

            <div className="flex gap-2">
              <button onClick={() => setEditingRule(null)} disabled={savingRule} className="flex-1 h-11 rounded-xl border border-neutral-200 font-bold text-sm text-neutral-600 hover:bg-neutral-50 disabled:opacity-50">Annuler</button>
              <button onClick={saveRule} disabled={savingRule} className="flex-1 h-11 rounded-xl bg-secky-blue-600 text-white font-bold text-sm hover:bg-secky-blue-800 disabled:opacity-50 flex items-center justify-center gap-2">
                {savingRule ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
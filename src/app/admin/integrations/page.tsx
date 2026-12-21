"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, Plug, CheckCircle2, XCircle, Settings2, X, Save, MessageSquare, Activity, Zap, CreditCard, Database } from "lucide-react";

type Integration = {
  id: string; code: string; name: string;
  category: "communication" | "monitoring" | "automation" | "payment" | "storage";
  description: string; enabled: boolean;
  config: Record<string, string>;
  connectedAt?: string; lastError?: string;
};

const CATEGORY_ICON: Record<string, any> = {
  communication: MessageSquare, monitoring: Activity, automation: Zap, payment: CreditCard, storage: Database,
};
const CATEGORY_LABEL: Record<string, string> = {
  communication: "Communication", monitoring: "Monitoring", automation: "Automation", payment: "Paiement", storage: "Stockage",
};
const CATEGORY_STYLE: Record<string, string> = {
  communication: "bg-blue-50 text-blue-700",
  monitoring: "bg-purple-50 text-purple-700",
  automation: "bg-amber-50 text-amber-700",
  payment: "bg-emerald-50 text-status-success",
  storage: "bg-neutral-100 text-neutral-600",
};

export default function AdminIntegrationsPage() {
  const [integ, setInteg] = useState<Integration[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Integration | null>(null);
  const [cfg, setCfg] = useState<Record<string, string>>({});
  const [enabled, setEnabled] = useState(false);
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/integrations");
      const j = await res.json();
      setInteg(j.data || []);
    } finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  function openEdit(i: Integration) {
    setEditing(i);
    setCfg({ ...i.config });
    setEnabled(i.enabled);
  }

  async function save() {
    if (!editing) return;
    setSaving(true);
    try {
      await fetch("/api/admin/integrations/" + editing.id, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ enabled, config: cfg }),
      });
      setEditing(null);
      await load();
    } finally { setSaving(false); }
  }

  async function toggleEnabled(i: Integration) {
    await fetch("/api/admin/integrations/" + i.id, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ enabled: !i.enabled }),
    });
    await load();
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <header className="mb-6">
          <Link href="/admin" className="inline-flex items-center gap-2 text-sm font-bold text-secky-blue-600 hover:underline mb-3">
            <ArrowLeft size={16} /> Retour admin
          </Link>
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-secky-blue-900 tracking-tight">Int\u00e9grations tierces</h1>
            <p className="text-sm text-neutral-500 font-medium mt-1">Connecter des services externes</p>
          </div>
        </header>

        {loading ? (
          <div className="bg-white rounded-2xl border border-neutral-100 p-12 text-center"><Loader2 size={28} className="animate-spin mx-auto text-secky-blue-600" /></div>
        ) : (
          <div className="grid md:grid-cols-2 gap-3">
            {integ.map(i => {
              const Icon = CATEGORY_ICON[i.category] || Plug;
              return (
                <div key={i.id} className={"bg-white rounded-2xl border p-5 " + (i.enabled ? "border-emerald-200" : "border-neutral-100")}>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className={"w-10 h-10 rounded-xl flex items-center justify-center shrink-0 " + CATEGORY_STYLE[i.category]}>
                        <Icon size={18} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <h3 className="text-sm font-extrabold text-secky-blue-900">{i.name}</h3>
                          <span className={"text-[10px] font-bold px-2 py-0.5 rounded-full " + CATEGORY_STYLE[i.category]}>{CATEGORY_LABEL[i.category]}</span>
                        </div>
                        <p className="text-xs text-neutral-500">{i.description}</p>
                      </div>
                    </div>
                    <button onClick={() => openEdit(i)} className="w-9 h-9 rounded-lg hover:bg-neutral-100 text-neutral-500 hover:text-secky-blue-600 flex items-center justify-center shrink-0">
                      <Settings2 size={15} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className={"inline-flex items-center gap-1.5 text-xs font-bold " + (i.enabled ? "text-status-success" : "text-neutral-400")}>
                      {i.enabled ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                      {i.enabled ? "Connect\u00e9" : "Non connect\u00e9"}
                    </span>
                    <button onClick={() => toggleEnabled(i)} className={"h-9 px-3 text-xs font-bold rounded-lg inline-flex items-center gap-1.5 " + (i.enabled ? "bg-red-50 text-status-error hover:bg-red-100" : "bg-secky-blue-600 text-white hover:bg-secky-blue-800")}>
                      {i.enabled ? "D\u00e9sactiver" : "Activer"}
                    </button>
                  </div>

                  {i.connectedAt && (
                    <p className="text-[10px] text-neutral-400 font-mono mt-2">Connect\u00e9 le {new Date(i.connectedAt).toLocaleDateString("fr-FR")}</p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {editing && (
        <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => !saving && setEditing(null)}>
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="p-5 border-b border-neutral-100 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-extrabold text-secky-blue-900">{editing.name}</h3>
                <p className="text-xs text-neutral-500 mt-0.5">{editing.description}</p>
              </div>
              <button onClick={() => setEditing(null)} disabled={saving} className="w-9 h-9 rounded-lg hover:bg-neutral-100 flex items-center justify-center text-neutral-400"><X size={18} /></button>
            </div>
            <div className="p-5 space-y-4">
              {Object.keys(editing.config).map(key => (
                <div key={key}>
                  <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">{key}</label>
                  <input
                    type={key.toLowerCase().includes("token") || key.toLowerCase().includes("key") || key.toLowerCase().includes("dsn") ? "password" : "text"}
                    value={cfg[key] || ""}
                    onChange={e => setCfg({ ...cfg, [key]: e.target.value })}
                    className="w-full h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-mono focus:outline-none focus:border-secky-blue-600 text-secky-blue-900"
                  />
                </div>
              ))}
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={enabled} onChange={e => setEnabled(e.target.checked)} className="w-4 h-4 rounded border-neutral-300 text-secky-blue-600" />
                <span className="text-sm font-bold text-secky-blue-900">Activer l'int\u00e9gration</span>
              </label>
            </div>
            <div className="p-5 border-t border-neutral-100 flex gap-2">
              <button onClick={() => setEditing(null)} disabled={saving} className="flex-1 h-11 rounded-xl border border-neutral-200 font-bold text-sm text-neutral-600 hover:bg-neutral-50 disabled:opacity-50">Annuler</button>
              <button onClick={save} disabled={saving} className="flex-1 h-11 rounded-xl bg-secky-blue-600 text-white font-bold text-sm hover:bg-secky-blue-800 disabled:opacity-50 flex items-center justify-center gap-2">
                {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />} Enregistrer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
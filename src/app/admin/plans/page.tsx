"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, TrendingUp, Edit3, X, Save, CheckCircle2, XCircle } from "lucide-react";

type Plan = {
  id: string; code: string; name: string; description: string;
  commissionPct: number; fixedFee: number; monthlyFee: number;
  minVolume: number; maxVolume: number;
  features: string[]; active: boolean; createdAt: string;
};

function fmt(n: number) { return Math.round(n).toLocaleString("fr-FR"); }

export default function AdminPlansPage() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Plan | null>(null);
  const [pct, setPct] = useState(1.0);
  const [fixed, setFixed] = useState(0);
  const [monthly, setMonthly] = useState(0);
  const [desc, setDesc] = useState("");
  const [active, setActive] = useState(true);
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/plans");
      const j = await res.json();
      setPlans(j.data || []);
    } finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  function openEdit(p: Plan) {
    setEditing(p);
    setPct(p.commissionPct);
    setFixed(p.fixedFee);
    setMonthly(p.monthlyFee);
    setDesc(p.description);
    setActive(p.active);
  }

  async function save() {
    if (!editing) return;
    setSaving(true);
    try {
      await fetch("/api/admin/plans/" + editing.id, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          commissionPct: Number(pct),
          fixedFee: Number(fixed),
          monthlyFee: Number(monthly),
          description: desc,
          active,
        }),
      });
      setEditing(null);
      await load();
    } finally { setSaving(false); }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <header className="mb-6">
          <Link href="/admin" className="inline-flex items-center gap-2 text-sm font-bold text-secky-blue-600 hover:underline mb-3">
            <ArrowLeft size={16} /> Retour admin
          </Link>
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-secky-blue-900 tracking-tight">Plans &amp; commissions</h1>
            <p className="text-sm text-neutral-500 font-medium mt-1">Configuration des plans tarifaires</p>
          </div>
        </header>

        <div className="bg-secky-blue-50 border border-secky-blue-100 rounded-2xl p-4 mb-6 flex items-start gap-3">
          <TrendingUp size={18} className="text-secky-blue-600 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-bold text-secky-blue-900">Mod\u00e8le 0 abonnement, commission seule</p>
            <p className="text-xs text-neutral-600 mt-1">Les plans ci-dessous d\u00e9finissent uniquement les commissions. Pas de frais mensuels, pas d'engagement.</p>
          </div>
        </div>

        {loading ? (
          <div className="bg-white rounded-2xl border border-neutral-100 p-12 text-center"><Loader2 size={28} className="animate-spin mx-auto text-secky-blue-600" /></div>
        ) : (
          <div className="space-y-3">
            {plans.map(p => (
              <div key={p.id} className="bg-white rounded-2xl border border-neutral-100 p-5">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-secky-blue-50 flex items-center justify-center text-secky-blue-600 shrink-0"><TrendingUp size={18} /></div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <h3 className="text-base font-extrabold text-secky-blue-900">{p.name}</h3>
                        <code className="text-[10px] text-neutral-400 font-mono">{p.code}</code>
                        {p.active ? <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-status-success">Actif</span> : <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-500">D\u00e9sactiv\u00e9</span>}
                      </div>
                      <p className="text-xs text-neutral-500">{p.description}</p>
                    </div>
                  </div>
                  <button onClick={() => openEdit(p)} className="h-9 px-3 bg-neutral-100 text-neutral-700 text-xs font-bold rounded-lg hover:bg-neutral-200 inline-flex items-center gap-1.5 shrink-0">
                    <Edit3 size={12} /> Modifier
                  </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <div className="bg-secky-blue-50 rounded-lg p-3">
                    <p className="text-[9px] font-bold text-neutral-400 uppercase">Commission</p>
                    <p className="text-lg font-extrabold text-secky-blue-600 font-mono mt-1">{p.commissionPct}%</p>
                  </div>
                  <div className="bg-neutral-50 rounded-lg p-3">
                    <p className="text-[9px] font-bold text-neutral-400 uppercase">Frais fixe</p>
                    <p className="text-sm font-extrabold text-secky-blue-900 font-mono mt-1">{fmt(p.fixedFee)} XOF</p>
                  </div>
                  <div className="bg-neutral-50 rounded-lg p-3">
                    <p className="text-[9px] font-bold text-neutral-400 uppercase">Abonnement</p>
                    <p className="text-sm font-extrabold text-status-success font-mono mt-1">{p.monthlyFee === 0 ? "0 FCFA" : fmt(p.monthlyFee) + " XOF"}</p>
                  </div>
                  <div className="bg-neutral-50 rounded-lg p-3">
                    <p className="text-[9px] font-bold text-neutral-400 uppercase">Volume</p>
                    <p className="text-[11px] font-mono text-secky-blue-900 mt-1">{fmt(p.minVolume)} - {p.maxVolume === -1 ? "illimit\u00e9" : fmt(p.maxVolume)}</p>
                  </div>
                </div>

                {p.features.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-neutral-100">
                    <div className="flex flex-wrap gap-1.5">
                      {p.features.map((f, i) => (
                        <span key={i} className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-neutral-100 text-neutral-600">{f}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {editing && (
        <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => !saving && setEditing(null)}>
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="p-5 border-b border-neutral-100 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-extrabold text-secky-blue-900">{editing.name}</h3>
                <code className="text-[10px] text-neutral-400 font-mono">{editing.code}</code>
              </div>
              <button onClick={() => setEditing(null)} disabled={saving} className="w-9 h-9 rounded-lg hover:bg-neutral-100 flex items-center justify-center text-neutral-400"><X size={18} /></button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Description</label>
                <input type="text" value={desc} onChange={e => setDesc(e.target.value)} className="w-full h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 font-medium text-secky-blue-900" />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Commission %</label>
                  <input type="number" step="0.1" min="0" max="10" value={pct} onChange={e => setPct(Number(e.target.value))} className="w-full h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-mono font-bold text-secky-blue-900" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Frais fixe</label>
                  <input type="number" min="0" value={fixed} onChange={e => setFixed(Number(e.target.value))} className="w-full h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-mono font-bold text-secky-blue-900" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Abonnement</label>
                  <input type="number" min="0" value={monthly} onChange={e => setMonthly(Number(e.target.value))} className="w-full h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-mono font-bold text-secky-blue-900" />
                </div>
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={active} onChange={e => setActive(e.target.checked)} className="w-4 h-4 rounded border-neutral-300 text-secky-blue-600" />
                <span className="text-sm font-bold text-secky-blue-900">Plan actif</span>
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
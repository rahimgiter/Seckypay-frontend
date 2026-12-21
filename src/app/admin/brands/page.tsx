"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, Palette, Edit3, X, Save, Plus, Globe } from "lucide-react";

type Brand = {
  id: string; name: string; primaryColor: string; secondaryColor: string;
  logoUrl?: string; domain?: string; emailFooter: string;
  active: boolean; createdAt: string;
};

export default function AdminBrandsPage() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Brand | null>(null);
  const [showNew, setShowNew] = useState(false);
  const [name, setName] = useState("");
  const [primaryColor, setPrimaryColor] = useState("#0049F5");
  const [secondaryColor, setSecondaryColor] = useState("#00C2FD");
  const [domain, setDomain] = useState("");
  const [emailFooter, setEmailFooter] = useState("");
  const [saving, setSaving] = useState(false);
  const [creating, setCreating] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/brands");
      const j = await res.json();
      setBrands(j.data || []);
    } finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  function openEdit(b: Brand) {
    setEditing(b);
    setName(b.name);
    setPrimaryColor(b.primaryColor);
    setSecondaryColor(b.secondaryColor);
    setDomain(b.domain || "");
    setEmailFooter(b.emailFooter);
  }

  async function saveEdit() {
    if (!editing) return;
    setSaving(true);
    try {
      await fetch("/api/admin/brands/" + editing.id, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, primaryColor, secondaryColor, domain: domain || undefined, emailFooter }),
      });
      setEditing(null);
      await load();
    } finally { setSaving(false); }
  }

  async function createBrand() {
    if (!name.trim()) return;
    setCreating(true);
    try {
      await fetch("/api/admin/brands", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, primaryColor, secondaryColor, domain: domain || undefined, emailFooter }),
      });
      setShowNew(false);
      setName(""); setPrimaryColor("#0049F5"); setSecondaryColor("#00C2FD"); setDomain(""); setEmailFooter("");
      await load();
    } finally { setCreating(false); }
  }

  function openNew() {
    setShowNew(true);
    setName(""); setPrimaryColor("#0049F5"); setSecondaryColor("#00C2FD"); setDomain(""); setEmailFooter("");
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <header className="mb-6">
          <Link href="/admin" className="inline-flex items-center gap-2 text-sm font-bold text-secky-blue-600 hover:underline mb-3">
            <ArrowLeft size={16} /> Retour admin
          </Link>
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-secky-blue-900 tracking-tight">Brands multi-tenants</h1>
              <p className="text-sm text-neutral-500 font-medium mt-1">Charte graphique par marque</p>
            </div>
            <button onClick={openNew} className="inline-flex items-center gap-2 h-10 px-4 bg-secky-blue-600 text-white font-bold text-sm rounded-xl hover:bg-secky-blue-800 shadow-md shadow-secky-blue-600/20">
              <Plus size={16} /> Nouvelle marque
            </button>
          </div>
        </header>

        {loading ? (
          <div className="bg-white rounded-2xl border border-neutral-100 p-12 text-center"><Loader2 size={28} className="animate-spin mx-auto text-secky-blue-600" /></div>
        ) : (
          <div className="grid md:grid-cols-2 gap-3">
            {brands.map(b => (
              <div key={b.id} className="bg-white rounded-2xl border border-neutral-100 p-5">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold" style={{ backgroundImage: "linear-gradient(135deg, " + b.primaryColor + " 0%, " + b.secondaryColor + " 100%)" }}>
                      {b.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold text-secky-blue-900">{b.name}</h3>
                      {b.domain && <p className="text-[11px] text-neutral-500 font-mono flex items-center gap-1 mt-0.5"><Globe size={10} /> {b.domain}</p>}
                    </div>
                  </div>
                  <button onClick={() => openEdit(b)} className="h-9 px-3 bg-neutral-100 text-neutral-700 text-xs font-bold rounded-lg hover:bg-neutral-200 inline-flex items-center gap-1.5 shrink-0">
                    <Edit3 size={12} /> Modifier
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div className="rounded-lg p-2 text-center" style={{ backgroundColor: b.primaryColor }}>
                    <p className="text-[9px] font-bold text-white/80 uppercase">Primaire</p>
                    <p className="text-[10px] font-mono text-white font-bold mt-0.5">{b.primaryColor}</p>
                  </div>
                  <div className="rounded-lg p-2 text-center" style={{ backgroundColor: b.secondaryColor }}>
                    <p className="text-[9px] font-bold text-secky-blue-900/80 uppercase">Secondaire</p>
                    <p className="text-[10px] font-mono text-secky-blue-900 font-bold mt-0.5">{b.secondaryColor}</p>
                  </div>
                </div>

                <p className="text-[11px] text-neutral-500 italic">{b.emailFooter}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {(editing || showNew) && (
        <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => { if (!saving && !creating) { setEditing(null); setShowNew(false); } }}>
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="p-5 border-b border-neutral-100 flex items-start justify-between gap-3">
              <h3 className="text-lg font-extrabold text-secky-blue-900">{editing ? "Modifier la marque" : "Nouvelle marque"}</h3>
              <button onClick={() => { setEditing(null); setShowNew(false); }} disabled={saving || creating} className="w-9 h-9 rounded-lg hover:bg-neutral-100 flex items-center justify-center text-neutral-400"><X size={18} /></button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Nom</label>
                <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Ex: KofiPay" className="w-full h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 font-medium text-secky-blue-900" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Couleur primaire</label>
                  <div className="flex gap-2">
                    <input type="color" value={primaryColor} onChange={e => setPrimaryColor(e.target.value)} className="w-12 h-11 rounded-xl border border-neutral-200 cursor-pointer" />
                    <input type="text" value={primaryColor} onChange={e => setPrimaryColor(e.target.value)} className="flex-1 h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-mono text-secky-blue-900" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Couleur secondaire</label>
                  <div className="flex gap-2">
                    <input type="color" value={secondaryColor} onChange={e => setSecondaryColor(e.target.value)} className="w-12 h-11 rounded-xl border border-neutral-200 cursor-pointer" />
                    <input type="text" value={secondaryColor} onChange={e => setSecondaryColor(e.target.value)} className="flex-1 h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-mono text-secky-blue-900" />
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Domaine (optionnel)</label>
                <input type="text" value={domain} onChange={e => setDomain(e.target.value)} placeholder="kofipay.bf" className="w-full h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-mono focus:outline-none focus:border-secky-blue-600 text-secky-blue-900" />
              </div>
              <div>
                <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Footer email</label>
                <input type="text" value={emailFooter} onChange={e => setEmailFooter(e.target.value)} placeholder="KofiPay - Une solution SeckyPay" className="w-full h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 font-medium text-secky-blue-900" />
              </div>
            </div>
            <div className="p-5 border-t border-neutral-100 flex gap-2">
              <button onClick={() => { setEditing(null); setShowNew(false); }} disabled={saving || creating} className="flex-1 h-11 rounded-xl border border-neutral-200 font-bold text-sm text-neutral-600 hover:bg-neutral-50 disabled:opacity-50">Annuler</button>
              <button onClick={editing ? saveEdit : createBrand} disabled={saving || creating || !name.trim()} className="flex-1 h-11 rounded-xl bg-secky-blue-600 text-white font-bold text-sm hover:bg-secky-blue-800 disabled:opacity-50 flex items-center justify-center gap-2">
                {(saving || creating) ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                {editing ? "Enregistrer" : "Cr\u00e9er"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
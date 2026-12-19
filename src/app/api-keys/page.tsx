"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Key, Plus, Eye, EyeOff, Copy, Check, RefreshCw, Trash2, Loader2, AlertTriangle, Shield, Clock } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import BottomNav from "@/components/BottomNav";

type Env = "sandbox" | "live";
type KeyItem = {
  id: string;
  env: Env;
  name: string;
  publicKey: string;
  secretMasked: string;
  secretKey?: string;
  createdAt: string;
  lastUsedAt: string | null;
};

export default function ApiKeysPage() {
  const [env, setEnv] = useState<Env>("sandbox");
  const [keys, setKeys] = useState<KeyItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [reveal, setReveal] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState<string>("");
  const [showNew, setShowNew] = useState(false);
  const [newName, setNewName] = useState("");
  const [creating, setCreating] = useState(false);
  const [revokeId, setRevokeId] = useState<string | null>(null);
  const [revoking, setRevoking] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/keys");
      const j = await res.json();
      setKeys(j.data || []);
    } finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  const filtered = keys.filter(k => k.env === env);

  async function handleCreate() {
    setCreating(true);
    try {
      const res = await fetch("/api/keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ env, name: newName })
      });
      const j = await res.json();
      if (res.ok && j.data) {
        // Auto-reveal le secret
        setReveal(prev => ({ ...prev, [j.data.id]: j.data.secretKey }));
        setNewName("");
        setShowNew(false);
        await load();
      }
    } finally { setCreating(false); }
  }

  async function handleRegenerate(id: string) {
    const res = await fetch("/api/keys/" + id + "/regenerate", { method: "POST" });
    const j = await res.json();
    if (res.ok && j.data) {
      setReveal(prev => ({ ...prev, [id]: j.data.secretKey }));
    }
  }

  async function handleRevoke(id: string) {
    setRevoking(true);
    try {
      await fetch("/api/keys/" + id, { method: "DELETE" });
      setRevokeId(null);
      await load();
    } finally { setRevoking(false); }
  }

  function copy(text: string, tag: string) {
    navigator.clipboard.writeText(text);
    setCopied(tag);
    setTimeout(() => setCopied(""), 1500);
  }

  const envBg = env === "sandbox" ? "bg-secky-blue-50 text-secky-blue-600" : "bg-amber-50 text-amber-700";

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      <Sidebar />
      <main className="flex-1 md:ml-64 pb-32 md:pb-8">
        <header className="pt-8 pb-4 px-5 md:px-8 flex items-center gap-4">
          <Link href="/dashboard" className="w-10 h-10 flex items-center justify-center bg-white border border-neutral-200 text-secky-blue-900 rounded-full md:hidden">
            <ArrowLeft size={20} />
          </Link>
          <div className="flex-1">
            <h1 className="text-2xl font-extrabold text-secky-blue-900 tracking-tight">API Keys</h1>
            <p className="text-sm text-neutral-500 font-medium mt-1">G&eacute;rez vos cl&eacute;s Sandbox et Production</p>
          </div>
          <button onClick={() => setShowNew(true)} className="hidden md:flex items-center gap-2 h-11 px-5 bg-secky-blue-600 text-white font-bold text-sm rounded-xl hover:bg-secky-blue-800 transition-colors shadow-lg shadow-secky-blue-600/20">
            <Plus size={16} /> Nouvelle cl&eacute;
          </button>
        </header>

        <div className="px-5 md:px-8 mt-4 max-w-4xl mx-auto space-y-6">
          <div className="bg-white rounded-2xl border border-secky-blue-100 p-4 flex items-start gap-3">
            <Shield size={18} className="text-secky-blue-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-bold text-secky-blue-900">Environnements strictement s&eacute;par&eacute;s</p>
              <p className="text-xs text-neutral-500 mt-1">Les cl&eacute;s Sandbox et Production ne partagent rien : donn&eacute;es, limites, webhooks et identifiants sont isol&eacute;s. Les cl&eacute;s sont chiffr&eacute;es au repos. Ne les partagez jamais dans votre code client.</p>
            </div>
          </div>

          <div className="inline-flex rounded-xl border border-secky-blue-100 bg-white p-1">
            <button onClick={() => setEnv("sandbox")} className={"rounded-lg px-4 py-2 text-xs font-bold transition-all " + (env === "sandbox" ? "bg-secky-blue-600 text-white shadow" : "text-neutral-500 hover:text-secky-blue-900")}>
              Sandbox
            </button>
            <button onClick={() => setEnv("live")} className={"rounded-lg px-4 py-2 text-xs font-bold transition-all " + (env === "live" ? "bg-amber-500 text-white shadow" : "text-neutral-500 hover:text-secky-blue-900")}>
              Production
            </button>
          </div>

          {loading ? (
            <div className="bg-white rounded-2xl border border-neutral-100 p-12 text-center">
              <Loader2 size={28} className="animate-spin mx-auto text-secky-blue-600" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="bg-white rounded-2xl border border-neutral-100 p-12 text-center">
              <div className="w-16 h-16 bg-secky-blue-50 rounded-2xl flex items-center justify-center text-secky-blue-600 mx-auto mb-4">
                <Key size={32} />
              </div>
              <h2 className="text-lg font-extrabold text-secky-blue-900 mb-2">Aucune cl&eacute; {env === "sandbox" ? "Sandbox" : "Production"}</h2>
              <p className="text-sm text-neutral-500 mb-6 max-w-md mx-auto">Cr&eacute;ez votre premi&egrave;re cl&eacute; pour commencer &agrave; int&eacute;grer l&apos;API SeckyPay.</p>
              <button onClick={() => setShowNew(true)} className="inline-flex items-center gap-2 h-11 px-5 bg-secky-blue-600 text-white font-bold text-sm rounded-xl hover:bg-secky-blue-800">
                <Plus size={16} /> Cr&eacute;er une cl&eacute;
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map(k => {
                const isRevealed = !!reveal[k.id];
                const secretToShow = isRevealed ? reveal[k.id] : k.secretMasked;
                return (
                  <div key={k.id} className="bg-white rounded-2xl border border-neutral-100 overflow-hidden">
                    <div className="p-5 border-b border-neutral-100 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={"w-10 h-10 rounded-xl flex items-center justify-center shrink-0 " + envBg}>
                          <Key size={18} />
                        </div>
                        <div className="min-w-0">
                          <p className="font-bold text-secky-blue-900 truncate">{k.name}</p>
                          <p className="text-[11px] text-neutral-400 font-medium">
                            Cr&eacute;&eacute;e le {new Date(k.createdAt).toLocaleDateString("fr-FR")}
                            {k.lastUsedAt && " · Derni&egrave;re utilisation il y a " + Math.round((Date.now() - new Date(k.lastUsedAt).getTime()) / 3600000) + "h"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button onClick={() => handleRegenerate(k.id)} title="R&eacute;g&eacute;n&eacute;rer le secret" className="w-9 h-9 rounded-lg hover:bg-neutral-100 text-neutral-500 hover:text-secky-blue-600 flex items-center justify-center transition-colors">
                          <RefreshCw size={15} />
                        </button>
                        <button onClick={() => setRevokeId(k.id)} title="R&eacute;voquer" className="w-9 h-9 rounded-lg hover:bg-red-50 text-neutral-500 hover:text-status-error flex items-center justify-center transition-colors">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>

                    <div className="p-5 space-y-4">
                      <div>
                        <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Cl&eacute; publique</label>
                        <div className="flex items-center gap-2 bg-neutral-50 rounded-xl px-3 py-2.5">
                          <code className="flex-1 text-xs md:text-sm font-mono text-secky-blue-900 truncate">{k.publicKey}</code>
                          <button onClick={() => copy(k.publicKey, "pk_" + k.id)} className="p-1.5 rounded-md hover:bg-white text-neutral-400 hover:text-secky-blue-600 transition-colors shrink-0">
                            {copied === "pk_" + k.id ? <Check size={14} className="text-status-success" /> : <Copy size={14} />}
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Cl&eacute; secr&egrave;te</label>
                        <div className="flex items-center gap-2 bg-neutral-50 rounded-xl px-3 py-2.5">
                          <code className="flex-1 text-xs md:text-sm font-mono text-secky-blue-900 truncate">{secretToShow}</code>
                          <button onClick={() => { if (isRevealed) { setReveal(prev => { const n = {...prev}; delete n[k.id]; return n; }); } else { handleRegenerate(k.id); } }} className="p-1.5 rounded-md hover:bg-white text-neutral-400 hover:text-secky-blue-600 transition-colors shrink-0" title={isRevealed ? "Masquer" : "R&eacute;v&eacute;ler"}>
                            {isRevealed ? <EyeOff size={14} /> : <Eye size={14} />}
                          </button>
                          {isRevealed && (
                            <button onClick={() => copy(reveal[k.id], "sk_" + k.id)} className="p-1.5 rounded-md hover:bg-white text-neutral-400 hover:text-secky-blue-600 transition-colors shrink-0">
                              {copied === "sk_" + k.id ? <Check size={14} className="text-status-success" /> : <Copy size={14} />}
                            </button>
                          )}
                        </div>
                        {isRevealed && (
                          <p className="mt-1.5 text-[11px] text-amber-600 font-medium flex items-center gap-1">
                            <AlertTriangle size={11} /> Copiez cette cl&eacute; maintenant. Elle sera masqu&eacute;e au prochain rechargement.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* Modal Nouvelle clé */}
      {showNew && (
        <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => !creating && setShowNew(false)}>
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
            <h3 className="text-xl font-extrabold text-secky-blue-900 mb-1">Nouvelle cl&eacute; API</h3>
            <p className="text-sm text-neutral-500 mb-5">Environnement : <strong className={env === "sandbox" ? "text-secky-blue-600" : "text-amber-600"}>{env === "sandbox" ? "Sandbox" : "Production"}</strong></p>
            <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-2">Nom de la cl&eacute;</label>
            <input
              type="text"
              value={newName}
              onChange={e => setNewName(e.target.value)}
              placeholder={env === "sandbox" ? "Ex: Dev local" : "Ex: App production"}
              autoFocus
              className="w-full h-12 px-4 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 font-medium text-secky-blue-900 mb-5"
            />
            <div className="flex gap-2">
              <button onClick={() => setShowNew(false)} disabled={creating} className="flex-1 h-11 rounded-xl border border-neutral-200 font-bold text-sm text-neutral-600 hover:bg-neutral-50 disabled:opacity-50">
                Annuler
              </button>
              <button onClick={handleCreate} disabled={creating} className="flex-1 h-11 rounded-xl bg-secky-blue-600 text-white font-bold text-sm hover:bg-secky-blue-800 disabled:opacity-50 flex items-center justify-center gap-2">
                {creating ? <Loader2 size={14} className="animate-spin" /> : <Plus size={14} />}
                Cr&eacute;er
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Révocation */}
      {revokeId && (
        <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => !revoking && setRevokeId(null)}>
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center text-status-error mb-4">
              <AlertTriangle size={24} />
            </div>
            <h3 className="text-xl font-extrabold text-secky-blue-900 mb-1">R&eacute;voquer cette cl&eacute; ?</h3>
            <p className="text-sm text-neutral-500 mb-5">Cette action est irr&eacute;versible. Toute requ&ecirc;te utilisant cette cl&eacute; sera rejet&eacute;e imm&eacute;diatement.</p>
            <div className="flex gap-2">
              <button onClick={() => setRevokeId(null)} disabled={revoking} className="flex-1 h-11 rounded-xl border border-neutral-200 font-bold text-sm text-neutral-600 hover:bg-neutral-50 disabled:opacity-50">
                Annuler
              </button>
              <button onClick={() => handleRevoke(revokeId)} disabled={revoking} className="flex-1 h-11 rounded-xl bg-status-error text-white font-bold text-sm hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2">
                {revoking ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
                R&eacute;voquer
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, Bell, Edit3, X, Save, CheckCircle2, Clock, Mail, Send } from "lucide-react";

type Template = {
  id: string; code: string; name: string;
  subject: string; body: string;
  category: "auth" | "transaction" | "kyc" | "admin" | "marketing";
  variables: string[]; active: boolean; updatedAt: string;
};

const CATEGORY_LABEL: Record<string, string> = {
  auth: "Auth", transaction: "Transaction", kyc: "KYC", admin: "Admin", marketing: "Marketing",
};
const CATEGORY_STYLE: Record<string, string> = {
  auth: "bg-blue-50 text-blue-700",
  transaction: "bg-emerald-50 text-status-success",
  kyc: "bg-amber-50 text-amber-700",
  admin: "bg-purple-50 text-purple-700",
  marketing: "bg-pink-50 text-pink-700",
};

export default function AdminNotificationsPage() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Template | null>(null);
  const [editSubject, setEditSubject] = useState("");
  const [editBody, setEditBody] = useState("");
  const [editActive, setEditActive] = useState(true);
  const [saving, setSaving] = useState(false);
  const [catFilter, setCatFilter] = useState("all");

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/notifications-templates");
      const j = await res.json();
      setTemplates(j.data || []);
    } finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  function openEdit(t: Template) {
    setEditing(t);
    setEditSubject(t.subject);
    setEditBody(t.body);
    setEditActive(t.active);
  }

  async function save() {
    if (!editing) return;
    setSaving(true);
    try {
      await fetch("/api/admin/notifications-templates/" + editing.id, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject: editSubject, body: editBody, active: editActive }),
      });
      setEditing(null);
      await load();
    } finally { setSaving(false); }
  }

  const filtered = catFilter === "all" ? templates : templates.filter(t => t.category === catFilter);

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <header className="mb-6">
          <Link href="/admin" className="inline-flex items-center gap-2 text-sm font-bold text-secky-blue-600 hover:underline mb-3">
            <ArrowLeft size={16} /> Retour admin
          </Link>
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-secky-blue-900 tracking-tight">Templates notifications</h1>
            <p className="text-sm text-neutral-500 font-medium mt-1">Emails syst\u00e8me envoy\u00e9s aux marchands et admin</p>
          </div>
        </header>

        <div className="bg-white rounded-2xl border border-neutral-100 p-3 mb-4 flex gap-1 overflow-x-auto">
          {["all", "auth", "transaction", "kyc", "admin", "marketing"].map(cat => (
            <button key={cat} onClick={() => setCatFilter(cat)} className={"h-9 px-4 rounded-lg text-xs font-bold transition-colors whitespace-nowrap " + (catFilter === cat ? "bg-secky-blue-600 text-white" : "text-neutral-500 hover:text-secky-blue-900")}>
              {cat === "all" ? "Tout" : CATEGORY_LABEL[cat]}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="bg-white rounded-2xl border border-neutral-100 p-12 text-center"><Loader2 size={28} className="animate-spin mx-auto text-secky-blue-600" /></div>
        ) : (
          <div className="space-y-3">
            {filtered.map(t => (
              <div key={t.id} className="bg-white rounded-2xl border border-neutral-100 p-4 flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0 flex-1">
                  <div className="w-10 h-10 rounded-xl bg-secky-blue-50 flex items-center justify-center text-secky-blue-600 shrink-0"><Mail size={18} /></div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <p className="text-sm font-bold text-secky-blue-900">{t.name}</p>
                      <span className={"text-[10px] font-bold px-2 py-0.5 rounded-full " + CATEGORY_STYLE[t.category]}>{CATEGORY_LABEL[t.category]}</span>
                      {!t.active && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-500">D\u00e9sactiv\u00e9</span>}
                    </div>
                    <code className="text-[10px] text-neutral-400 font-mono">{t.code}</code>
                    <p className="text-xs text-neutral-600 mt-1 truncate">{t.subject}</p>
                    {t.variables.length > 0 && (
                      <p className="text-[10px] text-neutral-400 mt-1 font-mono">Variables : {t.variables.map(v => "{{" + v + "}}").join(" ")}</p>
                    )}
                  </div>
                </div>
                <button onClick={() => openEdit(t)} className="h-9 px-3 bg-neutral-100 text-neutral-700 text-xs font-bold rounded-lg hover:bg-neutral-200 inline-flex items-center gap-1.5 shrink-0">
                  <Edit3 size={12} /> Modifier
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {editing && (
        <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => !saving && setEditing(null)}>
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="p-5 border-b border-neutral-100 flex items-start justify-between gap-3 sticky top-0 bg-white">
              <div>
                <h3 className="text-lg font-extrabold text-secky-blue-900">{editing.name}</h3>
                <code className="text-[10px] text-neutral-400 font-mono">{editing.code}</code>
              </div>
              <button onClick={() => setEditing(null)} disabled={saving} className="w-9 h-9 rounded-lg hover:bg-neutral-100 flex items-center justify-center text-neutral-400"><X size={18} /></button>
            </div>

            <div className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Sujet</label>
                <input type="text" value={editSubject} onChange={e => setEditSubject(e.target.value)} className="w-full h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 font-medium text-secky-blue-900" />
              </div>
              <div>
                <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Corps (HTML ou texte)</label>
                <textarea value={editBody} onChange={e => setEditBody(e.target.value)} rows={12} spellCheck={false} className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl text-xs font-mono focus:outline-none focus:border-secky-blue-600 text-secky-blue-900" />
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={editActive} onChange={e => setEditActive(e.target.checked)} className="w-4 h-4 rounded border-neutral-300 text-secky-blue-600" />
                <span className="text-sm font-bold text-secky-blue-900">Template actif</span>
              </label>
            </div>

            <div className="p-5 border-t border-neutral-100 flex gap-2 sticky bottom-0 bg-white">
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
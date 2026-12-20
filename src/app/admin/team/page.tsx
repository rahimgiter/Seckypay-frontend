"use client";
import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, Plus, Users, Shield, X, CheckCircle2, AlertTriangle, Trash2, Edit3, Clock, Mail } from "lucide-react";

type AdminRole = "super_admin" | "compliance" | "financial" | "support";
type Admin = {
  id: string; email: string; name: string; role: AdminRole;
  status: "active" | "suspended";
  createdAt: string; lastLoginAt?: string;
};

const ROLES: Record<AdminRole, { label: string; desc: string; color: string }> = {
  super_admin: { label: "Super admin", desc: "Acces complet", color: "bg-purple-50 text-purple-700" },
  compliance:  { label: "Conformite",  desc: "Onboarding, marchands, KYC", color: "bg-blue-50 text-blue-700" },
  financial:   { label: "Finance",     desc: "Transactions, finances", color: "bg-emerald-50 text-status-success" },
  support:     { label: "Support",     desc: "Lecture seule", color: "bg-neutral-100 text-neutral-600" },
};

function timeAgo(s?: string) {
  if (!s) return "Jamais";
  const d = Date.now() - new Date(s).getTime();
  const m = Math.floor(d / 60000);
  if (m < 1) return "a l'instant";
  if (m < 60) return "il y a " + m + "min";
  const h = Math.floor(m / 60);
  if (h < 24) return "il y a " + h + "h";
  return "il y a " + Math.floor(h / 24) + "j";
}

export default function AdminTeamPage() {
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [newEmail, setNewEmail] = useState("");
  const [newName, setNewName] = useState("");
  const [newRole, setNewRole] = useState<AdminRole>("support");
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<Admin | null>(null);
  const [editRole, setEditRole] = useState<AdminRole>("support");
  const [editName, setEditName] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<Admin | null>(null);
  const [deletingInProgress, setDeletingInProgress] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/team");
      const j = await res.json();
      setAdmins(j.data || []);
    } finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  const stats = useMemo(() => ({
    total: admins.length,
    active: admins.filter(a => a.status === "active").length,
    byRole: admins.reduce((acc, a) => { acc[a.role] = (acc[a.role] || 0) + 1; return acc; }, {} as Record<string, number>),
  }), [admins]);

  async function handleAdd() {
    setError("");
    if (!newEmail.includes("@")) { setError("Email invalide"); return; }
    setCreating(true);
    try {
      const res = await fetch("/api/admin/team", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newEmail, name: newName, role: newRole }),
      });
      const j = await res.json();
      if (!res.ok) { setError(j.error || "Erreur"); return; }
      setShowAdd(false); setNewEmail(""); setNewName(""); setNewRole("support");
      await load();
    } finally { setCreating(false); }
  }

  async function handleEdit() {
    if (!editing) return;
    setSaving(true);
    try {
      await fetch("/api/admin/team/" + editing.id, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: editName, role: editRole }),
      });
      setEditing(null);
      await load();
    } finally { setSaving(false); }
  }

  async function handleToggleStatus(adm: Admin) {
    await fetch("/api/admin/team/" + adm.id, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: adm.status === "active" ? "suspended" : "active" }),
    });
    await load();
  }

  async function handleDelete() {
    if (!deleting) return;
    setDeletingInProgress(true);
    try {
      const res = await fetch("/api/admin/team/" + deleting.id, { method: "DELETE" });
      const j = await res.json();
      if (!res.ok) { setError(j.error || "Erreur"); return; }
      setDeleting(null);
      await load();
    } finally { setDeletingInProgress(false); }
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
              <h1 className="text-2xl md:text-3xl font-extrabold text-secky-blue-900 tracking-tight">Equipe admin</h1>
              <p className="text-sm text-neutral-500 font-medium mt-1">Admins internes SeckyPay &amp; permissions</p>
            </div>
            <button onClick={() => setShowAdd(true)} className="inline-flex items-center gap-2 h-10 px-4 bg-secky-blue-600 text-white font-bold text-sm rounded-xl hover:bg-secky-blue-800 shadow-md shadow-secky-blue-600/20">
              <Plus size={16} /> Nouvel admin
            </button>
          </div>
        </header>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-4">
          <div className="bg-white rounded-xl border border-neutral-100 p-4">
            <p className="text-[10px] font-bold text-neutral-400 uppercase">Total</p>
            <p className="text-2xl font-extrabold text-secky-blue-900 mt-1">{stats.total}</p>
          </div>
          <div className="bg-white rounded-xl border border-neutral-100 p-4">
            <p className="text-[10px] font-bold text-neutral-400 uppercase">Actifs</p>
            <p className="text-2xl font-extrabold text-status-success mt-1">{stats.active}</p>
          </div>
          <div className="bg-white rounded-xl border border-neutral-100 p-4">
            <p className="text-[10px] font-bold text-neutral-400 uppercase">Super admins</p>
            <p className="text-2xl font-extrabold text-purple-600 mt-1">{stats.byRole.super_admin || 0}</p>
          </div>
          <div className="bg-white rounded-xl border border-neutral-100 p-4">
            <p className="text-[10px] font-bold text-neutral-400 uppercase">Conformite</p>
            <p className="text-2xl font-extrabold text-blue-700 mt-1">{stats.byRole.compliance || 0}</p>
          </div>
          <div className="bg-white rounded-xl border border-neutral-100 p-4">
            <p className="text-[10px] font-bold text-neutral-400 uppercase">Finance</p>
            <p className="text-2xl font-extrabold text-status-success mt-1">{stats.byRole.financial || 0}</p>
          </div>
        </div>

        {loading ? (
          <div className="bg-white rounded-2xl border border-neutral-100 p-12 text-center">
            <Loader2 size={28} className="animate-spin mx-auto text-secky-blue-600" />
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-neutral-100 overflow-hidden">
            <div className="divide-y divide-neutral-100">
              {admins.map(adm => {
                const rm = ROLES[adm.role];
                const isMain = adm.email === "admin@seckypay.bf";
                return (
                  <div key={adm.id} className="p-4 flex flex-col md:flex-row md:items-center gap-3">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className={"w-10 h-10 rounded-xl flex items-center justify-center shrink-0 " + rm.color}>
                        <Users size={18} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-bold text-secky-blue-900 truncate">{adm.name}</p>
                          <span className={"inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold " + rm.color}>
                            {rm.label}
                          </span>
                          {adm.status === "suspended" && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-50 text-status-error">
                              <AlertTriangle size={10} /> Suspendu
                            </span>
                          )}
                          {isMain && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-secky-blue-50 text-secky-blue-700 border border-secky-blue-100">
                              <Shield size={10} /> Principal
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-x-4 gap-y-0.5 mt-1 text-[11px] text-neutral-500 font-mono">
                          <span className="flex items-center gap-1"><Mail size={11} /> {adm.email}</span>
                          <span className="flex items-center gap-1"><Clock size={11} /> Dernier login: {timeAgo(adm.lastLoginAt)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-1.5 shrink-0">
                      <button onClick={() => { setEditing(adm); setEditName(adm.name); setEditRole(adm.role); }} className="h-9 px-3 bg-neutral-100 text-neutral-700 text-xs font-bold rounded-lg hover:bg-neutral-200 inline-flex items-center gap-1.5">
                        <Edit3 size={12} /> Modifier
                      </button>
                      {!isMain && (
                        <>
                          <button onClick={() => handleToggleStatus(adm)} className={"h-9 px-3 text-xs font-bold rounded-lg inline-flex items-center gap-1.5 " + (adm.status === "active" ? "bg-amber-50 text-amber-700 hover:bg-amber-100" : "bg-emerald-50 text-status-success hover:bg-emerald-100")}>
                            {adm.status === "active" ? <AlertTriangle size={12} /> : <CheckCircle2 size={12} />}
                            {adm.status === "active" ? "Suspendre" : "Reactiver"}
                          </button>
                          <button onClick={() => setDeleting(adm)} className="w-9 h-9 rounded-lg hover:bg-red-50 text-neutral-500 hover:text-status-error flex items-center justify-center transition-colors">
                            <Trash2 size={14} />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Add modal */}
      {showAdd && (
        <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => !creating && setShowAdd(false)}>
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
            <h3 className="text-xl font-extrabold text-secky-blue-900 mb-1">Nouvel admin</h3>
            <p className="text-sm text-neutral-500 mb-5">L&apos;admin recevra un email d&apos;invitation.</p>
            <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Email</label>
            <input type="email" value={newEmail} onChange={e => setNewEmail(e.target.value)} placeholder="nom@seckypay.bf" autoFocus className="w-full h-11 px-4 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 font-medium text-secky-blue-900 mb-4" />
            <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Nom</label>
            <input type="text" value={newName} onChange={e => setNewName(e.target.value)} placeholder="Nom complet" className="w-full h-11 px-4 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 font-medium text-secky-blue-900 mb-4" />
            <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Role</label>
            <div className="space-y-2 mb-4">
              {(Object.keys(ROLES) as AdminRole[]).map(r => (
                <button key={r} onClick={() => setNewRole(r)} className={"w-full text-left p-3 rounded-xl border-2 transition-all " + (newRole === r ? "border-secky-blue-600 bg-secky-blue-50" : "border-neutral-200 bg-white hover:border-neutral-300")}>
                  <p className="text-sm font-bold text-secky-blue-900">{ROLES[r].label}</p>
                  <p className="text-[11px] text-neutral-500 mt-0.5">{ROLES[r].desc}</p>
                </button>
              ))}
            </div>
            {error && <p className="text-xs text-status-error font-bold mb-3">{error}</p>}
            <div className="flex gap-2">
              <button onClick={() => setShowAdd(false)} disabled={creating} className="flex-1 h-11 rounded-xl border border-neutral-200 font-bold text-sm text-neutral-600 hover:bg-neutral-50 disabled:opacity-50">Annuler</button>
              <button onClick={handleAdd} disabled={creating} className="flex-1 h-11 rounded-xl bg-secky-blue-600 text-white font-bold text-sm hover:bg-secky-blue-800 disabled:opacity-50 flex items-center justify-center gap-2">
                {creating ? <Loader2 size={14} className="animate-spin" /> : <Plus size={14} />}
                Ajouter
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit modal */}
      {editing && (
        <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => !saving && setEditing(null)}>
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
            <h3 className="text-xl font-extrabold text-secky-blue-900 mb-1">Modifier</h3>
            <p className="text-xs text-neutral-500 font-mono mb-5">{editing.email}</p>
            <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Nom</label>
            <input type="text" value={editName} onChange={e => setEditName(e.target.value)} className="w-full h-11 px-4 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 font-medium text-secky-blue-900 mb-4" />
            <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Role</label>
            <div className="space-y-2 mb-4">
              {(Object.keys(ROLES) as AdminRole[]).map(r => (
                <button key={r} onClick={() => setEditRole(r)} className={"w-full text-left p-3 rounded-xl border-2 transition-all " + (editRole === r ? "border-secky-blue-600 bg-secky-blue-50" : "border-neutral-200 bg-white hover:border-neutral-300")}>
                  <p className="text-sm font-bold text-secky-blue-900">{ROLES[r].label}</p>
                  <p className="text-[11px] text-neutral-500 mt-0.5">{ROLES[r].desc}</p>
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button onClick={() => setEditing(null)} disabled={saving} className="flex-1 h-11 rounded-xl border border-neutral-200 font-bold text-sm text-neutral-600 hover:bg-neutral-50 disabled:opacity-50">Annuler</button>
              <button onClick={handleEdit} disabled={saving} className="flex-1 h-11 rounded-xl bg-secky-blue-600 text-white font-bold text-sm hover:bg-secky-blue-800 disabled:opacity-50 flex items-center justify-center gap-2">
                {saving ? <Loader2 size={14} className="animate-spin" /> : <CheckCircle2 size={14} />}
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete modal */}
      {deleting && (
        <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => !deletingInProgress && setDeleting(null)}>
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center text-status-error mb-4">
              <Trash2 size={24} />
            </div>
            <h3 className="text-xl font-extrabold text-secky-blue-900 mb-1">Supprimer cet admin ?</h3>
            <p className="text-sm text-neutral-500 mb-1">{deleting.name}</p>
            <p className="text-xs text-neutral-400 font-mono mb-5">{deleting.email}</p>
            {error && <p className="text-xs text-status-error font-bold mb-3">{error}</p>}
            <div className="flex gap-2">
              <button onClick={() => setDeleting(null)} disabled={deletingInProgress} className="flex-1 h-11 rounded-xl border border-neutral-200 font-bold text-sm text-neutral-600 hover:bg-neutral-50 disabled:opacity-50">Annuler</button>
              <button onClick={handleDelete} disabled={deletingInProgress} className="flex-1 h-11 rounded-xl bg-status-error text-white font-bold text-sm hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2">
                {deletingInProgress ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
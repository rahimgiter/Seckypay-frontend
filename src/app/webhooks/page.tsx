"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Webhook, Plus, Trash2, Loader2, AlertTriangle, Send, Clock, CheckCircle2, XCircle, Eye, EyeOff, Copy, Check, RefreshCw } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import BottomNav from "@/components/BottomNav";

type WhEvent = "collect.confirmed"|"collect.failed"|"payout.confirmed"|"payout.failed"|"withdraw.confirmed"|"withdraw.failed"|"refund.created"|"settlement.completed";
type Hook = {
  id: string; url: string; secretMasked: string;
  events: WhEvent[]; active: boolean;
  createdAt: string; lastDeliveryAt: string | null; lastDeliveryStatus: number | null;
};
type Delivery = {
  id: string; webhookId: string; event: string; url: string;
  status: number; latencyMs: number; attempt: number;
  createdAt: string; error?: string;
};

const ALL_EVENTS: { id: WhEvent; label: string; group: string }[] = [
  { id: "collect.confirmed", label: "collect.confirmed", group: "Collect" },
  { id: "collect.failed", label: "collect.failed", group: "Collect" },
  { id: "payout.confirmed", label: "payout.confirmed", group: "Payout" },
  { id: "payout.failed", label: "payout.failed", group: "Payout" },
  { id: "withdraw.confirmed", label: "withdraw.confirmed", group: "Withdrawal" },
  { id: "withdraw.failed", label: "withdraw.failed", group: "Withdrawal" },
  { id: "refund.created", label: "refund.created", group: "Refund" },
  { id: "settlement.completed", label: "settlement.completed", group: "Settlement" },
];

export default function WebhooksPage() {
  const [hooks, setHooks] = useState<Hook[]>([]);
  const [loading, setLoading] = useState(true);
  const [showNew, setShowNew] = useState(false);
  const [newUrl, setNewUrl] = useState("");
  const [newEvents, setNewEvents] = useState<WhEvent[]>(["collect.confirmed"]);
  const [creating, setCreating] = useState(false);
  const [createdSecret, setCreatedSecret] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [copiedId, setCopiedId] = useState("");
  const [testing, setTesting] = useState<string | null>(null);
  const [testResult, setTestResult] = useState<Record<string, { ok: boolean; status: number; latencyMs: number }>>({});
  const [deliveries, setDeliveries] = useState<Record<string, Delivery[]>>({});
  const [expandedId, setExpandedId] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/webhooks");
      const j = await res.json();
      setHooks(j.data || []);
    } finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  async function loadDeliveries(id: string) {
    const res = await fetch("/api/webhooks/" + id + "/deliveries");
    const j = await res.json();
    setDeliveries(prev => ({ ...prev, [id]: j.data || [] }));
  }

  function toggleExpanded(id: string) {
    if (expandedId === id) { setExpandedId(null); return; }
    setExpandedId(id);
    loadDeliveries(id);
  }

  function toggleNewEvent(ev: WhEvent) {
    setNewEvents(prev => prev.includes(ev) ? prev.filter(e => e !== ev) : [...prev, ev]);
  }

  async function handleCreate() {
    setCreating(true);
    try {
      const res = await fetch("/api/webhooks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: newUrl, events: newEvents }),
      });
      const j = await res.json();
      if (res.ok && j.data) {
        setCreatedSecret(j.data.secret);
        setNewUrl(""); setNewEvents(["collect.confirmed"]); setShowNew(false);
        await load();
      }
    } finally { setCreating(false); }
  }

  async function handleDelete(id: string) {
    setDeleting(true);
    try {
      await fetch("/api/webhooks/" + id, { method: "DELETE" });
      setDeleteId(null);
      await load();
    } finally { setDeleting(false); }
  }

  async function handleTest(id: string) {
    setTesting(id);
    try {
      const res = await fetch("/api/webhooks/" + id + "/test", { method: "POST" });
      const j = await res.json();
      setTestResult(prev => ({ ...prev, [id]: { ok: !!j.ok, status: j.status, latencyMs: j.latencyMs } }));
      if (expandedId === id) loadDeliveries(id);
      await load();
    } finally { setTesting(null); }
  }

  async function handleToggleActive(h: Hook) {
    await fetch("/api/webhooks/" + h.id, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ active: !h.active }),
    });
    await load();
  }

  function copy(text: string, tag: string) {
    navigator.clipboard.writeText(text);
    setCopiedId(tag);
    setTimeout(() => setCopiedId(""), 1500);
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      <Sidebar />
      <main className="flex-1 md:ml-64 pb-32 md:pb-8">
        <header className="pt-8 pb-4 px-5 md:px-8 flex items-center gap-4">
          <Link href="/dashboard" className="w-10 h-10 flex items-center justify-center bg-white border border-neutral-200 text-secky-blue-900 rounded-full md:hidden">
            <ArrowLeft size={20} />
          </Link>
          <div className="flex-1">
            <h1 className="text-2xl font-extrabold text-secky-blue-900 tracking-tight">Webhooks</h1>
            <p className="text-sm text-neutral-500 font-medium mt-1">Configurez vos webhooks sign&eacute;s</p>
          </div>
          <button onClick={() => setShowNew(true)} className="hidden md:flex items-center gap-2 h-11 px-5 bg-secky-blue-600 text-white font-bold text-sm rounded-xl hover:bg-secky-blue-800 transition-colors shadow-lg shadow-secky-blue-600/20">
            <Plus size={16} /> Nouveau webhook
          </button>
        </header>

        <div className="px-5 md:px-8 mt-4 max-w-4xl mx-auto space-y-6">
          <div className="bg-white rounded-2xl border border-secky-blue-100 p-4 flex items-start gap-3">
            <Webhook size={18} className="text-secky-blue-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-bold text-secky-blue-900">Webhooks sign&eacute;s &amp; rejouables</p>
              <p className="text-xs text-neutral-500 mt-1">Chaque &eacute;v&eacute;nement est sign&eacute; (header X-SeckyPay-Signature), journalis&eacute; et rejouable. Aucun secret expos&eacute; dans les logs. URL HTTPS obligatoire.</p>
            </div>
          </div>

          {createdSecret && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle size={18} className="text-amber-600 mt-0.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-amber-900">Secret du webhook &mdash; &agrave; copier maintenant</p>
                  <p className="text-xs text-amber-700 mt-1">Ce secret ne sera plus jamais affich&eacute; en clair.</p>
                  <div className="mt-3 flex items-center gap-2 bg-white rounded-xl px-3 py-2">
                    <code className="flex-1 text-xs font-mono text-secky-blue-900 truncate">{createdSecret}</code>
                    <button onClick={() => copy(createdSecret, "new_secret")} className="p-1.5 rounded-md hover:bg-neutral-100">
                      {copiedId === "new_secret" ? <Check size={14} className="text-status-success" /> : <Copy size={14} />}
                    </button>
                  </div>
                </div>
                <button onClick={() => setCreatedSecret(null)} className="text-amber-600 hover:text-amber-900 text-sm font-bold">OK</button>
              </div>
            </div>
          )}

          {loading ? (
            <div className="bg-white rounded-2xl border border-neutral-100 p-12 text-center">
              <Loader2 size={28} className="animate-spin mx-auto text-secky-blue-600" />
            </div>
          ) : hooks.length === 0 ? (
            <div className="bg-white rounded-2xl border border-neutral-100 p-12 text-center">
              <div className="w-16 h-16 bg-secky-blue-50 rounded-2xl flex items-center justify-center text-secky-blue-600 mx-auto mb-4">
                <Webhook size={32} />
              </div>
              <h2 className="text-lg font-extrabold text-secky-blue-900 mb-2">Aucun webhook configur&eacute;</h2>
              <p className="text-sm text-neutral-500 mb-6 max-w-md mx-auto">Cr&eacute;ez votre premier webhook pour recevoir les &eacute;v&eacute;nements paiement en temps r&eacute;el.</p>
              <button onClick={() => setShowNew(true)} className="inline-flex items-center gap-2 h-11 px-5 bg-secky-blue-600 text-white font-bold text-sm rounded-xl hover:bg-secky-blue-800">
                <Plus size={16} /> Cr&eacute;er un webhook
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {hooks.map(h => {
                const isExpanded = expandedId === h.id;
                const tr = testResult[h.id];
                return (
                  <div key={h.id} className="bg-white rounded-2xl border border-neutral-100 overflow-hidden">
                    <div className="p-5 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={"w-10 h-10 rounded-xl flex items-center justify-center shrink-0 " + (h.active ? "bg-emerald-50 text-status-success" : "bg-neutral-100 text-neutral-400")}>
                          <Webhook size={18} />
                        </div>
                        <div className="min-w-0">
                          <p className="font-bold text-secky-blue-900 truncate text-sm md:text-base">{h.url}</p>
                          <p className="text-[11px] text-neutral-500 font-medium mt-0.5">
                            {h.events.length} &eacute;v&eacute;nement{h.events.length > 1 ? "s" : ""} &middot; Cr&eacute;&eacute; le {new Date(h.createdAt).toLocaleDateString("fr-FR")}
                            {h.lastDeliveryAt && " &middot; Dernier: " + h.lastDeliveryStatus + " il y a " + Math.round((Date.now() - new Date(h.lastDeliveryAt).getTime()) / 60000) + "min"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button onClick={() => handleToggleActive(h)} className={"w-11 h-6 rounded-full relative transition-colors " + (h.active ? "bg-secky-blue-600" : "bg-neutral-300")} title="Activer/D&eacute;sactiver">
                          <div className={"absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform " + (h.active ? "translate-x-5" : "translate-x-0.5")}></div>
                        </button>
                        <button onClick={() => handleTest(h.id)} disabled={testing === h.id} className="w-9 h-9 rounded-lg hover:bg-secky-blue-50 text-neutral-500 hover:text-secky-blue-600 flex items-center justify-center transition-colors disabled:opacity-50" title="Envoyer un test">
                          {testing === h.id ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
                        </button>
                        <button onClick={() => toggleExpanded(h.id)} className="w-9 h-9 rounded-lg hover:bg-neutral-100 text-neutral-500 hover:text-secky-blue-600 flex items-center justify-center transition-colors" title="D&eacute;tails">
                          <Clock size={14} />
                        </button>
                        <button onClick={() => setDeleteId(h.id)} className="w-9 h-9 rounded-lg hover:bg-red-50 text-neutral-500 hover:text-status-error flex items-center justify-center transition-colors" title="Supprimer">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>

                    {tr && (
                      <div className={"px-5 pb-4 flex items-center gap-2 text-xs font-medium " + (tr.ok ? "text-status-success" : "text-status-error")}>
                        {tr.ok ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                        Test {tr.ok ? "r&eacute;ussi" : "&eacute;chou&eacute;"} &mdash; HTTP {tr.status} &middot; {tr.latencyMs}ms
                      </div>
                    )}

                    {isExpanded && (
                      <div className="border-t border-neutral-100 p-5 space-y-4 bg-neutral-50/40">
                        <div>
                          <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-2">&Eacute;v&eacute;nements souscrits</p>
                          <div className="flex flex-wrap gap-1.5">
                            {h.events.map(e => (
                              <span key={e} className="text-[11px] font-mono font-bold px-2 py-1 rounded-md bg-secky-blue-50 text-secky-blue-800 border border-secky-blue-100">{e}</span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-2">Secret de signature</p>
                          <div className="flex items-center gap-2 bg-white rounded-xl px-3 py-2 border border-neutral-200">
                            <code className="flex-1 text-xs font-mono text-secky-blue-900 truncate">{h.secretMasked}</code>
                          </div>
                          <p className="text-[10px] text-neutral-400 mt-1">Le secret complet n&apos;est visible qu&apos;&agrave; la cr&eacute;ation.</p>
                        </div>

                        <div>
                          <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-2">Derni&egrave;res tentatives</p>
                          {(deliveries[h.id] || []).length === 0 ? (
                            <p className="text-xs text-neutral-400 italic">Aucune tentative encore.</p>
                          ) : (
                            <div className="space-y-1.5">
                              {(deliveries[h.id] || []).slice(0, 10).map(d => (
                                <div key={d.id} className="flex items-center justify-between gap-2 bg-white rounded-lg px-3 py-2 border border-neutral-100">
                                  <div className="flex items-center gap-2 min-w-0">
                                    {d.status >= 200 && d.status < 300 ? <CheckCircle2 size={13} className="text-status-success shrink-0" /> : <XCircle size={13} className="text-status-error shrink-0" />}
                                    <code className="text-[11px] font-mono text-secky-blue-900 truncate">{d.event}</code>
                                  </div>
                                  <div className="flex items-center gap-2 shrink-0 text-[10px] font-mono">
                                    <span className={d.status >= 200 && d.status < 300 ? "text-status-success font-bold" : "text-status-error font-bold"}>{d.status || "ERR"}</span>
                                    <span className="text-neutral-400">{d.latencyMs}ms</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* Modal Nouveau webhook */}
      {showNew && (
        <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => !creating && setShowNew(false)}>
          <div className="bg-white rounded-2xl w-full max-w-lg p-6 shadow-2xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <h3 className="text-xl font-extrabold text-secky-blue-900 mb-1">Nouveau webhook</h3>
            <p className="text-sm text-neutral-500 mb-5">URL HTTPS obligatoire. Vous recevrez un POST sign&eacute; &agrave; chaque &eacute;v&eacute;nement.</p>

            <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-2">URL endpoint</label>
            <input
              type="url"
              value={newUrl}
              onChange={e => setNewUrl(e.target.value)}
              placeholder="https://votre-app.com/webhooks/seckypay"
              autoFocus
              className="w-full h-12 px-4 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 font-mono text-secky-blue-900 mb-5"
            />

            <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-2">&Eacute;v&eacute;nements ({newEvents.length} s&eacute;lectionn&eacute;{newEvents.length > 1 ? "s" : ""})</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-5">
              {ALL_EVENTS.map(ev => {
                const on = newEvents.includes(ev.id);
                return (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => toggleNewEvent(ev.id)}
                    className={"text-left px-3 py-2 rounded-lg border-2 text-xs font-mono font-bold transition-all " + (on ? "border-secky-blue-600 bg-secky-blue-50 text-secky-blue-900" : "border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300")}
                  >
                    {ev.label}
                  </button>
                );
              })}
            </div>

            <div className="flex gap-2">
              <button onClick={() => setShowNew(false)} disabled={creating} className="flex-1 h-11 rounded-xl border border-neutral-200 font-bold text-sm text-neutral-600 hover:bg-neutral-50 disabled:opacity-50">
                Annuler
              </button>
              <button onClick={handleCreate} disabled={creating || !newUrl || newEvents.length === 0} className="flex-1 h-11 rounded-xl bg-secky-blue-600 text-white font-bold text-sm hover:bg-secky-blue-800 disabled:opacity-50 flex items-center justify-center gap-2">
                {creating ? <Loader2 size={14} className="animate-spin" /> : <Plus size={14} />}
                Cr&eacute;er
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Suppression */}
      {deleteId && (
        <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => !deleting && setDeleteId(null)}>
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center text-status-error mb-4">
              <AlertTriangle size={24} />
            </div>
            <h3 className="text-xl font-extrabold text-secky-blue-900 mb-1">Supprimer ce webhook ?</h3>
            <p className="text-sm text-neutral-500 mb-5">Cette action est irr&eacute;versible. Vous ne recevrez plus les &eacute;v&eacute;nements sur cette URL.</p>
            <div className="flex gap-2">
              <button onClick={() => setDeleteId(null)} disabled={deleting} className="flex-1 h-11 rounded-xl border border-neutral-200 font-bold text-sm text-neutral-600 hover:bg-neutral-50 disabled:opacity-50">
                Annuler
              </button>
              <button onClick={() => handleDelete(deleteId)} disabled={deleting} className="flex-1 h-11 rounded-xl bg-status-error text-white font-bold text-sm hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2">
                {deleting ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
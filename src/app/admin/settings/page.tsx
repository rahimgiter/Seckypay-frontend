"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, Settings, Save, Mail, Globe, Shield, DollarSign, Power, Users } from "lucide-react";

type Settings = {
  supportEmail: string; noReplyEmail: string; alertEmail: string;
  defaultCurrency: string; defaultLocale: string;
  maintenanceMode: boolean; maintenanceMessage: string;
  signupOpen: boolean; requireKybForProduction: boolean;
  minWithdrawalAmount: number; maxWebhooksPerMerchant: number; rateLimitPerKey: number;
};

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/platform-settings");
      const j = await res.json();
      setSettings(j.data || null);
    } finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  function update<K extends keyof Settings>(key: K, value: Settings[K]) {
    if (!settings) return;
    setSettings({ ...settings, [key]: value });
  }

  async function save() {
    if (!settings) return;
    setSaving(true);
    try {
      await fetch("/api/admin/platform-settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } finally { setSaving(false); }
  }

  if (loading || !settings) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8 flex items-center justify-center">
        <Loader2 size={28} className="animate-spin text-secky-blue-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <header className="mb-6">
          <Link href="/admin" className="inline-flex items-center gap-2 text-sm font-bold text-secky-blue-600 hover:underline mb-3">
            <ArrowLeft size={16} /> Retour admin
          </Link>
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-secky-blue-900 tracking-tight">Param\u00e8tres plateforme</h1>
            <p className="text-sm text-neutral-500 font-medium mt-1">Configuration globale SeckyPay</p>
          </div>
        </header>

        <div className="space-y-4">
          {/* Emails */}
          <div className="bg-white rounded-2xl border border-neutral-100 p-5">
            <div className="flex items-center gap-2 mb-4">
              <Mail size={18} className="text-secky-blue-600" />
              <h3 className="text-sm font-extrabold text-secky-blue-900">Adresses emails</h3>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Email support</label>
                <input type="email" value={settings.supportEmail} onChange={e => update("supportEmail", e.target.value)} className="w-full h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-mono focus:outline-none focus:border-secky-blue-600 text-secky-blue-900" />
              </div>
              <div>
                <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Email no-reply</label>
                <input type="email" value={settings.noReplyEmail} onChange={e => update("noReplyEmail", e.target.value)} className="w-full h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-mono focus:outline-none focus:border-secky-blue-600 text-secky-blue-900" />
              </div>
              <div>
                <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Email alertes</label>
                <input type="email" value={settings.alertEmail} onChange={e => update("alertEmail", e.target.value)} className="w-full h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-mono focus:outline-none focus:border-secky-blue-600 text-secky-blue-900" />
              </div>
            </div>
          </div>

          {/* Localisation */}
          <div className="bg-white rounded-2xl border border-neutral-100 p-5">
            <div className="flex items-center gap-2 mb-4">
              <Globe size={18} className="text-secky-blue-600" />
              <h3 className="text-sm font-extrabold text-secky-blue-900">Localisation</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Devise par d\u00e9faut</label>
                <select value={settings.defaultCurrency} onChange={e => update("defaultCurrency", e.target.value)} className="w-full h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-medium text-secky-blue-900">
                  <option value="XOF">XOF</option>
                  <option value="EUR">EUR</option>
                  <option value="USD">USD</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Locale</label>
                <select value={settings.defaultLocale} onChange={e => update("defaultLocale", e.target.value)} className="w-full h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-medium text-secky-blue-900">
                  <option value="fr-FR">Fran\u00e7ais (FR)</option>
                  <option value="en-US">English (US)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Acc\u00e8s & mod\u00e8le */}
          <div className="bg-white rounded-2xl border border-neutral-100 p-5">
            <div className="flex items-center gap-2 mb-4">
              <Shield size={18} className="text-secky-blue-600" />
              <h3 className="text-sm font-extrabold text-secky-blue-900">Acc\u00e8s &amp; conformit\u00e9</h3>
            </div>
            <div className="space-y-3">
              <label className="flex items-center justify-between gap-3 cursor-pointer">
                <div>
                  <p className="text-sm font-bold text-secky-blue-900">Inscriptions ouvertes</p>
                  <p className="text-xs text-neutral-500">Autoriser les nouveaux signups</p>
                </div>
                <input type="checkbox" checked={settings.signupOpen} onChange={e => update("signupOpen", e.target.checked)} className="w-10 h-6 appearance-none bg-neutral-300 rounded-full relative cursor-pointer checked:bg-secky-blue-600 transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:w-5 after:h-5 after:bg-white after:rounded-full after:shadow after:transition-transform checked:after:translate-x-4" />
              </label>
              <label className="flex items-center justify-between gap-3 cursor-pointer">
                <div>
                  <p className="text-sm font-bold text-secky-blue-900">KYB requis pour production</p>
                  <p className="text-xs text-neutral-500">Bloquer la prod sans validation KYB</p>
                </div>
                <input type="checkbox" checked={settings.requireKybForProduction} onChange={e => update("requireKybForProduction", e.target.checked)} className="w-10 h-6 appearance-none bg-neutral-300 rounded-full relative cursor-pointer checked:bg-secky-blue-600 transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:w-5 after:h-5 after:bg-white after:rounded-full after:shadow after:transition-transform checked:after:translate-x-4" />
              </label>
            </div>
          </div>

          {/* Limites */}
          <div className="bg-white rounded-2xl border border-neutral-100 p-5">
            <div className="flex items-center gap-2 mb-4">
              <DollarSign size={18} className="text-secky-blue-600" />
              <h3 className="text-sm font-extrabold text-secky-blue-900">Limites &amp; quotas</h3>
            </div>
            <div className="grid md:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Retrait min (XOF)</label>
                <input type="number" value={settings.minWithdrawalAmount} onChange={e => update("minWithdrawalAmount", Number(e.target.value))} className="w-full h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-mono font-bold text-secky-blue-900" />
              </div>
              <div>
                <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Max webhooks / marchand</label>
                <input type="number" value={settings.maxWebhooksPerMerchant} onChange={e => update("maxWebhooksPerMerchant", Number(e.target.value))} className="w-full h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-mono font-bold text-secky-blue-900" />
              </div>
              <div>
                <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Rate limit / cl\u00e9 (req/s)</label>
                <input type="number" value={settings.rateLimitPerKey} onChange={e => update("rateLimitPerKey", Number(e.target.value))} className="w-full h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-mono font-bold text-secky-blue-900" />
              </div>
            </div>
          </div>

          {/* Maintenance */}
          <div className="bg-white rounded-2xl border border-neutral-100 p-5">
            <div className="flex items-center gap-2 mb-4">
              <Power size={18} className="text-status-error" />
              <h3 className="text-sm font-extrabold text-secky-blue-900">Mode maintenance</h3>
            </div>
            <label className="flex items-center justify-between gap-3 cursor-pointer mb-3">
              <div>
                <p className="text-sm font-bold text-secky-blue-900">Activer la maintenance</p>
                <p className="text-xs text-neutral-500">Bloquer temporairement l'acc\u00e8s public</p>
              </div>
              <input type="checkbox" checked={settings.maintenanceMode} onChange={e => update("maintenanceMode", e.target.checked)} className="w-10 h-6 appearance-none bg-neutral-300 rounded-full relative cursor-pointer checked:bg-status-error transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:w-5 after:h-5 after:bg-white after:rounded-full after:shadow after:transition-transform checked:after:translate-x-4" />
            </label>
            <textarea value={settings.maintenanceMessage} onChange={e => update("maintenanceMessage", e.target.value)} rows={2} className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 font-medium text-secky-blue-900 resize-none" />
          </div>

          <div className="flex items-center justify-between gap-3 sticky bottom-4">
            {saved && (
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-status-success">
                <Save size={14} /> Modifications enregistr\u00e9es
              </div>
            )}
            <button onClick={save} disabled={saving} className="ml-auto h-12 px-6 bg-secky-blue-600 text-white font-bold text-sm rounded-xl hover:bg-secky-blue-800 disabled:opacity-50 flex items-center gap-2 shadow-lg shadow-secky-blue-600/20">
              {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
              Enregistrer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
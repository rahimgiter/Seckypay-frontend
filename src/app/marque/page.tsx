"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft, Palette, Upload, X, Save, Loader2, CheckCircle2,
  Building2, Image as ImageIcon, Trash2,
} from "lucide-react";
import Sidebar from "@/components/Sidebar";
import BottomNav from "@/components/BottomNav";
import BrandAvatar from "@/components/BrandAvatar";
import { useBrand } from "@/contexts/BrandContext";

export default function MarquePage() {
  const { branding, setBrandingLocal, reload } = useBrand();
  const [brandName, setBrandName] = useState(branding.brandName);
  const [primary, setPrimary] = useState(branding.primaryColor);
  const [secondary, setSecondary] = useState(branding.secondaryColor);
  const [logoDataUrl, setLogoDataUrl] = useState<string | undefined>(branding.logoDataUrl);
  const [emailFooter, setEmailFooter] = useState(branding.emailFooter || "");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setBrandName(branding.brandName);
    setPrimary(branding.primaryColor);
    setSecondary(branding.secondaryColor);
    setLogoDataUrl(branding.logoDataUrl);
    setEmailFooter(branding.emailFooter || "");
  }, [branding.brandName, branding.primaryColor, branding.secondaryColor, branding.logoDataUrl, branding.emailFooter]);

  function onLogoPick(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!f.type.startsWith("image/")) { setError("Format image uniquement (PNG, JPG, SVG)."); return; }
    if (f.size > 500 * 1024) { setError("Fichier trop volumineux (max 500 Ko)."); return; }
    const reader = new FileReader();
    reader.onload = () => {
      setLogoDataUrl(reader.result as string);
      setError("");
    };
    reader.readAsDataURL(f);
  }

  function removeLogo() {
    setLogoDataUrl(undefined);
    if (fileRef.current) fileRef.current.value = "";
  }

  async function save() {
    setSaving(true); setError(""); setSaved(false);
    try {
      const res = await fetch("/api/merchant/branding", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brandName,
          primaryColor: primary,
          secondaryColor: secondary,
          logoDataUrl: logoDataUrl || "",
          emailFooter,
        }),
      });
      const j = await res.json();
      if (!res.ok) {
        setError(j.message || j.error || "Erreur lors de l'enregistrement.");
        return;
      }
      setBrandingLocal({
        brandName: j.branding.brandName,
        primaryColor: j.branding.primaryColor,
        secondaryColor: j.branding.secondaryColor,
        logoDataUrl: j.branding.logoDataUrl || undefined,
        emailFooter: j.branding.emailFooter,
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
      await reload();
    } catch {
      setError("Impossible de contacter le serveur.");
    } finally {
      setSaving(false);
    }
  }

  const hasChanges =
    brandName !== branding.brandName ||
    primary !== branding.primaryColor ||
    secondary !== branding.secondaryColor ||
    (logoDataUrl || undefined) !== (branding.logoDataUrl || undefined) ||
    emailFooter !== (branding.emailFooter || "");

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      <Sidebar />
      <main className="flex-1 md:ml-64 pb-32 md:pb-8">
        <header className="pt-8 pb-4 px-5 md:px-8 flex items-center gap-4">
          <Link href="/dashboard" className="w-10 h-10 flex items-center justify-center bg-white border border-neutral-200 text-secky-blue-900 rounded-full md:hidden">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-2xl font-extrabold text-secky-blue-900 tracking-tight">Ma Marque</h1>
            <p className="text-sm text-neutral-500 font-medium mt-1">Logo, nom et couleurs visibles sur vos pages et emails</p>
          </div>
        </header>

        <div className="px-5 md:px-8 mt-4 max-w-3xl mx-auto space-y-4">

          {/* Aperçu live */}
          <div className="bg-white rounded-2xl border border-neutral-100 p-6">
            <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-4">Aperçu</p>
            <div className="flex items-center gap-4">
              <BrandAvatar size="xl" rounded="xl" />
              <div className="min-w-0">
                <p className="text-xl font-extrabold text-secky-blue-900 truncate">{brandName || "Mon entreprise"}</p>
                <p className="text-xs text-neutral-500 font-medium mt-1">Marchand SeckyPay</p>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl p-3 text-center" style={{ backgroundColor: primary }}>
                <p className="text-[9px] font-bold text-white/80 uppercase">Primaire</p>
                <p className="text-xs font-mono text-white font-bold mt-0.5">{primary}</p>
              </div>
              <div className="rounded-xl p-3 text-center" style={{ backgroundColor: secondary }}>
                <p className="text-[9px] font-bold text-secky-blue-900/80 uppercase">Secondaire</p>
                <p className="text-xs font-mono text-secky-blue-900 font-bold mt-0.5">{secondary}</p>
              </div>
            </div>
          </div>

          {/* Formulaire */}
          <div className="bg-white rounded-2xl border border-neutral-100 p-6 space-y-5">
            {/* Nom */}
            <div>
              <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-2">Nom de la marque</label>
              <input
                type="text"
                value={brandName}
                onChange={e => setBrandName(e.target.value)}
                maxLength={80}
                placeholder="Ex: Ma Belle Entreprise SARL"
                className="w-full h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 font-medium text-secky-blue-900"
              />
              <p className="text-[11px] text-neutral-400 mt-1">Affiché en haut de la sidebar et dans le dashboard.</p>
            </div>

            {/* Couleurs */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-2">Couleur primaire</label>
                <div className="flex gap-2">
                  <input type="color" value={primary} onChange={e => setPrimary(e.target.value)} className="w-12 h-11 rounded-xl border border-neutral-200 cursor-pointer" />
                  <input type="text" value={primary} onChange={e => setPrimary(e.target.value)} className="flex-1 h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-mono text-secky-blue-900" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-2">Couleur secondaire</label>
                <div className="flex gap-2">
                  <input type="color" value={secondary} onChange={e => setSecondary(e.target.value)} className="w-12 h-11 rounded-xl border border-neutral-200 cursor-pointer" />
                  <input type="text" value={secondary} onChange={e => setSecondary(e.target.value)} className="flex-1 h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-mono text-secky-blue-900" />
                </div>
              </div>
            </div>

            {/* Logo */}
            <div>
              <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-2">Logo</label>
              {logoDataUrl ? (
                <div className="flex items-center gap-3 p-3 rounded-xl bg-neutral-50 border border-neutral-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={logoDataUrl} alt="logo" className="w-16 h-16 rounded-lg object-cover border border-neutral-200 bg-white" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-secky-blue-900">Logo chargé</p>
                    <p className="text-[11px] text-neutral-500 mt-0.5">Cliquez sur « Changer » pour remplacer</p>
                  </div>
                  <button onClick={() => fileRef.current?.click()} className="h-9 px-3 bg-white border border-neutral-200 text-secky-blue-900 text-xs font-bold rounded-lg hover:bg-neutral-100">
                    Changer
                  </button>
                  <button onClick={removeLogo} className="w-9 h-9 rounded-lg hover:bg-red-50 text-neutral-400 hover:text-status-error flex items-center justify-center" title="Retirer le logo">
                    <Trash2 size={14} />
                  </button>
                </div>
              ) : (
                <button onClick={() => fileRef.current?.click()} className="w-full h-24 border-2 border-dashed border-neutral-200 rounded-xl hover:border-secky-blue-600 hover:bg-secky-blue-50/40 transition-all flex flex-col items-center justify-center gap-2">
                  <Upload size={18} className="text-neutral-400" />
                  <p className="text-xs font-bold text-neutral-500">Cliquez pour téléverser un logo</p>
                  <p className="text-[10px] text-neutral-400">PNG, JPG, SVG — max 500 Ko</p>
                </button>
              )}
              <input ref={fileRef} type="file" accept="image/*" onChange={onLogoPick} className="hidden" />
            </div>

            {/* Footer email */}
            <div>
              <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-2">Footer emails (optionnel)</label>
              <input
                type="text"
                value={emailFooter}
                onChange={e => setEmailFooter(e.target.value)}
                maxLength={120}
                placeholder="Ma Belle Entreprise SARL - Ouagadougou"
                className="w-full h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 font-medium text-secky-blue-900"
              />
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-status-error">{error}</div>
            )}

            <div className="flex items-center justify-between gap-3 pt-2">
              {saved && (
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-status-success">
                  <CheckCircle2 size={14} /> Marque enregistrée
                </div>
              )}
              <button
                onClick={save}
                disabled={saving || !hasChanges || !brandName.trim()}
                className="ml-auto h-11 px-6 bg-secky-blue-600 text-white font-bold text-sm rounded-xl hover:bg-secky-blue-800 disabled:opacity-50 flex items-center gap-2 shadow-lg shadow-secky-blue-600/20"
              >
                {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                Enregistrer
              </button>
            </div>
          </div>

          <div className="bg-secky-blue-50/70 border border-secky-blue-100 rounded-xl p-4 flex items-start gap-3">
            <Building2 size={16} className="text-secky-blue-600 shrink-0 mt-0.5" />
            <p className="text-xs text-neutral-600 leading-relaxed">
              Votre logo et vos couleurs sont utilisés dans la sidebar, le dashboard, vos reçus et bientôt vos emails transactionnels. Les dimensions recommandées : <strong className="text-secky-blue-900">256×256 px minimum, format carré</strong>.
            </p>
          </div>

        </div>
      </main>
      <BottomNav />
    </div>
  );
}
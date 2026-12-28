"use client";
import { Suspense, useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight, ArrowLeft, User, Building2, MessageCircle, CheckCircle2,
  Globe, Radio, Users, Search, Briefcase, Handshake, MoreHorizontal,
  Music2, Camera, Building, Video, MessageSquare, Calendar,
  Rocket, Link2, Upload, X, CreditCard, Image as ImageIcon, FileText,
  GitBranch, Globe2, TrendingUp, Sparkles,
} from "lucide-react";

// ===========================================
// Sources de referral (étape 3)
// ===========================================
const referralSources = [
  { id: "tiktok",     label: "TikTok",             desc: "@seckypay",              icon: Music2,         category: "social" },
  { id: "facebook",   label: "Facebook",           desc: "Page ou groupe",         icon: Globe,          category: "social" },
  { id: "instagram",  label: "Instagram",          desc: "Post ou story",          icon: Camera,         category: "social" },
  { id: "linkedin",   label: "LinkedIn",           desc: "Post professionnel",     icon: Building,       category: "social" },
  { id: "youtube",    label: "YouTube",            desc: "Vidéo ou tutoriel",      icon: Video,          category: "social" },
  { id: "google",     label: "Recherche Google",   desc: "J'ai cherché en ligne",  icon: Search,         category: "online" },
  { id: "ads",        label: "Publicité en ligne", desc: "Bannière ou pub",        icon: Radio,          category: "online" },
  { id: "friend",     label: "Ami / Collègue",     desc: "Recommandation",         icon: Users,          category: "personal" },
  { id: "whatsapp",   label: "WhatsApp",           desc: "Groupe ou contact",      icon: MessageSquare,  category: "personal" },
  { id: "event",      label: "Événement / Salon",  desc: "Conférence",             icon: Calendar,       category: "event" },
  { id: "partner",    label: "Partenaire / Revendeur", desc: "Agréé SeckyPay",     icon: Handshake,      category: "event" },
  { id: "other",      label: "Autre",              desc: "Autre source",           icon: MoreHorizontal, category: "other" },
];

// ===========================================
// Options Startup — étape 2
// ===========================================
const WHY_NEED_API_OPTIONS = [
  { value: "",              label: "Sélectionnez une raison principale" },
  { value: "marketplace",   label: "Marketplace — encaissement pour mes vendeurs" },
  { value: "ecommerce",     label: "E-commerce — paiement des commandes" },
  { value: "saas",          label: "SaaS — abonnements et facturation récurrente" },
  { value: "school",        label: "Éducation — paiement de scolarité et frais" },
  { value: "bills",         label: "Paiement de factures (eau, électricité, internet)" },
  { value: "wallet",        label: "Wallet / portefeuille électronique" },
  { value: "payout",        label: "Payout — salaires, fournisseurs, transferts" },
  { value: "ong",           label: "ONG — collecte de dons et subventions" },
  { value: "fintech",       label: "Fintech / néobanque" },
  { value: "transport",     label: "Transport / mobilité (VTC, livraison)" },
  { value: "health",        label: "Santé — cliniques, pharmacies, téléconsultation" },
  { value: "agriculture",   label: "Agriculture / AgriTech" },
  { value: "government",    label: "Secteur public / administration" },
  { value: "other",         label: "Autre" },
];

const VOLUME_OPTIONS = [
  { value: "",         label: "Sélectionnez un volume mensuel (facultatif)" },
  { value: "lt_500k",  label: "Moins de 500 000 FCFA / mois" },
  { value: "500k_5m",  label: "500 000 à 5 000 000 FCFA / mois" },
  { value: "5m_50m",   label: "5 000 000 à 50 000 000 FCFA / mois" },
  { value: "gt_50m",   label: "Plus de 50 000 000 FCFA / mois" },
];

const ID_TYPE_OPTIONS = [
  { value: "",           label: "Sélectionnez un type de pièce" },
  { value: "cnib",       label: "CNIB (Carte Nationale d'Identité Burkinabè)" },
  { value: "passeport",  label: "Passeport" },
  { value: "permis",     label: "Permis de conduire" },
  { value: "autre",      label: "Autre" },
];

// ===========================================
// Types
// ===========================================
type Profile = "startup" | "entreprise";

type FilesState = {
  screenshots: File[];
  businessPlan: File | null;
  cnibRecto: File | null;
  cnibVerso: File | null;
};

// ===========================================
// Composant FileField (fichier unique)
// ===========================================
function FileField({
  label, hint, accept, required, file, onChange, icon: Icon,
}: {
  label: string;
  hint?: string;
  accept: string;
  required?: boolean;
  file: File | null;
  onChange: (f: File | null) => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon: any;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <div>
      <label className="block text-sm font-bold text-secky-blue-900 mb-2">
        {label}{" "}
        {!required && <span className="text-neutral-400 font-medium">(facultatif)</span>}
      </label>
      {file ? (
        <div className="flex items-center gap-2 bg-secky-blue-50 border border-secky-blue-100 rounded-xl px-3 py-2.5">
          <Icon size={16} className="text-secky-blue-600 shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-secky-blue-900 truncate">{file.name}</p>
            <p className="text-[10px] text-neutral-500">{(file.size / 1024).toFixed(0)} Ko</p>
          </div>
          <button
            type="button"
            onClick={() => { onChange(null); if (inputRef.current) inputRef.current.value = ""; }}
            className="p-1.5 rounded-lg hover:bg-white text-neutral-400 hover:text-red-500 transition-colors"
            aria-label="Supprimer"
          >
            <X size={14} />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="w-full h-20 border-2 border-dashed border-neutral-200 rounded-xl hover:border-secky-blue-600 hover:bg-secky-blue-50/40 transition-all flex flex-col items-center justify-center gap-1.5"
        >
          <Upload size={16} className="text-neutral-400" />
          <p className="text-xs font-semibold text-neutral-500">Cliquez pour choisir</p>
          {hint && <p className="text-[10px] text-neutral-400">{hint}</p>}
        </button>
      )}
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        required={required && !file}
        onChange={(e) => onChange(e.target.files?.[0] ?? null)}
        className="hidden"
      />
    </div>
  );
}

// ===========================================
// Composant FilesField (fichiers multiples)
// ===========================================
function FilesField({
  label, hint, accept, files, onChange, icon: Icon,
}: {
  label: string;
  hint?: string;
  accept: string;
  files: File[];
  onChange: (files: File[]) => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon: any;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <div>
      <label className="block text-sm font-bold text-secky-blue-900 mb-2">
        {label} <span className="text-neutral-400 font-medium">(facultatif)</span>
      </label>
      {files.length > 0 && (
        <div className="space-y-1.5 mb-2">
          {files.map((f, i) => (
            <div key={i} className="flex items-center gap-2 bg-secky-blue-50 border border-secky-blue-100 rounded-xl px-3 py-2">
              <Icon size={14} className="text-secky-blue-600 shrink-0" />
              <p className="text-xs font-bold text-secky-blue-900 truncate flex-1">{f.name}</p>
              <p className="text-[10px] text-neutral-500 shrink-0">{(f.size / 1024).toFixed(0)} Ko</p>
              <button
                type="button"
                onClick={() => onChange(files.filter((_, idx) => idx !== i))}
                className="p-1 rounded-md hover:bg-white text-neutral-400 hover:text-red-500 transition-colors"
                aria-label="Supprimer"
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      )}
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="w-full h-16 border-2 border-dashed border-neutral-200 rounded-xl hover:border-secky-blue-600 hover:bg-secky-blue-50/40 transition-all flex flex-col items-center justify-center gap-1"
      >
        <Upload size={14} className="text-neutral-400" />
        <p className="text-xs font-semibold text-neutral-500">
          {files.length > 0 ? "Ajouter d'autres fichiers" : "Cliquez pour choisir"}
        </p>
        {hint && <p className="text-[10px] text-neutral-400">{hint}</p>}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple
        onChange={(e) => {
          const newFiles = Array.from(e.target.files ?? []);
          onChange([...files, ...newFiles]);
        }}
        className="hidden"
      />
    </div>
  );
}

// ===========================================
// Step data (dynamique selon profil pour step 2)
// ===========================================
function getStepData(step: number, profile: Profile | null) {
  if (step === 0) {
    return {
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop",
      tagline: "Bienvenue sur SeckyPay.",
      subtitle: "Choisissez votre profil pour un parcours adapté à votre projet.",
      badge: "Sans engagement · Prêt en 2 minutes",
    };
  }
  if (step === 1) {
    return {
      image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200&auto=format&fit=crop",
      tagline: "Rejoignez la révolution du paiement mobile en Afrique de l'Ouest.",
      subtitle: "1 200+ marchands nous font déjà confiance",
      badge: "Sans engagement · Prêt en 2 minutes",
    };
  }
  if (step === 2) {
    if (profile === "startup") {
      return {
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop",
        tagline: "Votre projet mérite les meilleurs outils.",
        subtitle: "Construisez un dossier solide pour accélérer votre passage en production",
        badge: "Revue individuelle · Sans RCCM requis",
      };
    }
    return {
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop",
      tagline: "Votre entreprise mérite les meilleurs outils.",
      subtitle: "Centralisez Orange, Moov, Telecel sur une seule plateforme sécurisée",
      badge: "Compatible SYSCOHADA · PWA installable",
    };
  }
  return {
    image: "https://plus.unsplash.com/premium_photo-1661938246250-bd8001caf450?q=80&w=1200&auto=format&fit=crop",
    tagline: "Aidez-nous à mieux vous servir.",
    subtitle: "Dites-nous comment vous nous avez découvert pour améliorer notre offre",
    badge: "30 secondes · Facultatif",
  };
}

// ===========================================
// Composant interne (useSearchParams)
// ===========================================
function SignupInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryProfil = searchParams.get("profil");

  const initialProfil: Profile | null =
    queryProfil === "startup" || queryProfil === "entreprise" ? queryProfil : null;

  const [profile, setProfile] = useState<Profile | null>(initialProfil);
  const [step, setStep] = useState(initialProfil ? 1 : 0);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [formData, setFormData] = useState({
    // Étape 1
    fullName: "", email: "", phone: "", password: "",
    // Étape 2 — commun
    sector: "", city: "",
    // Étape 2 — Entreprise
    companyName: "", rccm: "", ifu: "",
    // Étape 2 — Startup
    projectName: "",
    projectDescription: "",
    projectUrl: "",
    githubUrl: "",
    whyNeedApi: "",
    estimatedVolume: "",
    idType: "",
    idNumber: "",
    // Étape 3
    referralSource: "", referralOther: "",
  });

  // Fichiers (non-sérialisables — stockés séparément)
  const [files, setFiles] = useState<FilesState>({
    screenshots: [],
    businessPlan: null,
    cnibRecto: null,
    cnibVerso: null,
  });

  // Sync profile if URL changes
  useEffect(() => {
    if (queryProfil === "startup" || queryProfil === "entreprise") {
      setProfile(queryProfil);
      setStep((s) => (s === 0 ? 1 : s));
    }
  }, [queryProfil]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    setSubmitting(true);
    setSubmitError("");
    try {
      const res = await fetch("/api/auth/merchant/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          fullName: formData.fullName,
          phone: "+226" + formData.phone.replace(/\s+/g, ""),
          profileType: profile,
          companyName: formData.companyName,
          projectName: formData.projectName,
          projectDescription: formData.projectDescription,
          projectUrl: formData.projectUrl,
          githubUrl: formData.githubUrl,
          whyNeedApi: formData.whyNeedApi,
          estimatedVolume: formData.estimatedVolume,
          idType: formData.idType,
          idNumber: formData.idNumber,
          sector: formData.sector,
          city: formData.city,
          rccm: formData.rccm,
          ifu: formData.ifu,
          referralSource: formData.referralSource,
          referralOther: formData.referralOther,
        }),
      });
      const j = await res.json();
      if (!res.ok) {
        if (j.error === "email_taken") setSubmitError("Un compte existe deja avec cet email.");
        else if (j.error === "password_too_short") setSubmitError("Le mot de passe doit contenir au moins 10 caracteres.");
        else if (j.error === "invalid_email") setSubmitError("Adresse email invalide.");
        else setSubmitError("Erreur lors de la creation du compte. Reessayez.");
        return;
      }
      try {
        localStorage.setItem("seckypay_signup_email", formData.email);
        localStorage.setItem("seckypay_signup_profil", profile);
      } catch {}
      router.push("/dashboard");
    } catch {
      setSubmitError("Impossible de contacter le serveur. Verifiez votre connexion.");
    } finally {
      setSubmitting(false);
    }
  };

  const chooseProfile = (p: Profile) => {
    setProfile(p);
    setStep(1);
  };

  const currentStep = getStepData(step, profile);

  const showCounter = step >= 1;
  const stepLabel =
    step === 1 ? "Vos informations"
    : step === 2 ? (profile === "startup" ? "Votre dossier projet" : "Votre entreprise")
    : "Comment nous avez-vous connu";

  return (
    <div className="min-h-screen flex bg-[#F8FAFC]">

      {/* ========= Côté Gauche : Image dynamique ========= */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden">
        <img
          key={step}
          src={currentStep.image}
          alt="SeckyPay"
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1633] via-[#0A1633]/60 to-transparent"></div>

        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <Link href="/">
            <img src="/logo.png" alt="SeckyPay" className="h-12 w-auto object-contain bg-white p-2 rounded-xl shadow-lg" />
          </Link>

          <div className="max-w-md animate-fade-in-up" key={`text-${step}`}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-[10px] font-bold uppercase tracking-wider mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-status-success animate-pulse"></span>
              {currentStep.badge}
            </div>
            <h1 className="text-4xl font-extrabold text-white leading-tight mb-4">
              {currentStep.tagline}
            </h1>
            <p className="text-white/80 text-base font-medium">
              {currentStep.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-4 text-white/60 text-xs">
            <span>© 2026 Secky Tech SARL</span>
            <span>•</span>
            <span>Ouagadougou, Burkina Faso</span>
          </div>
        </div>
      </div>

      {/* ========= Côté Droit : Formulaire ========= */}
      <div className="w-full lg:w-1/2 flex items-start lg:items-center justify-center p-6 md:p-12 overflow-y-auto max-h-screen">
        <div className="w-full max-w-md py-8">

          <div className="lg:hidden flex justify-center mb-8">
            <Link href="/"><img src="/logo.png" alt="SeckyPay" className="h-10 w-auto" /></Link>
          </div>

          {/* Indicateur d'étapes */}
          {showCounter && (
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-bold text-secky-blue-900 uppercase tracking-wider">Étape {step} sur 3</p>
                <p className="text-xs font-bold text-neutral-400">{stepLabel}</p>
              </div>
              <div className="flex gap-2">
                <div className={`h-1.5 flex-1 rounded-full transition-colors ${step >= 1 ? "bg-secky-blue-600" : "bg-neutral-200"}`}></div>
                <div className={`h-1.5 flex-1 rounded-full transition-colors ${step >= 2 ? "bg-secky-blue-600" : "bg-neutral-200"}`}></div>
                <div className={`h-1.5 flex-1 rounded-full transition-colors ${step >= 3 ? "bg-secky-blue-600" : "bg-neutral-200"}`}></div>
              </div>
            </div>
          )}

          <form onSubmit={step === 3 ? handleSubmit : (e) => { e.preventDefault(); if (step >= 1) handleNext(); }}>
            {submitError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-status-error mb-4">{submitError}</div>
            )}

            {/* ========= ÉTAPE 0 : Choix du profil ========= */}
            {step === 0 && (
              <div className="space-y-4 animate-fade-in-up">
                <div className="mb-6">
                  <div className="w-12 h-12 bg-secky-blue-50 rounded-xl flex items-center justify-center text-secky-blue-600 mb-4">
                    <Rocket size={24} />
                  </div>
                  <h2 className="text-2xl font-extrabold text-secky-blue-900">Choisissez votre profil</h2>
                  <p className="text-sm text-neutral-500 font-medium mt-1">Cela nous permet d&apos;adapter votre parcours d&apos;inscription.</p>
                </div>

                <button
                  type="button"
                  onClick={() => chooseProfile("startup")}
                  className="w-full text-left p-5 rounded-2xl border-2 border-neutral-200 bg-white hover:border-secky-blue-600 hover:bg-secky-blue-50 transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-xl bg-secky-blue-50 text-secky-blue-600 flex items-center justify-center group-hover:bg-secky-blue-600 group-hover:text-white transition-colors shrink-0">
                      <Briefcase size={20} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-bold text-secky-blue-900">Startup / Développeur</p>
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-secky-blue-50 border border-secky-blue-100 text-secky-blue-800">
                          SANDBOX
                        </span>
                      </div>
                      <p className="text-xs text-neutral-500 mt-1 leading-relaxed">
                        MVP, projet early-stage. Dossier examiné sur pièce (CNIB, business plan, captures).
                      </p>
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => chooseProfile("entreprise")}
                  className="w-full text-left p-5 rounded-2xl border-2 border-neutral-200 bg-white hover:border-secky-blue-600 hover:bg-secky-blue-50 transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-xl bg-secky-blue-50 text-secky-blue-600 flex items-center justify-center group-hover:bg-secky-blue-600 group-hover:text-white transition-colors shrink-0">
                      <Building2 size={20} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-bold text-secky-blue-900">Entreprise / Marchand</p>
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-secky-blue-50 border border-secky-blue-100 text-secky-blue-800">
                          KYB
                        </span>
                      </div>
                      <p className="text-xs text-neutral-500 mt-1 leading-relaxed">
                        Structure immatriculée (RCCM, IFU). Documents KYB complets pour la production.
                      </p>
                    </div>
                  </div>
                </button>

                <p className="text-center text-xs text-neutral-400 font-medium pt-4">
                  Déjà un compte ? <Link href="/login" className="text-secky-blue-600 font-bold hover:underline">Se connecter</Link>
                </p>
              </div>
            )}

            {/* ========= ÉTAPE 1 : Vous ========= */}
            {step === 1 && (
              <div className="space-y-4 animate-fade-in-up">
                <div className="mb-6">
                  <div className="w-12 h-12 bg-secky-blue-50 rounded-xl flex items-center justify-center text-secky-blue-600 mb-4">
                    <User size={24} />
                  </div>
                  <h2 className="text-2xl font-extrabold text-secky-blue-900">Créons votre compte</h2>
                  <p className="text-sm text-neutral-500 font-medium mt-1">Ces informations restent confidentielles.</p>
                </div>

                <div>
                  <label className="block text-sm font-bold text-secky-blue-900 mb-2">Nom complet</label>
                  <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required className="w-full h-12 px-4 bg-white border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 focus:ring-4 focus:ring-secky-blue-600/10 transition-all font-medium text-secky-blue-900" placeholder="Ex: Kofi Bakayoko" />
                </div>

                <div>
                  <label className="block text-sm font-bold text-secky-blue-900 mb-2">Email professionnel</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full h-12 px-4 bg-white border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 focus:ring-4 focus:ring-secky-blue-600/10 transition-all font-medium text-secky-blue-900" placeholder="nom@entreprise.com" />
                </div>

                <div>
                  <label className="block text-sm font-bold text-secky-blue-900 mb-2">Téléphone</label>
                  <div className="flex items-center bg-white border border-neutral-200 rounded-xl focus-within:border-secky-blue-600 focus-within:ring-4 focus-within:ring-secky-blue-600/10 transition-all overflow-hidden">
                    <div className="px-4 border-r border-neutral-200 flex items-center gap-1 h-12 bg-neutral-50">
                      <span className="text-base">🇧🇫</span>
                      <span className="text-sm font-bold text-secky-blue-900">+226</span>
                    </div>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required className="flex-1 h-12 px-4 bg-transparent text-sm focus:outline-none font-medium text-secky-blue-900" placeholder="70 00 00 00" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-secky-blue-900 mb-2">Mot de passe</label>
                  <input type="password" name="password" value={formData.password} onChange={handleChange} required minLength={10} className="w-full h-12 px-4 bg-white border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 focus:ring-4 focus:ring-secky-blue-600/10 transition-all font-medium text-secky-blue-900" placeholder="Minimum 10 caractères" />
                  <p className="text-[11px] text-neutral-400 font-medium mt-1.5">Utilisez au moins 10 caractères avec des chiffres.</p>
                </div>

                <div className="flex items-start gap-2 pt-2">
                  <input type="checkbox" required className="w-4 h-4 mt-0.5 rounded border-neutral-300 text-secky-blue-600 focus:ring-secky-blue-500" />
                  <p className="text-xs text-neutral-500 font-medium leading-relaxed">
                    J&apos;accepte les <Link href="/legal/terms" className="text-secky-blue-600 font-bold hover:underline">conditions d&apos;utilisation</Link> et la <Link href="/legal/privacy" className="text-secky-blue-600 font-bold hover:underline">politique de confidentialité</Link>.
                  </p>
                </div>

                <button type="submit" className="w-full h-14 bg-secky-blue-600 text-white font-bold rounded-2xl flex items-center justify-center transition-all active:scale-95 shadow-lg shadow-secky-blue-600/30 hover:bg-secky-blue-800 mt-4">
                  Continuer <ArrowRight size={18} className="ml-2" />
                </button>

                <div className="relative my-4">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-neutral-200"></div>
                  </div>
                  <div className="relative flex justify-center text-xs">
                    <span className="bg-[#F8FAFC] px-3 text-neutral-400 font-bold uppercase">ou</span>
                  </div>
                </div>

                <button type="button" className="w-full h-12 bg-white border-2 border-neutral-200 text-secky-blue-900 font-bold rounded-xl flex items-center justify-center hover:bg-neutral-50 transition-all active:scale-95 text-sm">
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  S&apos;inscrire avec Google
                </button>
              </div>
            )}

            {/* ========= ÉTAPE 2 : Startup — dossier complet ========= */}
            {step === 2 && profile === "startup" && (
              <div className="space-y-6 animate-fade-in-up">

                {/* --- Section 1 : Le projet --- */}
                <div>
                  <div className="mb-4">
                    <div className="w-12 h-12 bg-secky-blue-50 rounded-xl flex items-center justify-center text-secky-blue-600 mb-3">
                      <Briefcase size={24} />
                    </div>
                    <h2 className="text-2xl font-extrabold text-secky-blue-900">Parlez-nous de votre projet</h2>
                    <p className="text-sm text-neutral-500 font-medium mt-1">Ces informations servent à évaluer votre dossier pour un passage en production.</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-bold text-secky-blue-900 mb-2">Nom du projet</label>
                      <input type="text" name="projectName" value={formData.projectName} onChange={handleChange} required className="w-full h-12 px-4 bg-white border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 focus:ring-4 focus:ring-secky-blue-600/10 transition-all font-medium text-secky-blue-900" placeholder="Ex: Mon projet" />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-secky-blue-900 mb-2">Description détaillée du projet</label>
                      <textarea
                        name="projectDescription"
                        value={formData.projectDescription}
                        onChange={handleChange}
                        required
                        rows={4}
                        className="w-full px-4 py-3 bg-white border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 focus:ring-4 focus:ring-secky-blue-600/10 transition-all font-medium text-secky-blue-900 resize-none"
                        placeholder="Cas d'usage, public cible, modèle de revenus, problème résolu..."
                      />
                      <p className="text-[11px] text-neutral-400 font-medium mt-1.5">Soyez précis : c&apos;est ce qui nous aide à évaluer votre dossier rapidement.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-bold text-secky-blue-900 mb-2">Secteur d&apos;activité</label>
                        <select name="sector" value={formData.sector} onChange={handleChange} required className="w-full h-12 px-4 bg-white border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 focus:ring-4 focus:ring-secky-blue-600/10 transition-all font-medium text-secky-blue-900 appearance-none">
                          <option value="">Sélectionnez</option>
                          <option value="ecommerce">E-commerce</option>
                          <option value="fintech">Fintech / Paiement</option>
                          <option value="saas">SaaS / Logiciel</option>
                          <option value="marketplace">Marketplace</option>
                          <option value="services">Services numériques</option>
                          <option value="education">Éducation / Formation</option>
                          <option value="sante">Santé</option>
                          <option value="transport">Transport / Mobilité</option>
                          <option value="agriculture">Agriculture / AgriTech</option>
                          <option value="autre">Autre</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-secky-blue-900 mb-2">Ville</label>
                        <input type="text" name="city" value={formData.city} onChange={handleChange} required className="w-full h-12 px-4 bg-white border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 focus:ring-4 focus:ring-secky-blue-600/10 transition-all font-medium text-secky-blue-900" placeholder="Ex: Ouagadougou" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-secky-blue-900 mb-2">
                        Volume mensuel estimé <span className="text-neutral-400 font-medium">(facultatif)</span>
                      </label>
                      <select name="estimatedVolume" value={formData.estimatedVolume} onChange={handleChange} className="w-full h-12 px-4 bg-white border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 focus:ring-4 focus:ring-secky-blue-600/10 transition-all font-medium text-secky-blue-900 appearance-none">
                        {VOLUME_OPTIONS.map((o) => (
                          <option key={o.value} value={o.value}>{o.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* --- Section 2 : Pourquoi SeckyPay --- */}
                <div className="pt-4 border-t border-neutral-200">
                  <div className="mb-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Sparkles size={16} className="text-secky-blue-600" />
                      <p className="text-sm font-bold text-secky-blue-900">Pourquoi avez-vous besoin des API SeckyPay ?</p>
                    </div>
                    <p className="text-xs text-neutral-500">Une seule raison principale — celle qui décrit le mieux votre cas d&apos;usage.</p>
                  </div>
                  <select
                    name="whyNeedApi"
                    value={formData.whyNeedApi}
                    onChange={handleChange}
                    required
                    className="w-full h-12 px-4 bg-white border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 focus:ring-4 focus:ring-secky-blue-600/10 transition-all font-medium text-secky-blue-900 appearance-none"
                  >
                    {WHY_NEED_API_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                </div>

                {/* --- Section 3 : Liens en ligne --- */}
                <div className="pt-4 border-t border-neutral-200">
                  <div className="mb-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Globe2 size={16} className="text-secky-blue-600" />
                      <p className="text-sm font-bold text-secky-blue-900">Votre projet en ligne</p>
                    </div>
                    <p className="text-xs text-neutral-500">Les deux liens sont facultatifs mais accélèrent grandement l&apos;examen du dossier.</p>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-secky-blue-900 mb-1.5">
                        URL du site / landing page <span className="text-neutral-400 font-medium">(facultatif)</span>
                      </label>
                      <div className="flex items-center bg-white border border-neutral-200 rounded-xl focus-within:border-secky-blue-600 focus-within:ring-4 focus-within:ring-secky-blue-600/10 transition-all overflow-hidden">
                        <div className="px-3 h-11 flex items-center justify-center text-neutral-400 border-r border-neutral-200">
                          <Globe2 size={15} />
                        </div>
                        <input type="url" name="projectUrl" value={formData.projectUrl} onChange={handleChange} className="flex-1 h-11 px-4 bg-transparent text-sm focus:outline-none font-medium text-secky-blue-900" placeholder="https://mon-projet.bf" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-secky-blue-900 mb-1.5">
                        Lien GitHub du projet <span className="text-neutral-400 font-medium">(facultatif)</span>
                      </label>
                      <div className="flex items-center bg-white border border-neutral-200 rounded-xl focus-within:border-secky-blue-600 focus-within:ring-4 focus-within:ring-secky-blue-600/10 transition-all overflow-hidden">
                        <div className="px-3 h-11 flex items-center justify-center text-neutral-400 border-r border-neutral-200">
                          <GitBranch size={15} />
                        </div>
                        <input type="url" name="githubUrl" value={formData.githubUrl} onChange={handleChange} className="flex-1 h-11 px-4 bg-transparent text-sm focus:outline-none font-medium text-secky-blue-900" placeholder="https://github.com/utilisateur/projet" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* --- Section 4 : Captures & business plan --- */}
                <div className="pt-4 border-t border-neutral-200">
                  <div className="mb-3">
                    <div className="flex items-center gap-2 mb-1">
                      <ImageIcon size={16} className="text-secky-blue-600" />
                      <p className="text-sm font-bold text-secky-blue-900">Captures d&apos;écran &amp; business plan</p>
                    </div>
                    <p className="text-xs text-neutral-500">Facultatif mais fortement recommandé pour prouver votre produit.</p>
                  </div>
                  <div className="space-y-3">
                    <FilesField
                      label="Captures d'écran (2-4 écrans clés)"
                      hint="PNG, JPG — max 5 Mo par fichier"
                      accept="image/*"
                      files={files.screenshots}
                      onChange={(screenshots) => setFiles({ ...files, screenshots })}
                      icon={ImageIcon}
                    />
                    <FileField
                      label="Business plan"
                      hint="PDF — max 10 Mo"
                      accept="application/pdf"
                      file={files.businessPlan}
                      onChange={(businessPlan) => setFiles({ ...files, businessPlan })}
                      icon={FileText}
                    />
                  </div>
                </div>

                {/* --- Section 5 : Pièce d'identité --- */}
                <div className="pt-4 border-t border-neutral-200">
                  <div className="mb-3">
                    <div className="flex items-center gap-2 mb-1">
                      <CreditCard size={16} className="text-secky-blue-600" />
                      <p className="text-sm font-bold text-secky-blue-900">Pièce d&apos;identité du porteur</p>
                    </div>
                    <p className="text-xs text-neutral-500">Obligatoire pour vérifier votre identité. Aucun autre document juridique n&apos;est requis.</p>
                  </div>
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-secky-blue-900 mb-1.5">Type de pièce</label>
                        <select name="idType" value={formData.idType} onChange={handleChange} required className="w-full h-11 px-4 bg-white border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 focus:ring-4 focus:ring-secky-blue-600/10 transition-all font-medium text-secky-blue-900 appearance-none">
                          {ID_TYPE_OPTIONS.map((o) => (
                            <option key={o.value} value={o.value}>{o.label}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-secky-blue-900 mb-1.5">Numéro de pièce</label>
                        <input type="text" name="idNumber" value={formData.idNumber} onChange={handleChange} required className="w-full h-11 px-4 bg-white border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 focus:ring-4 focus:ring-secky-blue-600/10 transition-all font-medium text-secky-blue-900" placeholder="Ex: B12345678" />
                      </div>
                    </div>
                    <FileField
                      label="Pièce d'identité — Recto"
                      hint="PDF ou JPG — max 5 Mo"
                      accept="application/pdf,image/*"
                      required
                      file={files.cnibRecto}
                      onChange={(cnibRecto) => setFiles({ ...files, cnibRecto })}
                      icon={CreditCard}
                    />
                    <FileField
                      label="Pièce d'identité — Verso"
                      hint="PDF ou JPG — max 5 Mo"
                      accept="application/pdf,image/*"
                      required
                      file={files.cnibVerso}
                      onChange={(cnibVerso) => setFiles({ ...files, cnibVerso })}
                      icon={CreditCard}
                    />
                  </div>
                </div>

                {/* Info box */}
                <div className="bg-secky-blue-50/70 border border-secky-blue-100 rounded-xl p-3.5">
                  <p className="text-xs font-medium text-neutral-600 leading-relaxed">
                    <strong className="text-secky-blue-900">Bon à savoir :</strong> Aucun document juridique (RCCM, IFU) n&apos;est requis pour la production Startup. Votre dossier est <strong>examiné manuellement</strong> par notre équipe conformité sur la base des éléments ci-dessus. Une revue individuelle obligatoire précède toute activation de production.
                  </p>
                </div>

                {/* Actions */}
                <div className="flex gap-3 mt-6">
                  <button type="button" onClick={handleBack} className="w-14 h-14 bg-white border border-neutral-200 text-secky-blue-900 rounded-2xl flex items-center justify-center hover:bg-neutral-50 transition-colors shrink-0">
                    <ArrowLeft size={20} />
                  </button>
                  <button type="submit" disabled={submitting} className="flex-1 h-14 bg-secky-blue-600 text-white font-bold rounded-2xl flex items-center justify-center transition-all active:scale-95 shadow-lg shadow-secky-blue-600/30 hover:bg-secky-blue-800 disabled:opacity-50 disabled:cursor-not-allowed">
                    Continuer <ArrowRight size={18} className="ml-2" />
                  </button>
                </div>
              </div>
            )}

            {/* ========= ÉTAPE 2 : Entreprise ========= */}
            {step === 2 && profile === "entreprise" && (
              <div className="space-y-4 animate-fade-in-up">
                <div className="mb-6">
                  <div className="w-12 h-12 bg-secky-blue-50 rounded-xl flex items-center justify-center text-secky-blue-600 mb-4">
                    <Building2 size={24} />
                  </div>
                  <h2 className="text-2xl font-extrabold text-secky-blue-900">Parlez-nous de votre entreprise</h2>
                  <p className="text-sm text-neutral-500 font-medium mt-1">Ces informations apparaîtront sur vos reçus.</p>
                </div>

                <div>
                  <label className="block text-sm font-bold text-secky-blue-900 mb-2">Dénomination légale</label>
                  <input type="text" name="companyName" value={formData.companyName} onChange={handleChange} required className="w-full h-12 px-4 bg-white border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 focus:ring-4 focus:ring-secky-blue-600/10 transition-all font-medium text-secky-blue-900" placeholder="Ex: SARL École Les Lauriers" />
                </div>

                <div>
                  <label className="block text-sm font-bold text-secky-blue-900 mb-2">Secteur d&apos;activité</label>
                  <select name="sector" value={formData.sector} onChange={handleChange} required className="w-full h-12 px-4 bg-white border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 focus:ring-4 focus:ring-secky-blue-600/10 transition-all font-medium text-secky-blue-900 appearance-none">
                    <option value="">Sélectionnez un secteur</option>
                    <option value="commerce">Commerce</option>
                    <option value="ecommerce">E-commerce</option>
                    <option value="ecole">École / Formation</option>
                    <option value="services">Services</option>
                    <option value="startup">Startup</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-secky-blue-900 mb-2">Ville</label>
                  <input type="text" name="city" value={formData.city} onChange={handleChange} required className="w-full h-12 px-4 bg-white border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 focus:ring-4 focus:ring-secky-blue-600/10 transition-all font-medium text-secky-blue-900" placeholder="Ex: Ouagadougou" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-bold text-secky-blue-900 mb-2">
                      RCCM <span className="text-neutral-400 font-medium">(facultatif)</span>
                    </label>
                    <input type="text" name="rccm" value={formData.rccm} onChange={handleChange} className="w-full h-12 px-4 bg-white border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 focus:ring-4 focus:ring-secky-blue-600/10 transition-all font-medium text-secky-blue-900" placeholder="BF-BB-01-..." />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-secky-blue-900 mb-2">
                      IFU <span className="text-neutral-400 font-medium">(facultatif)</span>
                    </label>
                    <input type="text" name="ifu" value={formData.ifu} onChange={handleChange} className="w-full h-12 px-4 bg-white border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 focus:ring-4 focus:ring-secky-blue-600/10 transition-all font-medium text-secky-blue-900" placeholder="003..." />
                  </div>
                </div>

                <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-3 mt-2">
                  <p className="text-xs font-medium text-neutral-500 leading-relaxed">
                    <strong className="text-secky-blue-900">Info :</strong> Les documents légaux (RCCM, IFU, statuts, bénéficiaires effectifs) seront demandés dans votre dossier KYB pour valider la production.
                  </p>
                </div>

                <div className="flex gap-3 mt-6">
                  <button type="button" onClick={handleBack} className="w-14 h-14 bg-white border border-neutral-200 text-secky-blue-900 rounded-2xl flex items-center justify-center hover:bg-neutral-50 transition-colors shrink-0">
                    <ArrowLeft size={20} />
                  </button>
                  <button type="submit" disabled={submitting} className="flex-1 h-14 bg-secky-blue-600 text-white font-bold rounded-2xl flex items-center justify-center transition-all active:scale-95 shadow-lg shadow-secky-blue-600/30 hover:bg-secky-blue-800 disabled:opacity-50 disabled:cursor-not-allowed">
                    Continuer <ArrowRight size={18} className="ml-2" />
                  </button>
                </div>
              </div>
            )}

            {/* ========= ÉTAPE 3 : Sondage ========= */}
            {step === 3 && (
              <div className="space-y-4 animate-fade-in-up">
                <div className="mb-6">
                  <div className="w-12 h-12 bg-secky-blue-50 rounded-xl flex items-center justify-center text-secky-blue-600 mb-4">
                    <MessageCircle size={24} />
                  </div>
                  <h2 className="text-2xl font-extrabold text-secky-blue-900">Comment nous avez-vous connu ?</h2>
                  <p className="text-sm text-neutral-500 font-medium mt-1">Aidez-nous à mieux vous connaître (facultatif).</p>
                </div>

                <div>
                  <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-2">Réseaux sociaux</p>
                  <div className="grid grid-cols-3 gap-2">
                    {referralSources.filter(s => s.category === "social").map((source) => {
                      const Icon = source.icon;
                      const isSelected = formData.referralSource === source.id;
                      return (
                        <button
                          key={source.id}
                          type="button"
                          onClick={() => setFormData({ ...formData, referralSource: source.id })}
                          className={`p-2.5 rounded-xl border-2 text-center transition-all ${isSelected ? "border-secky-blue-600 bg-secky-blue-50" : "border-neutral-200 bg-white hover:border-neutral-300"}`}
                        >
                          <div className={`w-8 h-8 rounded-lg mx-auto mb-1.5 flex items-center justify-center ${isSelected ? "bg-secky-blue-600 text-white" : "bg-neutral-100 text-neutral-500"}`}>
                            <Icon size={16} />
                          </div>
                          <p className={`text-[11px] font-bold leading-tight ${isSelected ? "text-secky-blue-900" : "text-neutral-700"}`}>{source.label}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-2">En ligne</p>
                  <div className="grid grid-cols-2 gap-2">
                    {referralSources.filter(s => s.category === "online").map((source) => {
                      const Icon = source.icon;
                      const isSelected = formData.referralSource === source.id;
                      return (
                        <button
                          key={source.id}
                          type="button"
                          onClick={() => setFormData({ ...formData, referralSource: source.id })}
                          className={`p-3 rounded-xl border-2 text-left transition-all ${isSelected ? "border-secky-blue-600 bg-secky-blue-50" : "border-neutral-200 bg-white hover:border-neutral-300"}`}
                        >
                          <div className="flex items-center gap-2">
                            <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${isSelected ? "bg-secky-blue-600 text-white" : "bg-neutral-100 text-neutral-500"}`}>
                              <Icon size={14} />
                            </div>
                            <div className="min-w-0">
                              <p className={`text-xs font-bold leading-tight ${isSelected ? "text-secky-blue-900" : "text-neutral-700"}`}>{source.label}</p>
                              <p className="text-[9px] text-neutral-500 mt-0.5">{source.desc}</p>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-2">Bouche à oreille &amp; Événements</p>
                  <div className="grid grid-cols-2 gap-2">
                    {referralSources.filter(s => s.category === "personal" || s.category === "event" || s.category === "other").map((source) => {
                      const Icon = source.icon;
                      const isSelected = formData.referralSource === source.id;
                      return (
                        <button
                          key={source.id}
                          type="button"
                          onClick={() => setFormData({ ...formData, referralSource: source.id })}
                          className={`p-3 rounded-xl border-2 text-left transition-all ${isSelected ? "border-secky-blue-600 bg-secky-blue-50" : "border-neutral-200 bg-white hover:border-neutral-300"}`}
                        >
                          <div className="flex items-center gap-2">
                            <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${isSelected ? "bg-secky-blue-600 text-white" : "bg-neutral-100 text-neutral-500"}`}>
                              <Icon size={14} />
                            </div>
                            <div className="min-w-0">
                              <p className={`text-xs font-bold leading-tight ${isSelected ? "text-secky-blue-900" : "text-neutral-700"}`}>{source.label}</p>
                              <p className="text-[9px] text-neutral-500 mt-0.5">{source.desc}</p>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {formData.referralSource === "other" && (
                  <div>
                    <label className="block text-sm font-bold text-secky-blue-900 mb-2">Précisez (optionnel)</label>
                    <input type="text" name="referralOther" value={formData.referralOther} onChange={handleChange} className="w-full h-12 px-4 bg-white border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 focus:ring-4 focus:ring-secky-blue-600/10 transition-all font-medium text-secky-blue-900" placeholder="Dites-nous tout..." />
                  </div>
                )}

                <div className="flex gap-3 mt-6">
                  <button type="button" onClick={handleBack} className="w-14 h-14 bg-white border border-neutral-200 text-secky-blue-900 rounded-2xl flex items-center justify-center hover:bg-neutral-50 transition-colors shrink-0">
                    <ArrowLeft size={20} />
                  </button>
                  <button type="submit" disabled={submitting} className="flex-1 h-14 bg-secky-blue-600 text-white font-bold rounded-2xl flex items-center justify-center transition-all active:scale-95 shadow-lg shadow-secky-blue-600/30 hover:bg-secky-blue-800 disabled:opacity-50 disabled:cursor-not-allowed">
                    {submitting ? <>Création en cours...</> : <>Créer mon compte <ArrowRight size={18} className="ml-2" /></>}
                  </button>
                </div>
              </div>
            )}
          </form>

          {step > 0 && (
            <p className="text-center text-xs text-neutral-400 font-medium mt-6">
              Déjà un compte ? <Link href="/login" className="text-secky-blue-600 font-bold hover:underline">Se connecter</Link>
            </p>
          )}

        </div>
      </div>
    </div>
  );
}

// ===========================================
// Export avec Suspense
// ===========================================
export default function SignupPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
          <div className="text-sm text-neutral-500 font-medium">Chargement...</div>
        </div>
      }
    >
      <SignupInner />
    </Suspense>
  );
}
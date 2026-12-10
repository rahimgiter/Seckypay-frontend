"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { ArrowRight, ShieldCheck, BarChart3, CheckCircle2, Menu, X, Lock, ChevronDown, Star, Link2, RefreshCw, Building2, Send, ArrowDownLeft, ArrowUpRight, Zap } from "lucide-react";
import { AnimatedCounter } from "@/components/landing/AnimatedCounter";
import { CountryPoll } from "@/components/landing/CountryPoll";

const NAV = [
  { href: "#features", label: "Fonctionnalités" },
  { href: "#how-it-works", label: "Comment ça marche" },
  { href: "#pricing", label: "Tarifs" },
  { href: "#poll", label: "Sondage" },
  { href: "#faq", label: "FAQ" },
];

const OPS = [
  { n: "Orange Money", s: "/logos/operators/logo_orange.jpg" },
  { n: "Moov Money", s: "/logos/operators/logo_moov.png" },
  { n: "Wave", s: "/logos/operators/logo_wave.png" },
  { n: "Telecel", s: "/logos/operators/logo_telecel.jpg" },
];

const FEATURES = [
  { icon: Link2, t: "Liens de paiement instantanés", d: "Créez un lien en 3 clics, partagez-le par WhatsApp, SMS ou QR Code. Vos clients paient en 30 secondes.", wide: true },
  { icon: RefreshCw, t: "Rapprochement automatique", d: "Comparez vos paiements aux relevés Orange, Moov et Wave. Les écarts apparaissent en un clic." },
  { icon: Building2, t: "Multi-boutiques", d: "Plusieurs boutiques et plusieurs comptes mobile money, un seul tableau de bord." },
  { icon: ShieldCheck, t: "Sécurité de niveau bancaire", d: "2FA, OTP WhatsApp et chiffrement de bout en bout protègent vos données et celles de vos clients." },
  { icon: Send, t: "Envoi d'argent", d: "Payez fournisseurs et salaires en quelques secondes, frais affichés avant validation." },
  { icon: BarChart3, t: "Clôture et rapports", d: "Clôturez la caisse chaque soir. Rapports PDF, Excel ou CSV compatibles SYSCOHADA.", wide: true },
];

const STEPS = [
  { t: "Créez un lien", d: "Indiquez le montant et l'objet. Votre demande de paiement est prête en 3 secondes." },
  { t: "Partagez-le", d: "Envoyez-le à votre client par WhatsApp ou SMS, en un seul bouton." },
  { t: "Soyez payé", d: "Le client paie avec Orange, Moov ou Wave. L'argent arrive sur votre compte marchand." },
];

const PLANS = [
  { n: "Découverte", sub: "Pour tester la plateforme", p: "0", u: "FCFA / pour toujours", f: ["50 transactions/mois", "1 utilisateur", "1 compte mobile money"], cta: "Commencer" },
  { n: "Starter", sub: "Pour les petits commerces", p: "5 000", u: "FCFA / mois", f: ["300 transactions/mois", "2 utilisateurs", "3 comptes mobile money", "Rapports basiques"], cta: "Choisir Starter" },
  { n: "Business", sub: "Pour les PME en croissance", p: "15 000", u: "FCFA / mois", f: ["Transactions illimitées", "10 utilisateurs", "Comptes illimités", "Comptabilité SYSCOHADA", "Exports PDF, Excel, CSV", "Support prioritaire"], cta: "Choisir Business", hot: true },
  { n: "Entreprise", sub: "Pour les grandes enseignes", p: "Sur devis", u: "contactez-nous", f: ["Tout Business", "Multi-boutiques", "API dédiée", "Gestionnaire dédié", "SLA garanti"], cta: "Nous contacter" },
];

const REVIEWS = [
  { text: "Depuis que j'utilise SeckyPay, je gagne au moins 2 heures par jour. Mes clients paient en 2 clics, je n'ai plus à gérer le cash.", name: "Sylvain K.", role: "Directeur d'école" },
  { text: "L'intégration SYSCOHADA est un miracle. Mon comptable reçoit le journal équilibré en fin de mois. Un gain de temps énorme.", name: "Mariam O.", role: "Gérante de boutique" },
  { text: "Le support est réactif et l'application ultra fluide. Même avec une mauvaise connexion, les liens fonctionnent parfaitement.", name: "Amadou T.", role: "Startup e-commerce" },
];

const FAQS = [
  { q: "Comment je reçois mon argent ?", a: "L'argent est versé directement sur votre compte marchand Orange Money, Moov Money ou Wave. SeckyPay ne conserve jamais vos fonds." },
  { q: "Y a-t-il des frais cachés ?", a: "Non. Vous payez un abonnement mensuel fixe. Les frais des opérateurs sont prélevés directement par ces derniers." },
  { q: "Puis-je gérer plusieurs boutiques ?", a: "Oui, avec le plan Business ou Entreprise, vous gérez plusieurs boutiques et plusieurs comptes mobile money depuis un seul tableau de bord." },
  { q: "L'application fonctionne-t-elle hors ligne ?", a: "SeckyPay est une PWA. Une fois installée sur votre téléphone, elle se lance très vite, même avec une connexion faible. Les encaissements nécessitent une connexion pour être confirmés par l'opérateur." },
  { q: "Que se passe-t-il si un client paie mais que le réseau coupe ?", a: "La transaction passe en statut « À vérifier ». Notre système interroge l'opérateur jusqu'à obtenir la confirmation, puis vous notifie dès que le statut est définitif." },
];

export default function LandingPage() {
  const [menu, setMenu] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "unset";
    return () => { document.body.style.overflow = "unset"; };
  }, [menu]);

  return (
    <div className="min-h-screen bg-[#F6F8FB] font-sans text-secky-blue-900 overflow-x-hidden selection:bg-secky-blue-600 selection:text-white">

      {/* Navbar flottante */}
      <header className="fixed top-3 md:top-4 inset-x-0 z-50 px-3 md:px-6">
        <nav className="max-w-6xl mx-auto h-14 md:h-16 pl-5 pr-2 flex items-center justify-between rounded-full bg-white/75 backdrop-blur-xl border border-white shadow-[0_8px_30px_-12px_rgba(10,22,51,0.25)]">
          <Link href="/" className="flex items-center"><img src="/logo.png" alt="SeckyPay" className="h-6 md:h-8 w-auto object-contain" /></Link>
          <div className="hidden md:flex items-center gap-7 text-sm font-semibold text-neutral-500">
            {NAV.map((l) => <Link key={l.href} href={l.href} className="hover:text-secky-blue-600 transition-colors">{l.label}</Link>)}
          </div>
          <div className="hidden md:flex items-center gap-1">
            <Link href="/login" className="text-sm font-bold px-4 py-2 hover:text-secky-blue-600 transition-colors">Connexion</Link>
            <Link href="/signup" className="bg-secky-blue-900 text-white text-sm font-bold px-5 py-2.5 rounded-full hover:bg-secky-blue-600 transition-colors">Ouvrir un compte</Link>
          </div>
          <button onClick={() => setMenu(true)} aria-label="Ouvrir le menu" className="md:hidden w-10 h-10 flex items-center justify-center rounded-full bg-secky-blue-900 text-white"><Menu size={18} /></button>
        </nav>
      </header>

      {/* Menu mobile */}
      {menu && (
        <div className="md:hidden fixed inset-0 z-[105] bg-[#0A1633] text-white flex flex-col animate-fade-in">
          <div className="flex items-center justify-between px-6 h-20">
            <span className="text-lg font-extrabold tracking-tight">SeckyPay</span>
            <button onClick={() => setMenu(false)} aria-label="Fermer" className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10"><X size={18} /></button>
          </div>
          <div className="flex-1 px-6 pt-6 flex flex-col">
            {NAV.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setMenu(false)} className="flex items-center justify-between py-5 text-2xl font-bold tracking-tight border-b border-white/10">
                {l.label}<ArrowRight size={20} className="text-white/40" />
              </Link>
            ))}
          </div>
          <div className="p-6 flex flex-col gap-3">
            <Link href="/login" onClick={() => setMenu(false)} className="h-14 flex items-center justify-center rounded-full border border-white/20 font-bold">Connexion</Link>
            <Link href="/signup" onClick={() => setMenu(false)} className="h-14 flex items-center justify-center rounded-full bg-white text-secky-blue-900 font-extrabold">Ouvrir un compte</Link>
          </div>
        </div>
      )}

      {/* Hero */}
      <section className="relative pt-32 md:pt-44 pb-20 md:pb-28 px-5 md:px-6 overflow-hidden">
        <div className="absolute inset-0 -z-10 [background-image:linear-gradient(to_right,rgba(16,91,174,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,91,174,0.06)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_30%,transparent_100%)]" />
        <div className="absolute -z-10 top-10 left-1/2 -translate-x-1/2 w-[340px] md:w-[900px] h-[300px] md:h-[420px] bg-gradient-to-r from-secky-blue-500/25 via-secky-cyan-400/25 to-purple-400/20 blur-[90px] rounded-full" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.05fr_1fr] gap-14 lg:gap-10 items-center">
          <div className="text-center lg:text-left">
            <Link href="#features" className="inline-flex items-center gap-2 pl-2 pr-4 py-1.5 rounded-full bg-white border border-neutral-200 shadow-sm text-xs md:text-sm font-semibold text-neutral-600 hover:border-secky-blue-300 transition-colors">
              <span className="px-2 py-0.5 rounded-full bg-secky-blue-600 text-white text-[11px] font-bold">Nouveau</span>
              Rapprochement automatique Orange, Moov et Wave
            </Link>

            <h1 className="mt-6 text-[2.6rem] leading-[1.02] md:text-7xl font-extrabold tracking-[-0.04em]">
              Encaissez plus vite.
              <span className="block bg-gradient-to-r from-secky-blue-600 via-secky-blue-500 to-secky-cyan-400 bg-clip-text text-transparent">Centralisez tout.</span>
            </h1>

            <p className="mt-6 text-base md:text-xl text-neutral-500 font-medium leading-relaxed max-w-xl mx-auto lg:mx-0">
              Une seule plateforme pour gérer vos boutiques, suivre vos paiements mobile money et rapprocher vos comptes, sans tableur ni cahier.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Link href="/signup" className="group h-14 px-8 rounded-full bg-secky-blue-600 text-white font-bold flex items-center justify-center shadow-[0_14px_30px_-10px_rgba(16,91,174,0.7)] hover:bg-secky-blue-700 transition-all active:scale-95">
                Commencer gratuitement <ArrowRight size={18} className="ml-2 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="#how-it-works" className="h-14 px-8 rounded-full bg-white border border-neutral-200 font-bold flex items-center justify-center hover:border-secky-blue-300 transition-all active:scale-95">Voir comment ça marche</Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 justify-center lg:justify-start text-sm font-semibold text-neutral-400">
              <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-status-success" /> Sans engagement</span>
              <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-status-success" /> Prêt en 2 minutes</span>
              <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-status-success" /> Fonds jamais conservés</span>
            </div>
          </div>

          {/* Maquette produit */}
          <div className="relative w-full max-w-[560px] mx-auto">
            <div className="relative rounded-[28px] bg-white/85 backdrop-blur-xl border border-white shadow-[0_50px_100px_-30px_rgba(16,91,174,0.45),0_20px_40px_-20px_rgba(10,22,51,0.2)] p-4 md:p-6">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-1.5"><i className="w-2.5 h-2.5 rounded-full bg-red-300" /><i className="w-2.5 h-2.5 rounded-full bg-yellow-300" /><i className="w-2.5 h-2.5 rounded-full bg-green-300" /></div>
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-neutral-400 bg-neutral-100 rounded-full px-3 py-1"><Lock size={10} /> app.seckypay.com</div>
                <span className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-600"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />En direct</span>
              </div>

              <p className="text-xs font-semibold text-neutral-400">Encaissé ce mois</p>
              <div className="flex items-end justify-between gap-3 mt-1">
                <p className="text-3xl md:text-5xl font-extrabold tracking-tighter tabular-nums">2 480 000 <span className="text-sm md:text-base font-bold text-neutral-400 tracking-normal">FCFA</span></p>
                <span className="mb-1 text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-1 rounded-full">+32%</span>
              </div>

              <svg viewBox="0 0 300 80" className="w-full h-20 md:h-24 mt-3" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3AACE8" stopOpacity="0.35" /><stop offset="100%" stopColor="#3AACE8" stopOpacity="0" /></linearGradient>
                  <linearGradient id="ln" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#105BAE" /><stop offset="100%" stopColor="#3AACE8" /></linearGradient>
                </defs>
                <path d="M0 62 C30 58 45 64 70 48 S115 40 140 44 S190 22 220 26 S270 10 300 6 L300 80 L0 80Z" fill="url(#ar)" />
                <path d="M0 62 C30 58 45 64 70 48 S115 40 140 44 S190 22 220 26 S270 10 300 6" fill="none" stroke="url(#ln)" strokeWidth="2.5" strokeLinecap="round" />
              </svg>

              <div className="mt-4 space-y-2.5">
                {[{ n: "Orange Money", p: 54, c: "bg-orange-500" }, { n: "Moov Money", p: 31, c: "bg-secky-blue-600" }, { n: "Wave", p: 15, c: "bg-secky-cyan-400" }].map((o) => (
                  <div key={o.n} className="flex items-center gap-3 text-xs font-semibold">
                    <span className="w-24 text-neutral-500">{o.n}</span>
                    <div className="flex-1 h-2 rounded-full bg-neutral-100 overflow-hidden"><div className={`h-full rounded-full ${o.c}`} style={{ width: `${o.p}%` }} /></div>
                    <span className="w-9 text-right tabular-nums">{o.p}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Notifications flottantes */}
            <div className="fa absolute -top-5 -right-2 md:-right-10 flex items-center gap-3 bg-white rounded-2xl pl-3 pr-4 py-3 border border-neutral-100 shadow-[0_24px_50px_-18px_rgba(10,22,51,0.35)]">
              <span className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center"><ArrowDownLeft size={18} /></span>
              <div><p className="text-xs font-bold">Paiement reçu</p><p className="text-[11px] text-neutral-400 font-medium">Orange Money · à l'instant</p></div>
              <p className="text-sm font-extrabold text-emerald-600 tabular-nums">+25 000</p>
            </div>
            <div className="fb absolute -bottom-6 -left-2 md:-left-10 flex items-center gap-3 bg-[#0A1633] text-white rounded-2xl pl-3 pr-4 py-3 shadow-[0_24px_50px_-18px_rgba(10,22,51,0.6)]">
              <span className="w-9 h-9 rounded-xl bg-white/10 text-secky-cyan-400 flex items-center justify-center"><RefreshCw size={16} /></span>
              <div><p className="text-xs font-bold">Rapprochement terminé</p><p className="text-[11px] text-white/50 font-medium">124 / 124 transactions</p></div>
            </div>
            <div className="fc absolute top-1/2 -left-3 md:-left-14 hidden sm:flex items-center gap-2 bg-white rounded-full pl-2 pr-4 py-2 border border-neutral-100 shadow-[0_20px_40px_-18px_rgba(10,22,51,0.35)]">
              <span className="w-7 h-7 rounded-full bg-secky-blue-50 text-secky-blue-600 flex items-center justify-center"><Zap size={14} /></span>
              <span className="text-xs font-bold">Lien payé en 28 s</span>
            </div>
          </div>
        </div>
      </section>

      {/* Opérateurs */}
      <section className="py-10 border-y border-neutral-200/70 bg-white">
        <p className="text-center text-sm font-semibold text-neutral-400 mb-7 px-5">Connecté aux opérateurs que vos clients utilisent déjà</p>
        <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_15%,#000_85%,transparent)]">
          <div className="mq flex w-max gap-6 md:gap-10">
            {[...OPS, ...OPS, ...OPS, ...OPS].map((o, i) => (
              <div key={i} className="flex items-center gap-3 bg-[#F6F8FB] border border-neutral-100 rounded-2xl px-5 py-3">
                <img src={o.s} alt={o.n} className="h-8 w-8 object-contain rounded-full bg-white" />
                <span className="font-bold text-sm whitespace-nowrap">{o.n}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chiffres */}
      <section className="px-5 md:px-6 py-16 md:py-24">
        <div className="max-w-6xl mx-auto relative overflow-hidden rounded-[32px] bg-[#0A1633] px-6 py-12 md:p-16">
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[260px] bg-secky-blue-600/40 blur-[100px] rounded-full" />
          <div className="relative grid md:grid-cols-3 gap-10 md:gap-0 text-center md:divide-x divide-white/10">
            <div><AnimatedCounter end={1200} suffix="+" className="text-5xl md:text-6xl font-extrabold tracking-tighter text-white" /><p className="mt-3 text-sm text-white/50 font-medium">Commerçants actifs</p></div>
            <div><AnimatedCounter end={98} suffix="%" className="text-5xl md:text-6xl font-extrabold tracking-tighter text-white" /><p className="mt-3 text-sm text-white/50 font-medium">Taux de satisfaction</p></div>
            <div><AnimatedCounter end={850} suffix="M+" className="text-5xl md:text-6xl font-extrabold tracking-tighter text-white" /><p className="mt-3 text-sm text-white/50 font-medium">FCFA traités par mois</p></div>
          </div>
        </div>
      </section>

      {/* Fonctionnalités */}
      <section id="features" className="px-5 md:px-6 pb-20 md:pb-28">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12 md:mb-16">
            <h2 className="text-3xl md:text-6xl font-extrabold tracking-[-0.03em] leading-[1.05]">Tout pour piloter vos boutiques, <span className="text-neutral-400">au même endroit.</span></h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURES.map((f) => (
              <div key={f.t} className={`group relative overflow-hidden rounded-[28px] bg-white border border-neutral-200/80 p-7 md:p-8 transition-all hover:border-secky-blue-300 hover:shadow-[0_30px_60px_-30px_rgba(16,91,174,0.35)] ${f.wide ? "lg:col-span-2" : ""}`}>
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-secky-blue-600 to-secky-cyan-400 text-white flex items-center justify-center shadow-lg shadow-secky-blue-600/25"><f.icon size={22} /></div>
                <h3 className="mt-6 text-xl font-bold tracking-tight">{f.t}</h3>
                <p className="mt-2 text-neutral-500 font-medium leading-relaxed max-w-md">{f.d}</p>
                {f.wide && <div className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-secky-blue-50 group-hover:bg-secky-blue-100 transition-colors -z-0 opacity-70" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comment ça marche */}
      <section id="how-it-works" className="bg-white px-5 md:px-6 py-20 md:py-28 border-y border-neutral-200/70">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-6xl font-extrabold tracking-[-0.03em] leading-[1.05] max-w-2xl">Encaissez en 3 étapes. <span className="text-neutral-400">Aucune compétence technique.</span></h2>
          <div className="mt-14 grid md:grid-cols-3 gap-10 md:gap-8 relative">
            <div className="hidden md:block absolute top-6 left-6 right-6 h-px bg-gradient-to-r from-secky-blue-600 via-secky-cyan-400 to-neutral-200" />
            {STEPS.map((s, i) => (
              <div key={s.t} className="relative">
                <div className="w-12 h-12 rounded-full bg-secky-blue-900 text-white font-extrabold flex items-center justify-center ring-8 ring-white relative z-10">{i + 1}</div>
                <h3 className="mt-6 text-xl font-bold tracking-tight">{s.t}</h3>
                <p className="mt-2 text-neutral-500 font-medium leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sondage */}
      <section id="poll" className="px-5 md:px-6 py-20 md:py-28">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-[-0.03em]">Où doit-on s'installer ensuite ?</h2>
            <p className="mt-4 text-neutral-500 font-medium">Nous préparons notre expansion en Afrique de l'Ouest. Votre vote décide de la prochaine destination.</p>
          </div>
          <CountryPoll />
        </div>
      </section>

      {/* Tarifs */}
      <section id="pricing" className="bg-white px-5 md:px-6 py-20 md:py-28 border-y border-neutral-200/70">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-6xl font-extrabold tracking-[-0.03em] leading-[1.05]">Des tarifs simples.</h2>
            <p className="mt-4 text-lg text-neutral-500 font-medium">Pas de frais cachés, pas de commission sur vos transactions.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            {PLANS.map((p) => (
              <div key={p.n} className={`relative rounded-[28px] p-7 flex flex-col ${p.hot ? "bg-[#0A1633] text-white shadow-[0_40px_80px_-30px_rgba(10,22,51,0.7)] lg:-translate-y-3" : "bg-[#F6F8FB] border border-neutral-200"}`}>
                {p.hot && <span className="absolute -top-3 left-7 bg-secky-cyan-400 text-[#0A1633] text-xs font-extrabold px-3 py-1 rounded-full">Le plus choisi</span>}
                <h3 className="text-lg font-extrabold">{p.n}</h3>
                <p className={`text-sm font-medium mt-1 ${p.hot ? "text-white/50" : "text-neutral-500"}`}>{p.sub}</p>
                <p className="mt-6 text-4xl font-extrabold tracking-tighter tabular-nums">{p.p}</p>
                <p className={`text-xs font-medium mt-1 ${p.hot ? "text-white/40" : "text-neutral-400"}`}>{p.u}</p>
                <ul className="mt-6 mb-8 space-y-3 flex-1">
                  {p.f.map((x) => (
                    <li key={x} className={`flex items-start gap-2.5 text-sm font-medium ${p.hot ? "text-white/80" : "text-neutral-600"}`}>
                      <CheckCircle2 size={16} className={`shrink-0 mt-0.5 ${p.hot ? "text-secky-cyan-400" : "text-status-success"}`} />{x}
                    </li>
                  ))}
                </ul>
                <Link href="/signup" className={`h-12 rounded-full font-bold text-sm flex items-center justify-center transition-all active:scale-95 ${p.hot ? "bg-secky-blue-600 hover:bg-secky-blue-500 text-white shadow-lg shadow-secky-blue-600/30" : "bg-white border border-neutral-300 hover:border-secky-blue-600"}`}>{p.cta}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Témoignages */}
      <section className="px-5 md:px-6 py-20 md:py-28">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-6xl font-extrabold tracking-[-0.03em] leading-[1.05] max-w-2xl mb-12">Ils encaissent déjà avec SeckyPay.</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {REVIEWS.map((t) => (
              <figure key={t.name} className="bg-white rounded-[28px] border border-neutral-200/80 p-8 flex flex-col">
                <div className="flex gap-1 text-status-warning">{[1, 2, 3, 4, 5].map((j) => <Star key={j} size={16} fill="currentColor" />)}</div>
                <blockquote className="mt-5 text-lg font-medium leading-relaxed flex-1">« {t.text} »</blockquote>
                <figcaption className="mt-7 flex items-center gap-3">
                  <span className="w-11 h-11 rounded-full bg-gradient-to-br from-secky-blue-600 to-secky-cyan-400 text-white font-bold flex items-center justify-center">{t.name[0]}</span>
                  <span><span className="block font-bold text-sm">{t.name}</span><span className="block text-xs text-neutral-500">{t.role}</span></span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-white px-5 md:px-6 py-20 md:py-28 border-y border-neutral-200/70">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-[-0.03em] text-center mb-12">Questions fréquentes</h2>
          <div className="divide-y divide-neutral-200 border-y border-neutral-200">
            {FAQS.map((f, i) => (
              <div key={f.q}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i} className="w-full py-6 flex items-center justify-between gap-4 text-left">
                  <span className="text-lg font-bold tracking-tight">{f.q}</span>
                  <span className={`shrink-0 w-9 h-9 rounded-full border border-neutral-200 flex items-center justify-center transition-all ${openFaq === i ? "bg-secky-blue-600 border-secky-blue-600 text-white rotate-180" : "text-neutral-400"}`}><ChevronDown size={18} /></span>
                </button>
                {openFaq === i && <p className="pb-6 pr-12 text-neutral-500 font-medium leading-relaxed animate-fade-in-up">{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="px-5 md:px-6 py-16 md:py-24">
        <div className="max-w-6xl mx-auto relative overflow-hidden rounded-[36px] md:rounded-[44px] bg-gradient-to-br from-secky-blue-600 via-secky-blue-700 to-[#0A1633] px-6 py-14 md:p-24 text-center">
          <div className="absolute -top-32 -right-20 w-96 h-96 rounded-full bg-secky-cyan-400/30 blur-[90px]" />
          <h2 className="relative text-3xl md:text-6xl font-extrabold text-white tracking-[-0.03em] leading-[1.05] max-w-3xl mx-auto">Gérez toutes vos boutiques depuis une seule plateforme.</h2>
          <p className="relative mt-5 text-white/70 text-base md:text-lg font-medium max-w-xl mx-auto">Rejoignez les 1 200+ commerçants qui centralisent leurs encaissements avec SeckyPay.</p>
          <Link href="/signup" className="relative mt-9 inline-flex h-14 md:h-16 px-9 rounded-full bg-white text-secky-blue-900 font-extrabold items-center justify-center hover:scale-[1.03] transition-transform active:scale-95 shadow-2xl">
            Créer mon compte gratuitement <ArrowRight size={18} className="ml-2" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-neutral-200 py-12 md:py-16 px-5 md:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 pb-10 mb-8 border-b border-neutral-100">
          <div className="col-span-2 md:col-span-1">
            <img src="/logo.png" alt="SeckyPay" className="h-8 md:h-9 w-auto mb-5" />
            <p className="text-sm text-neutral-500 leading-relaxed font-medium mb-4">La plateforme tout-en-un pour centraliser et optimiser la gestion de vos boutiques en Afrique de l'Ouest.</p>
            <div className="text-xs text-neutral-400 font-medium space-y-0.5">
              <p><strong className="text-neutral-500">RCCM :</strong> BF-BB-01-2026-B13-00460</p>
              <p><strong className="text-neutral-500">IFU :</strong> 00302321V</p>
            </div>
          </div>
          {[
            { h: "Produit", l: [["#features", "Fonctionnalités"], ["#pricing", "Tarifs"], ["#how-it-works", "Comment ça marche"]] },
            { h: "Entreprise", l: [["#", "À propos"], ["#", "Contact"], ["#", "Blog"]] },
            { h: "Légal", l: [["/legal/terms", "Conditions d'utilisation"], ["/legal/privacy", "Confidentialité"]] },
          ].map((c) => (
            <div key={c.h}>
              <h4 className="font-bold text-sm mb-4">{c.h}</h4>
              <ul className="space-y-3 text-sm text-neutral-500 font-medium">
                {c.l.map(([href, label]) => <li key={label}><Link href={href} className="hover:text-secky-blue-600 transition-colors">{label}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-neutral-400 font-medium">
          <p>© 2026 Secky Tech SARL. Tous droits réservés.</p>
          <p className="flex items-center gap-2"><Lock size={12} /> Paiements sécurisés</p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fl { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes mq { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .fa { animation: fl 5s ease-in-out infinite; }
        .fb { animation: fl 6s ease-in-out infinite 0.8s; }
        .fc { animation: fl 7s ease-in-out infinite 1.6s; }
        .mq { animation: mq 40s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .fa, .fb, .fc, .mq { animation: none; } }
      `}</style>
    </div>
  );
}
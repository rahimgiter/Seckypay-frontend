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

        <div className="max-w-7xl mx-auto grid lg:grid-cols-[0.9fr_1.1fr] gap-16 lg:gap-8 items-center">
          <div className="text-center lg:text-left">
            <Link href="#features" className="inline-flex items-center gap-2 pl-2 pr-4 py-1.5 rounded-full bg-white border border-neutral-200 shadow-sm text-xs md:text-sm font-semibold text-neutral-600 hover:border-secky-blue-300 transition-colors">
              <span className="px-2 py-0.5 rounded-full bg-secky-blue-600 text-white text-[11px] font-bold">Nouveau</span>
              Rapprochement automatique Orange, Moov et Wave
            </Link>

            <h1 className="mt-6 text-[2.6rem] leading-[1.02] md:text-6xl xl:text-7xl font-extrabold tracking-[-0.04em]">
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

          {/* Maquette produit : MacBook + iPhone */}
          <div className="relative w-full max-w-[720px] mx-auto pb-14 md:pb-16">
            <div className="absolute inset-x-10 top-10 bottom-0 -z-10 bg-gradient-to-tr from-secky-blue-500/30 via-secky-cyan-400/20 to-purple-400/20 blur-[80px] rounded-full" />

            {/* MacBook */}
            <div className="relative">
              <div className="rounded-t-[16px] md:rounded-t-[22px] bg-gradient-to-b from-[#2b2f3a] to-[#14171f] p-[6px] md:p-[10px] pb-0 shadow-[0_60px_100px_-40px_rgba(10,22,51,0.75)] ring-1 ring-black/40">
                <div className="relative rounded-t-[8px] md:rounded-t-[12px] overflow-hidden bg-[#F6F8FB] aspect-[16/10]">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-14 md:w-20 h-1.5 md:h-2.5 bg-[#14171f] rounded-b-lg z-20" />
                  <div className="flex h-full">
                    <div className="w-[19%] bg-[#0A1633] p-1.5 md:p-3 flex flex-col gap-0.5 md:gap-1">
                      <div className="flex items-center gap-1 md:gap-1.5 mb-2 md:mb-4 mt-1">
                        <span className="w-3 h-3 md:w-5 md:h-5 rounded md:rounded-md bg-gradient-to-br from-secky-blue-500 to-secky-cyan-400" />
                        <span className="text-[6px] md:text-[10px] font-extrabold text-white">SeckyPay</span>
                      </div>
                      {["Accueil", "Paiements", "Liens", "Rapprochement", "Rapports"].map((x, i) => (
                        <div key={x} className={`px-1 md:px-2 py-0.5 md:py-1.5 rounded md:rounded-md text-[5px] md:text-[9px] font-semibold ${i === 0 ? "bg-white/10 text-white" : "text-white/45"}`}>{x}</div>
                      ))}
                    </div>
                    <div className="flex-1 p-1.5 md:p-4 min-w-0">
                      <div className="flex items-center justify-between mb-1.5 md:mb-3">
                        <div>
                          <p className="text-[5px] md:text-[8px] text-neutral-400 font-semibold">Bonjour, Awa Boutique</p>
                          <p className="text-[7px] md:text-[13px] font-extrabold tracking-tight">Vue d'ensemble</p>
                        </div>
                        <span className="text-[5px] md:text-[9px] font-bold text-white bg-secky-blue-600 rounded-full px-1.5 md:px-3 py-0.5 md:py-1">+ Nouveau lien</span>
                      </div>
                      <div className="grid grid-cols-3 gap-1 md:gap-2">
                        {[["Encaissé", "2 480 000", "+32%", "text-emerald-600"], ["Transactions", "1 248", "+18%", "text-emerald-600"], ["Réussite", "98,4%", "+0,6 pt", "text-emerald-600"]].map(([l, v, d, c]) => (
                          <div key={l} className="bg-white rounded md:rounded-lg border border-neutral-200 p-1 md:p-2.5">
                            <p className="text-[4.5px] md:text-[8px] text-neutral-400 font-semibold">{l}</p>
                            <p className="text-[7px] md:text-[14px] font-extrabold tracking-tight tabular-nums leading-tight">{v}</p>
                            <p className={`text-[4.5px] md:text-[8px] font-bold ${c}`}>{d}</p>
                          </div>
                        ))}
                      </div>
                      <div className="mt-1 md:mt-2 grid grid-cols-5 gap-1 md:gap-2">
                        <div className="col-span-3 bg-white rounded md:rounded-lg border border-neutral-200 p-1 md:p-2.5">
                          <p className="text-[5px] md:text-[9px] font-bold mb-0.5">Activité sur 30 jours</p>
                          <svg viewBox="0 0 200 60" className="w-full h-6 md:h-16" preserveAspectRatio="none">
                            <defs><linearGradient id="mb" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3AACE8" stopOpacity="0.35" /><stop offset="100%" stopColor="#3AACE8" stopOpacity="0" /></linearGradient></defs>
                            <path d="M0 48 C20 44 30 50 50 38 S85 30 105 33 S140 14 160 18 S190 8 200 5 L200 60 L0 60Z" fill="url(#mb)" />
                            <path d="M0 48 C20 44 30 50 50 38 S85 30 105 33 S140 14 160 18 S190 8 200 5" fill="none" stroke="#105BAE" strokeWidth="2" strokeLinecap="round" />
                          </svg>
                        </div>
                        <div className="col-span-2 bg-white rounded md:rounded-lg border border-neutral-200 p-1 md:p-2.5">
                          <p className="text-[5px] md:text-[9px] font-bold mb-0.5 md:mb-1.5">Opérateurs</p>
                          {[["Orange", 54, "bg-orange-500"], ["Moov", 31, "bg-secky-blue-600"], ["Wave", 15, "bg-secky-cyan-400"]].map(([n, p, c]) => (
                            <div key={n as string} className="flex items-center gap-1 mb-0.5 md:mb-1.5">
                              <span className="text-[4.5px] md:text-[8px] text-neutral-500 w-4 md:w-9">{n}</span>
                              <div className="flex-1 h-0.5 md:h-1.5 rounded-full bg-neutral-100"><div className={`h-full rounded-full ${c}`} style={{ width: `${p}%` }} /></div>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="mt-1 md:mt-2 bg-white rounded md:rounded-lg border border-neutral-200 divide-y divide-neutral-100">
                        {[["Cantine octobre", "Orange Money", "+25 000", "text-emerald-600"], ["Livraison Wend-Panga", "Wave", "+12 500", "text-emerald-600"], ["Salaire Aminata", "Moov Money", "-50 000", "text-red-500"]].map(([n, o, a, c]) => (
                          <div key={n} className="flex items-center justify-between px-1 md:px-2.5 py-0.5 md:py-1.5">
                            <div><p className="text-[5px] md:text-[9px] font-bold leading-tight">{n}</p><p className="text-[4px] md:text-[7.5px] text-neutral-400">{o}</p></div>
                            <p className={`text-[5px] md:text-[9px] font-extrabold tabular-nums ${c}`}>{a}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-white/40 via-transparent to-transparent" />
                </div>
              </div>
              <div className="relative h-2.5 md:h-4 -mx-[3%] rounded-b-[14px] md:rounded-b-[20px] bg-gradient-to-b from-[#d9dce3] via-[#c3c7d0] to-[#9a9fab] shadow-[0_30px_50px_-15px_rgba(10,22,51,0.5)]">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 md:w-32 h-1 md:h-1.5 bg-[#8a8f9b] rounded-b-full" />
              </div>
            </div>

            {/* iPhone */}
            <div className="absolute -bottom-2 right-0 md:-right-4 w-[31%] max-w-[210px] min-w-[112px]">
              <div className="rounded-[26px] md:rounded-[40px] bg-gradient-to-b from-[#d8d9dd] via-[#9ea0a8] to-[#5d5f66] p-[2.5px] md:p-[3.5px] shadow-[0_50px_80px_-20px_rgba(10,22,51,0.75)]">
                <div className="rounded-[24px] md:rounded-[37px] bg-black p-[3px] md:p-[5px]">
                  <div className="relative rounded-[21px] md:rounded-[32px] overflow-hidden bg-white aspect-[9/19]">
                    <div className="absolute top-1.5 md:top-2.5 left-1/2 -translate-x-1/2 w-[34%] h-2.5 md:h-4 bg-black rounded-full z-20" />
                    <div className="flex justify-between items-center px-3 md:px-5 pt-1.5 md:pt-3 text-[6px] md:text-[9px] font-bold relative z-10"><span>9:41</span><span className="flex items-center gap-0.5"><i className="w-2 md:w-3 h-1 md:h-1.5 rounded-sm bg-secky-blue-900" /></span></div>
                    <div className="px-2.5 md:px-4 pt-3 md:pt-6 text-center">
                      <div className="mx-auto w-6 h-6 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-secky-blue-600 to-secky-cyan-400 text-white font-extrabold text-[9px] md:text-sm flex items-center justify-center">A</div>
                      <p className="mt-1 md:mt-2 text-[7px] md:text-[11px] font-bold flex items-center justify-center gap-0.5 md:gap-1">Awa Boutique <CheckCircle2 size={9} className="text-secky-blue-600" /></p>
                      <p className="text-[5px] md:text-[8px] text-neutral-400 font-medium">Cantine octobre</p>
                      <p className="mt-1.5 md:mt-3 text-[15px] md:text-[26px] font-extrabold tracking-tighter leading-none tabular-nums">25 000</p>
                      <p className="text-[6px] md:text-[10px] font-bold text-neutral-400">FCFA</p>
                    </div>
                    <div className="px-2 md:px-3.5 mt-2 md:mt-4 space-y-1 md:space-y-1.5">
                      {[["Orange Money", "/logos/operators/logo_orange.jpg", true], ["Moov Money", "/logos/operators/logo_moov.png", false], ["Wave", "/logos/operators/logo_wave.png", false]].map(([n, s, on]) => (
                        <div key={n as string} className={`flex items-center gap-1 md:gap-2 rounded-lg md:rounded-xl px-1.5 md:px-2.5 py-1 md:py-2 border ${on ? "border-secky-blue-600 bg-secky-blue-50" : "border-neutral-200"}`}>
                          <img src={s as string} alt="" className="w-3 h-3 md:w-5 md:h-5 rounded-full object-contain bg-white" />
                          <span className="text-[6px] md:text-[10px] font-bold flex-1">{n}</span>
                          <span className={`w-2 h-2 md:w-3 md:h-3 rounded-full border ${on ? "border-4 border-secky-blue-600" : "border-neutral-300"}`} />
                        </div>
                      ))}
                    </div>
                    <div className="px-2 md:px-3.5 mt-2 md:mt-4">
                      <div className="rounded-full bg-secky-blue-600 text-white text-[6px] md:text-[10px] font-bold text-center py-1.5 md:py-2.5 shadow-lg shadow-secky-blue-600/40">Payer 25 000 FCFA</div>
                      <p className="mt-1 md:mt-2 text-center text-[4.5px] md:text-[8px] text-neutral-400 font-medium flex items-center justify-center gap-0.5"><Lock size={7} /> Paiement sécurisé</p>
                    </div>
                    <div className="absolute bottom-1 md:bottom-1.5 left-1/2 -translate-x-1/2 w-[34%] h-0.5 md:h-1 rounded-full bg-neutral-900" />
                  </div>
                </div>
              </div>
            </div>

            {/* Notifications */}
            <div className="fa absolute -top-5 md:-top-6 right-2 md:-right-6 flex items-center gap-3 bg-white/95 backdrop-blur rounded-2xl pl-3 pr-4 py-2.5 md:py-3 border border-neutral-100 shadow-[0_24px_50px_-18px_rgba(10,22,51,0.4)] z-30">
              <span className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center"><ArrowDownLeft size={18} /></span>
              <div><p className="text-xs font-bold">Paiement reçu</p><p className="text-[11px] text-neutral-400 font-medium">Orange Money · à l'instant</p></div>
              <p className="text-sm font-extrabold text-emerald-600 tabular-nums">+25 000</p>
            </div>
            <div className="fb absolute -bottom-4 left-0 md:-left-6 flex items-center gap-3 bg-[#0A1633] text-white rounded-2xl pl-3 pr-4 py-2.5 md:py-3 shadow-[0_24px_50px_-18px_rgba(10,22,51,0.6)] z-30">
              <span className="w-9 h-9 rounded-xl bg-white/10 text-secky-cyan-400 flex items-center justify-center"><RefreshCw size={16} /></span>
              <div><p className="text-xs font-bold">Rapprochement terminé</p><p className="text-[11px] text-white/50 font-medium">124 / 124 transactions</p></div>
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
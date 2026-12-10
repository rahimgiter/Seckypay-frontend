"use client";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import type { ReactNode, MouseEvent } from "react";
import { ArrowRight, ShieldCheck, BarChart3, CheckCircle2, Menu, X, Lock, ChevronDown, Star, Link2, RefreshCw, Building2, Send, Download, GraduationCap, Landmark, Smartphone } from "lucide-react";
import { AnimatedCounter } from "@/components/landing/AnimatedCounter";
import { CountryPoll } from "@/components/landing/CountryPoll";

const NAV = [
  { href: "#features", label: "Fonctionnalités" },
  { href: "#install", label: "Installer" },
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
  { icon: RefreshCw, t: "Rapprochement automatique", d: "Comparez vos paiements aux relevés Orange, Moov, Wave et Telecel. Les écarts apparaissent en un clic." },
  { icon: Building2, t: "Multi-boutiques", d: "Plusieurs boutiques et plusieurs comptes mobile money, un seul tableau de bord." },
  { icon: ShieldCheck, t: "Sécurité de niveau bancaire", d: "2FA, OTP WhatsApp et chiffrement de bout en bout protègent vos données et celles de vos clients." },
  { icon: Send, t: "Envoi d'argent", d: "Payez fournisseurs et salaires en quelques secondes, frais affichés avant validation." },
  { icon: BarChart3, t: "Clôture et rapports", d: "Clôturez la caisse chaque soir. Rapports PDF, Excel ou CSV compatibles SYSCOHADA.", wide: true },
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
  { q: "Comment je reçois mon argent ?", a: "L'argent est versé directement sur votre compte marchand Orange Money, Moov Money, Wave ou Telecel. SeckyPay ne conserve jamais vos fonds." },
  { q: "Y a-t-il des frais cachés ?", a: "Non. Vous payez un abonnement mensuel fixe. Les frais des opérateurs sont prélevés directement par ces derniers." },
  { q: "Puis-je gérer plusieurs boutiques ?", a: "Oui, avec le plan Business ou Entreprise, vous gérez plusieurs boutiques et plusieurs comptes mobile money depuis un seul tableau de bord." },
  { q: "L'application fonctionne-t-elle hors ligne ?", a: "SeckyPay est une PWA. Une fois installée sur votre téléphone, elle se lance très vite, même avec une connexion faible. Les encaissements nécessitent une connexion pour être confirmés par l'opérateur." },
  { q: "Que se passe-t-il si un client paie mais que le réseau coupe ?", a: "La transaction passe en statut « À vérifier ». Notre système interroge l'opérateur jusqu'à obtenir la confirmation, puis vous notifie dès que le statut est définitif." },
];

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`transition-all duration-700 ease-out motion-reduce:transition-none ${on ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-8 blur-[6px] motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:blur-0"} ${className}`}>{children}</div>
  );
}

function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1400px) rotateY(${x * 8}deg) rotateX(${-y * 6}deg)`;
  };
  const leave = () => { if (ref.current) ref.current.style.transform = "perspective(1400px) rotateY(0deg) rotateX(0deg)"; };
  return <div ref={ref} onMouseMove={move} onMouseLeave={leave} className={`${className} transition-transform duration-300 ease-out will-change-transform`}>{children}</div>;
}

function Spot({ children, className = "" }: { children: ReactNode; className?: string }) {
  const move = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <div onMouseMove={move} className={`group relative overflow-hidden ${className}`}>
      <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "radial-gradient(420px circle at var(--x) var(--y), rgba(58,172,232,0.20), transparent 60%)" }} />
      <div className="relative">{children}</div>
    </div>
  );
}

export default function LandingPage() {
  const [menu, setMenu] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [installed, setInstalled] = useState(false);
  const [help, setHelp] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [installEvt, setInstallEvt] = useState<any>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPrompt = (e: Event) => { e.preventDefault(); setInstallEvt(e); };
    const onInstalled = () => { setInstalled(true); setInstallEvt(null); };
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`;
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    window.addEventListener("scroll", onScroll, { passive: true });
    if (window.matchMedia("(display-mode: standalone)").matches) setInstalled(true);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const install = async () => {
    if (installEvt) { installEvt.prompt(); await installEvt.userChoice; setInstallEvt(null); }
    else setHelp(true);
  };

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "unset";
    return () => { document.body.style.overflow = "unset"; };
  }, [menu]);

  return (
    <div className="min-h-screen bg-[#F6F8FB] font-sans text-secky-blue-900 overflow-x-hidden selection:bg-secky-blue-600 selection:text-white">

      <div ref={bar} className="fixed top-0 left-0 right-0 h-[3px] z-[110] origin-left bg-gradient-to-r from-secky-blue-600 to-secky-cyan-400" style={{ transform: "scaleX(0)" }} />

      {/* Navbar flottante */}
      <header className="fixed top-3 md:top-4 inset-x-0 z-50 px-3 md:px-6">
        <nav className="max-w-6xl mx-auto h-14 md:h-16 pl-5 pr-2 flex items-center justify-between rounded-full bg-white/75 backdrop-blur-xl border border-white shadow-[0_8px_30px_-12px_rgba(10,22,51,0.25)]">
          <Link href="/" className="flex items-center"><img src="/logo.png" alt="SeckyPay" className="h-6 md:h-8 w-auto object-contain" /></Link>
          <div className="hidden md:flex items-center gap-7 text-sm font-semibold text-neutral-500">
            {NAV.map((l) => <Link key={l.href} href={l.href} className="relative hover:text-secky-blue-600 transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-secky-blue-600 after:transition-all after:duration-300 hover:after:w-full">{l.label}</Link>)}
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
            <Link href="#features" className="rise inline-flex items-center gap-2 pl-2 pr-4 py-1.5 rounded-full bg-white border border-neutral-200 shadow-sm text-xs md:text-sm font-semibold text-neutral-600 hover:border-secky-blue-300 transition-colors">
              <span className="px-2 py-0.5 rounded-full bg-secky-blue-600 text-white text-[11px] font-bold">Nouveau</span>
              Rapprochement automatique Orange, Moov, Wave et Telecel
            </Link>

            <h1 className="mt-6 text-[2.6rem] leading-[1.02] md:text-6xl xl:text-7xl font-extrabold tracking-[-0.04em]">
              <span className="block rise">Encaissez plus vite.</span>
              <span className="block rise d2"><span className="gshift inline-block bg-gradient-to-r from-secky-blue-600 via-secky-cyan-400 to-secky-blue-600 bg-[length:200%_auto] bg-clip-text text-transparent">Centralisez tout.</span></span>
            </h1>

            <p className="rise d3 mt-6 text-base md:text-xl text-neutral-500 font-medium leading-relaxed max-w-xl mx-auto lg:mx-0">
              Une seule plateforme pour gérer vos boutiques, suivre vos paiements mobile money et rapprocher vos comptes, sans tableur ni cahier.
            </p>

            <div className="rise d4 mt-9 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Link href="/signup" className="group relative overflow-hidden h-14 px-8 rounded-full bg-secky-blue-600 text-white font-bold flex items-center justify-center shadow-[0_14px_30px_-10px_rgba(16,91,174,0.7)] hover:bg-secky-blue-700 transition-all active:scale-95">
                <span className="shine" />Commencer gratuitement <ArrowRight size={18} className="ml-2 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="#install" className="group h-14 px-8 rounded-full bg-white border border-neutral-200 font-bold flex items-center justify-center gap-2 hover:border-secky-blue-300 hover:shadow-lg transition-all active:scale-95"><Download size={18} className="transition-transform group-hover:translate-y-0.5" />Installer l'application</Link>
            </div>

            <div className="rise d5 mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 justify-center lg:justify-start text-sm font-semibold text-neutral-400">
              <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-status-success" /> Sans engagement</span>
              <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-status-success" /> Prêt en 2 minutes</span>
              <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-status-success" /> Fonds jamais conservés</span>
            </div>
          </div>

          {/* Maquette produit : MacBook + iPhone */}
          <Tilt className="relative w-full max-w-[720px] mx-auto pb-14 md:pb-16">
            <div className="absolute inset-x-10 top-10 bottom-0 -z-10 bg-gradient-to-tr from-secky-blue-500/30 via-secky-cyan-400/20 to-purple-400/20 blur-[80px] rounded-full" />

            {/* MacBook */}
            <div className="relative pop">
              <div className="rounded-t-[16px] md:rounded-t-[22px] bg-gradient-to-b from-[#2b2f3a] to-[#14171f] p-[6px] md:p-[10px] pb-0 shadow-[0_60px_100px_-40px_rgba(10,22,51,0.75)] ring-1 ring-black/40">
                <div className="relative rounded-t-[8px] md:rounded-t-[12px] overflow-hidden bg-[#F6F8FB] aspect-[16/10]">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-14 md:w-20 h-1.5 md:h-2.5 bg-[#14171f] rounded-b-lg z-20" />
                  <div className="flex h-full">
                    {/* Sidebar */}
                    <div className="w-[19%] bg-[#0A1633] p-1.5 md:p-3 flex flex-col gap-0.5 md:gap-1">
                      <div className="mb-2 md:mb-4 mt-1 bg-white rounded md:rounded-lg px-1 md:px-1.5 py-0.5 md:py-1 flex items-center justify-center"><img src="/logo.png" alt="SeckyPay" className="h-2.5 md:h-4 w-auto object-contain" /></div>
                      {["Accueil", "Paiements", "Liens", "Rapprochement", "Rapports"].map((x, i) => (
                        <div key={x} className={`px-1 md:px-2 py-0.5 md:py-1.5 rounded md:rounded-md text-[5px] md:text-[9px] font-semibold ${i === 0 ? "bg-white/10 text-white" : "text-white/45"}`}>{x}</div>
                      ))}
                    </div>
                    {/* Contenu */}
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
                            <path d="M0 48 C20 44 30 50 50 38 S85 30 105 33 S140 14 160 18 S190 8 200 5" pathLength={1} className="draw" fill="none" stroke="#105BAE" strokeWidth="2" strokeLinecap="round" />
                          </svg>
                        </div>
                        <div className="col-span-2 bg-white rounded md:rounded-lg border border-neutral-200 p-1 md:p-2.5">
                          <p className="text-[5px] md:text-[9px] font-bold mb-0.5 md:mb-1.5">Opérateurs</p>
                          {[["Orange", 48, "bg-orange-500"], ["Moov", 28, "bg-secky-blue-600"], ["Wave", 14, "bg-secky-cyan-400"], ["Telecel", 10, "bg-red-500"]].map(([n, p, c]) => (
                            <div key={n as string} className="flex items-center gap-1 mb-0.5 md:mb-1">
                              <span className="text-[4.5px] md:text-[8px] text-neutral-500 w-4 md:w-9">{n}</span>
                              <div className="flex-1 h-0.5 md:h-1.5 rounded-full bg-neutral-100"><div className={`h-full rounded-full grow ${c}`} style={{ width: `${p}%` }} /></div>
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
            <div className="phone absolute -bottom-2 right-0 md:-right-4 w-[31%] max-w-[210px] min-w-[112px]">
              <div className="rounded-[26px] md:rounded-[40px] bg-gradient-to-b from-[#d8d9dd] via-[#9ea0a8] to-[#5d5f66] p-[2.5px] md:p-[3.5px] shadow-[0_50px_80px_-20px_rgba(10,22,51,0.75)]">
                <div className="rounded-[24px] md:rounded-[37px] bg-black p-[3px] md:p-[5px]">
                  <div className="relative rounded-[21px] md:rounded-[32px] overflow-hidden bg-white aspect-[9/19]">
                    <div className="absolute top-1.5 md:top-2.5 left-1/2 -translate-x-1/2 w-[34%] h-2.5 md:h-4 bg-black rounded-full z-20" />
                    <div className="flex justify-between items-center px-3 md:px-5 pt-1.5 md:pt-3 text-[6px] md:text-[9px] font-bold relative z-10"><span>9:41</span><span className="flex items-center gap-0.5"><i className="w-2 md:w-3 h-1 md:h-1.5 rounded-sm bg-secky-blue-900" /></span></div>
                    <div className="px-2.5 md:px-4 pt-2.5 md:pt-4 text-center">
                      <div className="mx-auto w-6 h-6 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-secky-blue-600 to-secky-cyan-400 text-white font-extrabold text-[9px] md:text-sm flex items-center justify-center">A</div>
                      <p className="mt-1 md:mt-2 text-[7px] md:text-[11px] font-bold flex items-center justify-center gap-0.5 md:gap-1">Awa Boutique <CheckCircle2 size={9} className="text-secky-blue-600" /></p>
                      <p className="text-[5px] md:text-[8px] text-neutral-400 font-medium">Cantine octobre</p>
                      <p className="mt-1.5 md:mt-3 text-[15px] md:text-[26px] font-extrabold tracking-tighter leading-none tabular-nums">25 000</p>
                      <p className="text-[6px] md:text-[10px] font-bold text-neutral-400">FCFA</p>
                    </div>
                    <div className="px-2 md:px-3.5 mt-2 md:mt-4 space-y-1 md:space-y-1.5">
                      {[["Orange Money", "/logos/operators/logo_orange.jpg", true], ["Moov Money", "/logos/operators/logo_moov.png", false], ["Wave", "/logos/operators/logo_wave.png", false], ["Telecel", "/logos/operators/logo_telecel.jpg", false]].map(([n, s, on]) => (
                        <div key={n as string} className={`flex items-center gap-1 md:gap-2 rounded-lg md:rounded-xl px-1.5 md:px-2.5 py-0.5 md:py-1.5 border ${on ? "border-secky-blue-600 bg-secky-blue-50" : "border-neutral-200"}`}>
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

          </Tilt>
        </div>
      </section>

      {/* Opérateurs */}
      <section className="py-10 border-y border-neutral-200/70 bg-white">
        <p className="text-center text-sm font-semibold text-neutral-400 mb-7 px-5">Connecté aux opérateurs que vos clients utilisent déjà</p>
        <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_15%,#000_85%,transparent)]">
          <div className="mq flex w-max gap-6 md:gap-10">
            {[...OPS, ...OPS, ...OPS, ...OPS].map((o, i) => (
              <div key={i} className="flex items-center gap-3 bg-[#F6F8FB] border border-neutral-100 rounded-2xl px-5 py-3 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:border-secky-blue-300 hover:shadow-lg">
                <img src={o.s} alt={o.n} className="h-8 w-8 object-contain rounded-full bg-white" />
                <span className="font-bold text-sm whitespace-nowrap">{o.n}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chiffres */}
      <section className="px-5 md:px-6 py-16 md:py-24">
        <Reveal className="max-w-6xl mx-auto relative overflow-hidden rounded-[32px] bg-[#0A1633] px-6 py-12 md:p-16">
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[260px] bg-secky-blue-600/40 blur-[100px] rounded-full" />
          <div className="relative grid md:grid-cols-3 gap-10 md:gap-0 text-center md:divide-x divide-white/10">
            <div><AnimatedCounter end={1200} suffix="+" className="text-5xl md:text-6xl font-extrabold tracking-tighter text-white" /><p className="mt-3 text-sm text-white/50 font-medium">Commerçants actifs</p></div>
            <div><AnimatedCounter end={98} suffix="%" className="text-5xl md:text-6xl font-extrabold tracking-tighter text-white" /><p className="mt-3 text-sm text-white/50 font-medium">Taux de satisfaction</p></div>
            <div><AnimatedCounter end={850} suffix="M+" className="text-5xl md:text-6xl font-extrabold tracking-tighter text-white" /><p className="mt-3 text-sm text-white/50 font-medium">FCFA traités par mois</p></div>
          </div>
        </Reveal>
      </section>

      {/* Fonctionnalités */}
      <section id="features" className="px-5 md:px-6 pb-20 md:pb-28">
        <div className="max-w-7xl mx-auto">
          <Reveal className="max-w-2xl mb-12 md:mb-16">
            <h2 className="text-3xl md:text-6xl font-extrabold tracking-[-0.03em] leading-[1.05]">Tout pour piloter vos boutiques, <span className="text-neutral-400">au même endroit.</span></h2>
          </Reveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Paiement de scolarité */}
            <Reveal className="md:col-span-2 lg:col-span-4">
              <Spot className="rounded-[28px] bg-[#0A1633] text-white p-7 md:p-10 border border-white/5">
                <div className="grid lg:grid-cols-[1fr_1.15fr] gap-8 lg:gap-12 items-center">
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-secky-blue-500 to-secky-cyan-400 text-white flex items-center justify-center shadow-lg shadow-secky-blue-600/30 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"><GraduationCap size={24} /></div>
                    <h3 className="mt-6 text-2xl md:text-4xl font-extrabold tracking-tight">Paiement de la scolarité</h3>
                    <p className="mt-3 text-white/60 font-medium leading-relaxed max-w-md">Les parents règlent les frais de scolarité en ligne, par mobile money ou depuis leur banque. L'école encaisse sans manipuler d'espèces.</p>
                    <ul className="mt-6 space-y-3">
                      {["Un reçu pour chaque versement", "Chaque paiement suivi et rapproché automatiquement", "Un seul tableau de bord, quel que soit le moyen de paiement"].map((x) => (
                        <li key={x} className="flex items-start gap-2.5 text-sm font-medium text-white/80"><CheckCircle2 size={16} className="text-secky-cyan-400 shrink-0 mt-0.5" />{x}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-5 transition-all duration-300 hover:bg-white/10 hover:-translate-y-1">
                      <span className="w-10 h-10 rounded-xl bg-white/10 text-secky-cyan-400 flex items-center justify-center"><Smartphone size={20} /></span>
                      <p className="mt-4 font-bold">Par mobile money</p>
                      <p className="mt-1 text-sm text-white/50 font-medium">Le parent paie depuis son téléphone, en quelques secondes.</p>
                      <div className="mt-4 flex gap-2">
                        {OPS.map((o) => <img key={o.n} src={o.s} alt={o.n} title={o.n} className="w-9 h-9 rounded-full bg-white object-contain p-0.5 transition-transform duration-300 hover:scale-110" />)}
                      </div>
                    </div>
                    <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-5 transition-all duration-300 hover:bg-white/10 hover:-translate-y-1">
                      <span className="w-10 h-10 rounded-xl bg-white/10 text-secky-cyan-400 flex items-center justify-center"><Landmark size={20} /></span>
                      <p className="mt-4 font-bold">Par les banques</p>
                      <p className="mt-1 text-sm text-white/50 font-medium">Le parent paie depuis son compte bancaire, sans se déplacer à l'école.</p>
                      <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-white/80"><ShieldCheck size={14} className="text-secky-cyan-400" />Paiement sécurisé</div>
                    </div>
                  </div>
                </div>
              </Spot>
            </Reveal>

            {FEATURES.map((f, i) => (
              <Reveal key={f.t} delay={(i % 4) * 80} className={f.wide ? "lg:col-span-2" : ""}>
                <Spot className="h-full rounded-[28px] bg-white border border-neutral-200/80 p-7 md:p-8 transition-colors duration-300 hover:border-secky-blue-300 hover:shadow-[0_30px_60px_-30px_rgba(16,91,174,0.35)]">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-secky-blue-600 to-secky-cyan-400 text-white flex items-center justify-center shadow-lg shadow-secky-blue-600/25 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"><f.icon size={22} /></div>
                  <h3 className="mt-6 text-xl font-bold tracking-tight">{f.t}</h3>
                  <p className="mt-2 text-neutral-500 font-medium leading-relaxed max-w-md">{f.d}</p>
                </Spot>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Installer l'application */}
      <section id="install" className="px-5 md:px-6 py-10 md:py-20">
        <Reveal className="max-w-6xl mx-auto">
          <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-secky-blue-600 via-secky-blue-700 to-[#0A1633] text-white">
            <div className="drift absolute -top-24 -left-16 w-80 h-80 rounded-full bg-secky-cyan-400/30 blur-[90px]" />
            <div className="relative grid md:grid-cols-[1.2fr_1fr] gap-10 items-center p-8 md:p-16">
              <div>
                <h2 className="text-3xl md:text-5xl font-extrabold tracking-[-0.03em] leading-[1.05]">Installez SeckyPay sur votre téléphone ou votre ordinateur.</h2>
                <p className="mt-5 text-white/70 text-base md:text-lg font-medium max-w-lg leading-relaxed">Une icône sur votre écran d'accueil, un lancement instantané, même avec une connexion faible. Gratuit, sans passer par une boutique d'applications.</p>
                <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
                  <button onClick={install} disabled={installed} className="group relative overflow-hidden h-14 px-8 rounded-full bg-white text-secky-blue-900 font-extrabold flex items-center justify-center gap-2.5 shadow-2xl transition-transform hover:scale-[1.04] active:scale-95 disabled:opacity-80">
                    <span className="shine" />
                    {installed ? <CheckCircle2 size={20} className="text-status-success" /> : <Download size={20} className="group-hover:animate-bounce" />}
                    {installed ? "SeckyPay est installée" : "Installer SeckyPay"}
                  </button>
                  <p className="text-sm text-white/60 font-medium">Android, iPhone et ordinateur</p>
                </div>
                {help && (
                  <div className="rise mt-6 rounded-2xl bg-white/10 border border-white/15 backdrop-blur p-5 text-sm font-medium space-y-2 max-w-lg">
                    <p><strong>iPhone (Safari) :</strong> touchez Partager, puis « Sur l'écran d'accueil ».</p>
                    <p><strong>Android (Chrome) :</strong> ouvrez le menu ⋮, puis « Installer l'application ».</p>
                    <p><strong>Ordinateur (Chrome, Edge) :</strong> cliquez sur l'icône d'installation dans la barre d'adresse.</p>
                  </div>
                )}
              </div>
              <div className="relative flex flex-col items-center">
                <div className="relative w-56 h-56 flex items-center justify-center">
                  <span className="ring absolute inset-6 rounded-full border border-white/40" />
                  <span className="ring ring2 absolute inset-6 rounded-full border border-white/40" />
                  <span className="ring ring3 absolute inset-6 rounded-full border border-white/40" />
                  <div className="relative w-32 h-32 md:w-36 md:h-36 rounded-[34px] bg-white p-5 flex items-center justify-center shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)] transition-transform duration-300 hover:scale-105 hover:rotate-3"><img src="/logo.png" alt="SeckyPay" className="w-full h-auto object-contain" /></div>
                </div>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {["Lancement instantané", "Connexion faible acceptée", "Toujours à jour"].map((x) => <span key={x} className="rounded-full bg-white/10 border border-white/15 px-3 py-1.5 text-xs font-bold">{x}</span>)}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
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
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-6xl font-extrabold tracking-[-0.03em] leading-[1.05]">Des tarifs simples.</h2>
            <p className="mt-4 text-lg text-neutral-500 font-medium">Pas de frais cachés, pas de commission sur vos transactions.</p>
          </Reveal>
          <Reveal className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch" delay={100}>
            {PLANS.map((p) => (
              <div key={p.n} className={`relative rounded-[28px] p-7 flex flex-col transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${p.hot ? "bg-[#0A1633] text-white shadow-[0_40px_80px_-30px_rgba(10,22,51,0.7)] lg:-translate-y-3" : "bg-[#F6F8FB] border border-neutral-200"}`}>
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
          </Reveal>
        </div>
      </section>

      {/* Témoignages */}
      <section className="px-5 md:px-6 py-20 md:py-28">
        <div className="max-w-7xl mx-auto">
          <Reveal><h2 className="text-3xl md:text-6xl font-extrabold tracking-[-0.03em] leading-[1.05] max-w-2xl mb-12">Ils encaissent déjà avec SeckyPay.</h2></Reveal>
          <Reveal className="grid md:grid-cols-3 gap-4" delay={100}>
            {REVIEWS.map((t) => (
              <figure key={t.name} className="bg-white rounded-[28px] border border-neutral-200/80 p-8 flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:border-secky-blue-300 hover:shadow-[0_30px_60px_-30px_rgba(16,91,174,0.35)]">
                <div className="flex gap-1 text-status-warning">{[1, 2, 3, 4, 5].map((j) => <Star key={j} size={16} fill="currentColor" />)}</div>
                <blockquote className="mt-5 text-lg font-medium leading-relaxed flex-1">« {t.text} »</blockquote>
                <figcaption className="mt-7 flex items-center gap-3">
                  <span className="w-11 h-11 rounded-full bg-gradient-to-br from-secky-blue-600 to-secky-cyan-400 text-white font-bold flex items-center justify-center">{t.name[0]}</span>
                  <span><span className="block font-bold text-sm">{t.name}</span><span className="block text-xs text-neutral-500">{t.role}</span></span>
                </figcaption>
              </figure>
            ))}
          </Reveal>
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
                <div className={`grid transition-all duration-300 ease-out ${openFaq === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}><div className="overflow-hidden"><p className="pb-6 pr-12 text-neutral-500 font-medium leading-relaxed">{f.a}</p></div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="px-5 md:px-6 py-16 md:py-24">
        <div className="max-w-6xl mx-auto relative overflow-hidden rounded-[36px] md:rounded-[44px] bg-gradient-to-br from-secky-blue-600 via-secky-blue-700 to-[#0A1633] px-6 py-14 md:p-24 text-center">
          <div className="drift absolute -top-32 -right-20 w-96 h-96 rounded-full bg-secky-cyan-400/30 blur-[90px]" />
          <h2 className="relative text-3xl md:text-6xl font-extrabold text-white tracking-[-0.03em] leading-[1.05] max-w-3xl mx-auto">Gérez toutes vos boutiques depuis une seule plateforme.</h2>
          <p className="relative mt-5 text-white/70 text-base md:text-lg font-medium max-w-xl mx-auto">Rejoignez les 1 200+ commerçants qui centralisent leurs encaissements avec SeckyPay.</p>
          <Link href="/signup" className="group relative overflow-hidden mt-9 inline-flex h-14 md:h-16 px-9 rounded-full bg-white text-secky-blue-900 font-extrabold items-center justify-center hover:scale-[1.03] transition-transform active:scale-95 shadow-2xl">
            <span className="shine" />Créer mon compte gratuitement <ArrowRight size={18} className="ml-2" />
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
            { h: "Produit", l: [["#features", "Fonctionnalités"], ["#pricing", "Tarifs"], ["#install", "Installer l'application"]] },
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

      <style jsx global>{`
        @keyframes fl { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes mq { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes rise { from { opacity: 0; transform: translateY(28px); filter: blur(8px); } }
        @keyframes pop { from { opacity: 0; transform: translateY(40px) scale(0.94); } }
        @keyframes pop2 { from { opacity: 0; transform: translateY(70px) scale(0.9); } }
        @keyframes draw { to { stroke-dashoffset: 0; } }
        @keyframes grow { from { transform: scaleX(0); } }
        @keyframes gs { to { background-position: 200% center; } }
        @keyframes dr { 0%, 100% { transform: translate(0, 0) scale(1); } 50% { transform: translate(40px, 30px) scale(1.2); } }
        @keyframes ring { 0% { transform: scale(0.6); opacity: 0.7; } 100% { transform: scale(1.7); opacity: 0; } }
        .rise { animation: rise 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) backwards; }
        .d2 { animation-delay: 0.12s; } .d3 { animation-delay: 0.24s; } .d4 { animation-delay: 0.36s; } .d5 { animation-delay: 0.48s; }
        .pop { animation: pop 1.1s cubic-bezier(0.2, 0.8, 0.2, 1) 0.3s backwards; }
        .phone { animation: pop2 1.1s cubic-bezier(0.2, 0.8, 0.2, 1) 0.6s backwards, fl 6s ease-in-out 1.7s infinite; }
        .draw { stroke-dasharray: 1; stroke-dashoffset: 1; animation: draw 2s ease-out 1s forwards; }
        .grow { transform-origin: left; animation: grow 1.2s cubic-bezier(0.2, 0.8, 0.2, 1) 1.2s backwards; }
        .gshift { animation: gs 6s linear infinite; }
        .drift { animation: dr 12s ease-in-out infinite; }
        .ring { animation: ring 3s ease-out infinite; } .ring2 { animation-delay: 1s; } .ring3 { animation-delay: 2s; }
        .mq { animation: mq 40s linear infinite; } .mq:hover { animation-play-state: paused; }
        .shine { position: absolute; inset: 0; transform: translateX(-120%) skewX(-20deg); background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.45), transparent); pointer-events: none; }
        .group:hover > .shine { transform: translateX(120%) skewX(-20deg); transition: transform 0.8s ease; }
        @media (prefers-reduced-motion: reduce) { .rise, .pop, .phone, .draw, .grow, .gshift, .drift, .ring, .mq { animation: none !important; } .draw { stroke-dashoffset: 0; } }
      `}</style>
    </div>
  );
}
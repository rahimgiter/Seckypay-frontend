import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Lock,
  Zap,
  CheckCircle2,
  Sparkles,
  Clock,
} from "lucide-react";
import { Reveal } from "./Reveal";

const OPERATORS = [
  {
    name: "Orange Money",
    logo: "/logos/operators/logo_orange.jpg",
    status: "Live",
    live: true,
  },
  {
    name: "Moov Money",
    logo: "/logos/operators/logo_moov.png",
    status: "Live",
    live: true,
  },
  {
    name: "Telecel Money",
    logo: "/logos/operators/logo_telecel.jpg",
    status: "Live",
    live: true,
  },
  {
    name: "Wave",
    logo: "/logos/operators/logo_wave.png",
    status: "Prévu 2027",
    live: false,
  },
  {
    name: "Carte",
    logo: "/logos/operators/logo_cards.svg",
    status: "En cours",
    live: false,
  },
];

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1642165835095-528b68f00663?q=80&w=1200&auto=format&fit=crop";

export default function Hero() {
  return (
    <section className="relative pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-secky-blue-50">
        <div className="absolute inset-0 bg-tech-grid mask-fade-top" />
        <div className="absolute -top-24 left-1/4 w-[520px] h-[520px] rounded-full bg-secky-blue-600/12 blur-3xl" />
        <div className="absolute top-1/3 right-0 w-[460px] h-[460px] rounded-full bg-secky-cyan-400/14 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Colonne texte */}
          <div className="lg:col-span-7 text-left">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-secky-blue-100 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-ink/80 shadow-sm mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping-slow absolute inline-flex h-full w-full rounded-full bg-status-success opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-status-success" />
                </span>
                Opérationnel au Burkina Faso · XOF
              </div>
            </Reveal>

            <Reveal delay={70}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-secky-blue-900 leading-[1.08]">
                L&apos;infrastructure paiement{" "}
                <span className="pill-highlight">unifiée</span>
                <br className="hidden md:block" /> pour vos flux au{" "}
                <span className="relative inline-block">
                  Burkina Faso
                  <svg
                    className="absolute -bottom-1.5 left-0 w-full h-2.5 text-secky-cyan-400"
                    viewBox="0 0 200 8"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M2 6C50 2 150 2 198 6"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                .
              </h1>
            </Reveal>

            <Reveal delay={140}>
              <p className="mt-6 text-base md:text-lg text-ink/70 max-w-2xl leading-relaxed">
                SeckyPay orchestre, intègre et distribue vos API de paiement.
                Encaissement (<strong className="text-secky-blue-900">Collect</strong>),
                décaissement (<strong className="text-secky-blue-900">Payout</strong>) et
                retraits marchands via un point d&apos;intégration unique — sans abonnement.
              </p>
            </Reveal>

            <Reveal delay={210}>
              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Link
                  href="/signup"
                  className="inline-flex items-center justify-center gap-2 bg-secky-blue-600 hover:bg-secky-blue-800 text-white px-6 py-3.5 rounded-xl font-semibold text-sm transition-all shadow-lg shadow-secky-blue-600/25 hover:-translate-y-0.5"
                >
                  Obtenir ma clé Sandbox
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/aide"
                  className="inline-flex items-center justify-center gap-2 text-secky-blue-900 hover:bg-white px-6 py-3.5 rounded-xl font-semibold text-sm border border-secky-blue-100 bg-white/70 backdrop-blur transition-colors"
                >
                  Lire la documentation
                </Link>
              </div>
            </Reveal>

            <Reveal delay={280}>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-ink/60">
                <span className="inline-flex items-center gap-1.5">
                  <Lock size={14} className="text-secky-blue-600" /> Confirmation serveur &amp; idempotence
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-secky-blue-600" /> Sandbox &amp; Production isolés
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Zap size={14} className="text-secky-blue-600" /> 0 abonnement mensuel
                </span>
              </div>
            </Reveal>

            {/* Logos opérateurs réels */}
            <Reveal delay={340}>
              <div className="mt-7 rounded-2xl border border-secky-blue-100 bg-white/90 backdrop-blur p-4">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="text-[10px] font-bold tracking-widest text-ink/45 uppercase">
                    Réseaux intégrés — Burkina Faso
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-ink/45">
                    <Clock size={11} /> Wave 2027 / Cartes en cours
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                  {OPERATORS.map((op) => (
                    <div
                      key={op.name}
                      className={`rounded-xl border p-2.5 flex flex-col gap-2 bg-white ${
                        op.live
                          ? "border-secky-blue-100"
                          : "border-amber-200/70 bg-amber-50/30"
                      }`}
                    >
                      <div className="h-10 w-full rounded-lg bg-white border border-secky-blue-100/70 flex items-center justify-center px-2 overflow-hidden">
                        <img
                          src={op.logo}
                          alt={op.name}
                          className="max-h-8 max-w-full object-contain"
                        />
                      </div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[10px] font-bold text-secky-blue-900 truncate">
                          {op.name.replace(" Money", "")}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 text-[9px] font-bold px-1.5 py-0.5 rounded ${
                            op.live
                              ? "bg-emerald-50 text-status-success"
                              : "bg-amber-100/70 text-status-warning"
                          }`}
                        >
                          <span
                            className={`w-1 h-1 rounded-full ${
                              op.live ? "bg-status-success" : "bg-status-warning"
                            }`}
                          />
                          {op.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Colonne visuel image */}
          <div className="lg:col-span-5 relative">
            <Reveal delay={180}>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-tr from-secky-blue-600/15 via-secky-cyan-400/15 to-transparent rounded-3xl blur-2xl -z-10" />

                {/* Carte flottante haut */}
                <div className="animate-float absolute -top-5 -left-4 z-20 hidden sm:flex items-center gap-2.5 rounded-xl border border-secky-blue-100 bg-white/95 backdrop-blur px-3.5 py-2.5 shadow-xl">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200/60 flex items-center justify-center">
                    <CheckCircle2 size={16} className="text-status-success" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-ink/45">
                      3 réseaux intégrés
                    </div>
                    <div className="text-xs font-bold text-secky-blue-900">
                      Orange · Moov · Telecel
                    </div>
                  </div>
                </div>

                {/* Image principale cadre arrondi */}
                <div className="relative overflow-hidden rounded-3xl border border-secky-blue-100 bg-secky-blue-900 shadow-[0_30px_80px_-30px_rgba(11,31,90,0.38)]">
                  <div className="relative h-[460px] sm:h-[520px] w-full">
                    <img
                      src={HERO_IMAGE}
                      alt="Infrastructure de paiement SeckyPay au Burkina Faso"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-secky-blue-900/85 via-secky-blue-900/20 to-secky-blue-900/10" />

                    {/* Overlay haut droite */}
                    <div className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur px-3 py-1.5 text-[11px] font-bold text-secky-blue-900 shadow-md">
                      <Sparkles size={13} className="text-secky-blue-600" />
                      One API · Multiple Networks
                    </div>

                    {/* Overlay bas */}
                    <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                      <div className="rounded-2xl bg-white/95 backdrop-blur border border-white/60 px-4 py-3 shadow-xl">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-ink/45">
                          Flux couverts
                        </div>
                        <div className="mt-1 flex items-center gap-1.5 text-xs font-bold text-secky-blue-900">
                          <span>Collect</span>
                          <span className="text-ink/30">·</span>
                          <span>Payout</span>
                          <span className="text-ink/30">·</span>
                          <span>Withdrawal</span>
                        </div>
                      </div>
                      <div className="rounded-2xl bg-secky-blue-900/90 backdrop-blur border border-white/15 px-4 py-3 shadow-xl text-white hidden">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-secky-cyan-400">
                          Statut serveur
                        </div>
                        <div className="mt-0.5 text-xs font-bold">
                          payment.confirmed · 200 OK
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Carte flottante bas */}
                <div className="animate-float-delayed absolute -bottom-6 -right-3 z-20 hidden sm:flex items-center gap-3 rounded-xl border border-amber-200/70 bg-white/95 backdrop-blur px-4 py-3 shadow-xl">
                  <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-200/60 flex items-center justify-center">
                    <Clock size={15} className="text-status-warning" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-ink/45">
                      Prochaine ouverture
                    </div>
                    <div className="text-xs font-bold text-secky-blue-900">
                      Wave · Prévu en 2027
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
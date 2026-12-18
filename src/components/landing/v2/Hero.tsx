import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import { Reveal } from "./Reveal";

export default function Hero() {
  return (
    <section className="relative pt-32 md:pt-40 pb-16 md:pb-24 px-5 md:px-6 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-secky-blue-600/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-secky-cyan-400/15 blur-3xl" />
      </div>
      <div className="max-w-6xl mx-auto text-center">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-secky-blue-100 bg-white px-3 py-1 text-xs font-medium text-ink/70 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-status-success animate-pulse" />
            Burkina Faso · Lancement
          </div>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-secky-blue-900 leading-[1.05]">
            One API.<br />
            <span className="bg-gradient-to-r from-secky-blue-600 to-secky-cyan-400 bg-clip-text text-transparent">
              Multiple Payment Networks.
            </span>
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-6 md:mt-8 text-base md:text-lg text-ink/70 max-w-2xl mx-auto leading-relaxed">
            SeckyPay orchestre, intègre et distribue les API de paiement. Un seul endpoint pour vos flux de collecte, de décaissement et de retrait.
          </p>
        </Reveal>
        <Reveal delay={240}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <span className="px-3 py-1.5 rounded-lg bg-secky-blue-900 text-white text-xs font-semibold tracking-wider">COLLECT</span>
            <span className="px-3 py-1.5 rounded-lg bg-secky-blue-600 text-white text-xs font-semibold tracking-wider">PAYOUT</span>
            <span className="px-3 py-1.5 rounded-lg border border-secky-blue-600 text-secky-blue-600 text-xs font-semibold tracking-wider">WITHDRAWAL</span>
          </div>
        </Reveal>
        <Reveal delay={320}>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 bg-secky-blue-600 hover:bg-secky-blue-800 text-white px-6 py-3 rounded-xl font-semibold text-sm transition-colors shadow-lg shadow-secky-blue-600/20"
            >
              Démarrer en sandbox <ArrowRight size={16} />
            </Link>
            <Link
              href="/aide"
              className="inline-flex items-center gap-2 text-ink/80 hover:text-ink px-6 py-3 rounded-xl font-medium text-sm border border-secky-blue-100 bg-white transition-colors"
            >
              Lire la documentation
            </Link>
          </div>
        </Reveal>
        <Reveal delay={400}>
          <p className="mt-8 text-xs text-ink/50 flex items-center justify-center gap-2">
            <Lock size={12} /> Réseaux pris en charge progressivement, sous réserve de contractualisation.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";

export default function FinalCta() {
  return (
    <section className="px-5 md:px-6 py-16 md:py-24">
      <div className="max-w-6xl mx-auto rounded-3xl card-bank-texture text-white p-10 md:p-14 relative overflow-hidden">
        <div className="absolute inset-0 bg-dark-grid opacity-50 pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-secky-cyan-400/20 blur-3xl pointer-events-none" />
        <div className="relative grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold text-secky-cyan-400 mb-4">
                <Sparkles size={13} /> Prêt à intégrer SeckyPay ?
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight">
                Démarrez en Sandbox aujourd&apos;hui.
                <br />
                <span className="text-secky-cyan-400">Passez en production sous contrôle.</span>
              </h2>
              <p className="mt-4 text-white/70 max-w-xl leading-relaxed">
                Ouvrez votre compte en quelques minutes. La mise en production suit une revue individuelle obligatoire et nos conditions de contractualisation.
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-5 flex flex-col sm:flex-row md:flex-col gap-3">
            <Reveal delay={100}>
              <Link
                href="/signup"
                className="w-full inline-flex items-center justify-center gap-2 bg-secky-blue-600 hover:bg-secky-blue-800 text-white px-6 py-3.5 rounded-xl font-semibold text-sm transition-colors shadow-lg shadow-secky-blue-600/30"
              >
                Ouvrir la Sandbox <ArrowRight size={16} />
              </Link>
            </Reveal>
            <Reveal delay={160}>
              <Link
                href="/aide"
                className="w-full inline-flex items-center justify-center gap-2 border border-white/25 text-white hover:bg-white/10 px-6 py-3.5 rounded-xl font-semibold text-sm transition-colors"
              >
                Consulter la documentation
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
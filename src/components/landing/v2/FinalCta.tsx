import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

export default function FinalCta() {
  return (
    <section className="px-5 md:px-6 py-16 md:py-24">
      <div className="max-w-4xl mx-auto rounded-3xl bg-secky-blue-900 text-white p-10 md:p-14 text-center relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-secky-cyan-400/20 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-secky-blue-600/30 blur-3xl" />
        <div className="relative">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              Prêt à intégrer SeckyPay ?
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="mt-4 text-white/70 max-w-xl mx-auto">
              Ouvrez un compte sandbox en quelques minutes. Le passage en production suit une revue individuelle obligatoire.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 bg-white text-secky-blue-900 hover:bg-secky-blue-50 px-6 py-3 rounded-xl font-semibold text-sm transition-colors"
              >
                Ouvrir la sandbox <ArrowRight size={16} />
              </Link>
              <Link
                href="/aide"
                className="inline-flex items-center gap-2 border border-white/30 text-white hover:bg-white/10 px-6 py-3 rounded-xl font-medium text-sm transition-colors"
              >
                Voir la documentation
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
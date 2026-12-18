import { CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "./Reveal";

const INCLUDED = [
  "Accès Sandbox illimité",
  "Clés API, webhooks signés et journaux",
  "Documentation, exemples et tests",
  "Dashboard de suivi des transactions",
  "Rapprochement, exports et relevés",
  "Support technique",
];

const TRANSPARENCY = [
  { label: "Transaction client", value: "15 000 XOF", tone: "text-secky-blue-900" },
  { label: "Frais partenaires", value: "− 450 XOF", tone: "text-ink/60" },
  { label: "Commission SeckyPay", value: "− 150 XOF", tone: "text-ink/60" },
  { label: "Montant net réglé", value: "14 400 XOF", tone: "text-status-success" },
];

export default function PricingSection() {
  return (
    <section
      id="pricing"
      className="px-5 md:px-6 py-16 md:py-24 bg-white border-y border-secky-blue-100"
    >
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <div className="text-[11px] font-bold uppercase tracking-widest text-secky-blue-600 mb-3">
              Tarification transparente
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secky-blue-900 tracking-tight">
              0 abonnement.{" "}
              <span className="pill-highlight">Commission seule.</span>
            </h2>
            <p className="mt-4 text-ink/70 leading-relaxed">
              Pas de frais mensuels, pas d&apos;engagement. Vous ne payez que sur les transactions éligibles, avec une visibilité complète sur chaque franc.
            </p>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-5">
          <Reveal>
            <div className="rounded-3xl border border-secky-blue-100 bg-secky-blue-50 p-7 md:p-8 h-full relative overflow-hidden">
              <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-secky-cyan-400/15 blur-2xl" />
              <div className="relative">
                <div className="text-xs font-bold uppercase tracking-widest text-secky-blue-600 mb-3">
                  Modèle unique
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl md:text-6xl font-bold text-secky-blue-900 tracking-tight">
                    0
                  </span>
                  <span className="text-sm font-semibold text-ink/65">
                    FCFA / mois
                  </span>
                </div>
                <p className="mt-2 text-sm text-ink/70">
                  À l&apos;inscription, à vie, sans engagement.
                </p>

                <ul className="mt-7 space-y-3">
                  {INCLUDED.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-ink/80"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-status-success flex-shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/signup"
                  className="mt-8 inline-flex items-center gap-2 bg-secky-blue-600 hover:bg-secky-blue-800 text-white px-5 py-3 rounded-xl font-semibold text-sm transition-colors shadow-md shadow-secky-blue-600/20"
                >
                  Démarrer gratuitement <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-3xl border border-secky-blue-100 bg-white p-7 md:p-8 h-full flex flex-col justify-between shadow-[0_20px_50px_-30px_rgba(11,31,90,0.25)]">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-secky-cyan-400">
                      Exemple de calcul
                    </div>
                    <h3 className="text-lg font-bold text-secky-blue-900 mt-1">
                      Chaque franc est tracé.
                    </h3>
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-secky-blue-50 border border-secky-blue-100 text-secky-blue-800">
                    Transparence
                  </span>
                </div>

                <div className="space-y-2.5">
                  {TRANSPARENCY.map((t) => (
                    <div
                      key={t.label}
                      className="flex items-center justify-between py-2.5 border-b border-secky-blue-100 last:border-0"
                    >
                      <span className="text-sm text-ink/70">{t.label}</span>
                      <span className={`text-sm font-bold font-mono ${t.tone}`}>
                        {t.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-xl bg-secky-blue-50 border border-secky-blue-100 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-secky-blue-900">
                      Vous recevez
                    </span>
                    <span className="text-lg font-bold font-mono text-status-success">
                      14 400 XOF
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-6 text-xs text-ink/50 leading-relaxed">
                Montants illustratifs. Montant brut, frais partenaires, commission SeckyPay, montant net et statut de règlement sont disponibles sur chaque transaction. Commissions à contractualiser.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={180}>
          <p className="mt-8 text-center text-xs text-ink/50">
            Wave et l&apos;expansion UEMOA seront activés progressivement après contractualisation et validation technique.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
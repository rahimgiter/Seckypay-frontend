import { CheckCircle2 } from "lucide-react";
import { Reveal } from "./Reveal";

const INCLUDED = [
  "Accès sandbox illimité",
  "Clés API, webhooks, journaux",
  "Documentation et exemples",
  "Support technique",
  "Dashboard de suivi des transactions",
  "Rapprochement, exports et relevés",
];

const TRANSPARENCY = [
  { label: "Montant brut",            value: "15 000 XOF", tone: "text-secky-blue-900" },
  { label: "Frais partenaires",       value: "− 450 XOF",  tone: "text-ink/60" },
  { label: "Commission SeckyPay",     value: "− 150 XOF",  tone: "text-ink/60" },
  { label: "Montant net",             value: "14 400 XOF", tone: "text-status-success" },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="px-5 md:px-6 py-16 md:py-24 bg-white border-y border-secky-blue-100">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-secky-blue-900">
              0 abonnement. Commission seule.
            </h2>
            <p className="mt-4 text-ink/70">
              Pas de frais mensuels, pas d&apos;engagement. Vous payez uniquement sur les transactions éligibles.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-5">
          <Reveal>
            <div className="rounded-2xl border border-secky-blue-100 bg-secky-blue-50 p-7 h-full">
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-bold text-secky-blue-600">0</span>
                <span className="text-sm font-medium text-ink/70">FCFA / mois</span>
              </div>
              <div className="mt-2 text-sm text-ink/70">
                À l&apos;inscription. À vie. Sans engagement.
              </div>
              <ul className="mt-6 space-y-3">
                {INCLUDED.map((i) => (
                  <li key={i} className="flex gap-2.5 text-sm text-ink/80">
                    <CheckCircle2 size={16} className="text-status-success flex-shrink-0 mt-0.5" />
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-2xl border border-secky-blue-100 bg-white p-7 h-full">
              <div className="text-xs font-bold tracking-widest text-secky-cyan-400 mb-4">
                TRANSPARENCE FINANCIÈRE
              </div>
              <div className="text-base font-bold text-secky-blue-900 mb-5">
                Chaque franc est tracé.
              </div>
              <div className="space-y-3">
                {TRANSPARENCY.map((t) => (
                  <div key={t.label} className="flex items-center justify-between py-2 border-b border-secky-blue-100 last:border-0">
                    <span className="text-sm text-ink/70">{t.label}</span>
                    <span className={`text-sm font-semibold font-mono ${t.tone}`}>{t.value}</span>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-xs text-ink/50 leading-relaxed">
                Montant brut, frais partenaires, commission SeckyPay, montant net et statut de règlement sont disponibles sur chaque transaction.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <p className="mt-8 text-center text-xs text-ink/50">
            Commissions indicatives, à contractualiser. Aucun moyen de paiement n&apos;est activé sans contrat, tests et validation opérationnelle.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
import { ArrowDownToLine, ArrowUpFromLine, Wallet, CheckCircle2 } from "lucide-react";
import { Reveal } from "./Reveal";
import { SpotlightCard } from "./SpotlightCard";

const PILLARS = [
  {
    code: "COLLECT",
    endpoint: "POST /v1/collect",
    title: "Encaissement maîtrisé",
    icon: ArrowDownToLine,
    accent: "bg-secky-blue-600 text-white",
    desc: "Un endpoint unique pour encaisser sur les réseaux partenaires. Le statut n'est jamais déduit d'une redirection navigateur : il est confirmé côté serveur par webhook signé.",
    bullets: ["Idempotence par référence unique", "Aucune double créditation", "Statut vérifiable à tout moment"],
  },
  {
    code: "PAYOUT",
    endpoint: "POST /v1/payout",
    title: "Décaissement fiable",
    icon: ArrowUpFromLine,
    accent: "bg-secky-cyan-400 text-secky-blue-900",
    desc: "Décaissement vers un bénéficiaire vérifié avec normalisation des erreurs opérateurs et reprise contrôlée sur timeout. Orchestration et bascule entre connecteurs.",
    bullets: ["Erreurs normalisées", "Reprise sur timeout", "Journal complet par transaction"],
  },
  {
    code: "WITHDRAWAL",
    endpoint: "POST /v1/withdraw",
    title: "Retrait marchand sécurisé",
    icon: Wallet,
    accent: "bg-secky-blue-900 text-white",
    desc: "Transfert des fonds disponibles vers votre propre numéro Mobile Money vérifié. Aucun retrait vers un tiers sans procédure documentée et autorisée.",
    bullets: ["Numéro marchand vérifié uniquement", "Traçabilité complète", "Règlement transparent"],
  },
];

export default function Pillars() {
  return (
    <section id="piliers" className="px-5 md:px-6 py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-secky-blue-100 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-secky-blue-600 mb-4">
              Architecture unifiée
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secky-blue-900 tracking-tight leading-tight">
              Trois flux critiques.{" "}
              <span className="pill-highlight">Une seule API.</span>
            </h2>
            <p className="mt-4 text-base md:text-lg text-ink/70 leading-relaxed">
              Remplacez la multiplication des intégrations opérateurs par un contrat technique unique, prévisible et auditable.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-5">
          {PILLARS.map((p, i) => (
            <Reveal key={p.code} delay={i * 90}>
              <SpotlightCard className="p-6 md:p-7 h-full flex flex-col">
                <div className="flex items-center justify-between gap-2">
                  <span className={`inline-flex items-center rounded-lg px-2.5 py-1 text-[10px] font-bold tracking-widest ${p.accent}`}>
                    {p.code}
                  </span>
                  <span className="text-[11px] font-mono text-ink/45">{p.endpoint}</span>
                </div>

                <div className="mt-5 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-secky-blue-50 border border-secky-blue-100 flex items-center justify-center">
                    <p.icon size={19} className="text-secky-blue-600" />
                  </div>
                  <h3 className="text-lg font-bold text-secky-blue-900">{p.title}</h3>
                </div>

                <p className="mt-3.5 text-sm text-ink/70 leading-relaxed flex-1">{p.desc}</p>

                <ul className="mt-5 pt-4 border-t border-secky-blue-100 space-y-2">
                  {p.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-xs font-medium text-ink/75">
                      <CheckCircle2 size={14} className="text-status-success flex-shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
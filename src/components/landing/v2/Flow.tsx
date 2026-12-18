import { Reveal } from "./Reveal";

const STEPS = [
  { n: "01", t: "Intégration unique",          d: "Un SDK, une clé, un webhook. Plus besoin de maintenir N intégrations opérateurs." },
  { n: "02", t: "API unifiée",                 d: "Collect, Payout, Withdrawal. Erreurs normalisées, idempotence, statut vérifiable." },
  { n: "03", t: "Orchestration multi-réseaux", d: "Connecteurs multiples, routage par priorité, bascule contrôlée. Disponibilité pilotée par contrat." },
  { n: "04", t: "Confirmation serveur",        d: "Chaque paiement est confirmé par webhook signé et vérification de statut. Jamais par le retour navigateur." },
];

export default function Flow() {
  return (
    <section className="px-5 md:px-6 py-16 md:py-24 bg-white border-y border-secky-blue-100">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-secky-blue-900">Comment ça marche</h2>
            <p className="mt-4 text-ink/70">De l&apos;intégration à la confirmation, un flux maîtrisé de bout en bout.</p>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-4 gap-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 80}>
              <div className="rounded-2xl bg-secky-blue-50 border border-secky-blue-100 p-5 h-full">
                <div className="text-xs font-bold tracking-widest text-secky-cyan-400">{s.n}</div>
                <h3 className="mt-2 text-base font-bold text-secky-blue-900">{s.t}</h3>
                <p className="mt-2 text-sm text-ink/70 leading-relaxed">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
import { Link2, GitBranch, ShieldCheck, BookOpenCheck } from "lucide-react";
import { Reveal } from "./Reveal";

const STEPS = [
  {
    n: "01",
    t: "Intégration unique",
    d: "Une clé Sandbox, une clé Production, un webhook. Fini les intégrations éclatées par opérateur.",
    icon: Link2,
  },
  {
    n: "02",
    t: "Orchestration & routage",
    d: "Connecteurs multiples, priorités configurables, bascule contrôlée et erreurs normalisées.",
    icon: GitBranch,
  },
  {
    n: "03",
    t: "Confirmation serveur",
    d: "Webhook signé et vérification de statut via GET /v1/transactions/:id. Jamais sur simple retour client.",
    icon: ShieldCheck,
  },
  {
    n: "04",
    t: "Ledger & transparence",
    d: "Montant brut, frais partenaires, commission SeckyPay, montant net et statut de règlement par transaction.",
    icon: BookOpenCheck,
  },
];

export default function Flow() {
  return (
    <section className="px-5 md:px-6 py-16 md:py-24 bg-white border-y border-secky-blue-100 relative overflow-hidden">
      <div className="absolute inset-0 bg-tech-grid opacity-60 pointer-events-none" />
      <div className="max-w-7xl mx-auto relative">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <div className="text-[11px] font-bold uppercase tracking-widest text-secky-blue-600 mb-3">
              Cycle de paiement
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-secky-blue-900 tracking-tight">
              Un flux maîtrisé, de bout en bout.
            </h2>
            <p className="mt-3 text-ink/70">
              Chaque étape est tracée, rejouable et auditable pour sécuriser vos opérations et votre comptabilité.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-4 gap-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 80}>
              <div className="relative rounded-2xl border border-secky-blue-100 bg-white p-5 h-full hover:border-secky-blue-600/30 hover:shadow-lg hover:shadow-secky-blue-900/5 transition-all">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-widest text-secky-cyan-400">{s.n}</span>
                  <s.icon size={18} className="text-secky-blue-600" />
                </div>
                <h3 className="mt-4 text-base font-bold text-secky-blue-900">{s.t}</h3>
                <p className="mt-2 text-sm text-ink/70 leading-relaxed">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
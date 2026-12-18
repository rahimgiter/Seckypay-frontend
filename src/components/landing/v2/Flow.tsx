import { Link2, GitBranch, ShieldCheck, BookOpenCheck, CheckCircle2 } from "lucide-react";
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

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 80}>
                <div className="relative rounded-2xl border border-secky-blue-100 bg-white p-5 h-full hover:border-secky-blue-600/30 hover:shadow-lg hover:shadow-secky-blue-900/5 transition-all">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-widest text-secky-cyan-400">
                      {s.n}
                    </span>
                    <s.icon size={18} className="text-secky-blue-600" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-secky-blue-900">{s.t}</h3>
                  <p className="mt-2 text-sm text-ink/70 leading-relaxed">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={160}>
              <div className="relative h-full min-h-[320px] rounded-3xl overflow-hidden border border-secky-blue-100 shadow-[0_24px_60px_-30px_rgba(11,31,90,0.28)]">
                <img
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=900&auto=format&fit=crop"
                  alt="Paiement mobile sécurisé"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secky-blue-900/85 via-secky-blue-900/25 to-transparent" />
                <div className="absolute inset-x-5 bottom-5 text-white">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur border border-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-secky-cyan-400 mb-2">
                    <CheckCircle2 size={12} /> Confirmation serveur
                  </div>
                  <p className="text-sm md:text-base font-bold leading-snug">
                    Le paiement n&apos;est validé que lorsque le serveur confirme le statut réel.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
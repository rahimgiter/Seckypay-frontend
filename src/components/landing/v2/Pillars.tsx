import { ArrowDownToLine, ArrowUpFromLine, Wallet } from "lucide-react";
import { Reveal } from "./Reveal";

const PILLARS = [
  {
    code: "COLLECT",
    title: "Encaissement",
    icon: ArrowDownToLine,
    accent: "bg-secky-blue-600",
    desc: "Un endpoint unique POST /v1/collect. Statut confirmé côté serveur par webhook signé, jamais sur simple redirection. Idempotence garantie : aucune double créditation.",
  },
  {
    code: "PAYOUT",
    title: "Décaissement",
    icon: ArrowUpFromLine,
    accent: "bg-secky-cyan-400",
    desc: "POST /v1/payout vers un numéro vérifié. Journal complet, reprise sur timeout, normalisation des erreurs opérateurs. Bascule contrôlée entre connecteurs.",
  },
  {
    code: "WITHDRAWAL",
    title: "Retrait marchand",
    icon: Wallet,
    accent: "bg-secky-blue-900",
    desc: "Transfert de vos fonds disponibles vers votre propre numéro Mobile Money vérifié. Aucun retrait vers un tiers sans procédure documentée.",
  },
];

export default function Pillars() {
  return (
    <section id="piliers" className="px-5 md:px-6 py-16 md:py-24">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-secky-blue-900">Trois flux. Une API.</h2>
            <p className="mt-4 text-ink/70">Une intégration unique couvre l&apos;ensemble de votre cycle de paiement : encaissement, décaissement, retrait.</p>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-5">
          {PILLARS.map((p, i) => (
            <Reveal key={p.code} delay={i * 100}>
              <article className="relative rounded-2xl border border-secky-blue-100 bg-white p-6 h-full overflow-hidden">
                <div className={`inline-flex items-center gap-2 rounded-lg ${p.accent} text-white px-2.5 py-1 text-[10px] font-bold tracking-wider`}>
                  {p.code}
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <p.icon size={22} className="text-secky-blue-600" />
                  <h3 className="text-lg font-bold text-secky-blue-900">{p.title}</h3>
                </div>
                <p className="mt-3 text-sm text-ink/70 leading-relaxed">{p.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
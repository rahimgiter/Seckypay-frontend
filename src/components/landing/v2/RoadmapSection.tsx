import { CheckCircle2, Clock, Hammer, Vote, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "./Reveal";

const ITEMS = [
  {
    title: "API Core & Sandbox",
    desc: "Collect, Payout, Withdrawal, webhooks signés, documentation et journalisation.",
    status: "DISPONIBLE",
    tone: "bg-emerald-50 text-status-success border-emerald-200/60",
    icon: CheckCircle2,
  },
  {
    title: "Orange, Moov & Telecel BF",
    desc: "Encaissement et décaissement opérationnels au Burkina Faso.",
    status: "INTÉGRÉ · LIVE",
    tone: "bg-emerald-50 text-status-success border-emerald-200/60",
    icon: CheckCircle2,
  },
  {
    title: "Wave",
    desc: "Ouverture planifiée pour 2027 après validation contractuelle et technique.",
    status: "PRÉVU 2027",
    tone: "bg-amber-50 text-status-warning border-amber-200/60",
    icon: Clock,
  },
  {
    title: "Expansion UEMOA",
    desc: "Côte d'Ivoire, Sénégal, Mali, Niger, Bénin, Togo — Phase 2 · 2027+.",
    status: "PHASE 2 · 2027+",
    tone: "bg-secky-blue-50 text-secky-blue-800 border-secky-blue-100",
    icon: Clock,
  },
  {
    title: "SDKs & Outils développeurs",
    desc: "SDK TypeScript, PHP/Laravel, Python, outils de rapprochement et exports.",
    status: "BÊTA",
    tone: "bg-purple-50 text-status-info border-purple-200/60",
    icon: Vote,
  },
  {
    title: "Console & Rapprochement",
    desc: "Suivi des transactions, exports, relevés et réconciliation.",
    status: "DÉPLOIEMENT",
    tone: "bg-secky-blue-50 text-secky-blue-800 border-secky-blue-100",
    icon: Hammer,
  },
  {
    title: "Cartes bancaires",
    desc: "Acceptation Visa et Mastercard via un acquereur partenaire agree.",
    status: "EN COURS",
    tone: "bg-amber-50 text-status-warning border-amber-200/60",
    icon: Clock,
  },
];

export default function RoadmapSection() {
  return (
    <section
      id="roadmap"
      className="px-5 md:px-6 py-16 md:py-24 bg-white border-y border-secky-blue-100"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <Reveal>
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-secky-blue-100 bg-secky-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-secky-blue-600 mb-4">
                Roadmap publique
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secky-blue-900 tracking-tight">
                Construit avec vous,{" "}
                <span className="pill-highlight">en toute transparence.</span>
              </h2>
              <p className="mt-4 text-ink/70 leading-relaxed">
                Découvrez ce qui est disponible, ce qui est en cours de déploiement et ce qui est planifié pour 2027.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 text-sm font-semibold text-secky-blue-900 border border-secky-blue-100 bg-white hover:border-secky-blue-600/30 px-4 py-2.5 rounded-xl transition-colors whitespace-nowrap"
            >
              Être notifié du lancement <ArrowRight size={15} />
            </Link>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ITEMS.map((it, i) => (
            <Reveal key={it.title} delay={i * 70}>
              <article className="rounded-2xl border border-secky-blue-100 bg-white p-6 h-full flex flex-col hover:border-secky-blue-600/30 transition-colors">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-xl bg-secky-blue-50 border border-secky-blue-100 flex items-center justify-center">
                    <it.icon size={18} className="text-secky-blue-600" />
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${it.tone}`}
                  >
                    {it.status}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-secky-blue-900">
                  {it.title}
                </h3>
                <p className="mt-2 text-sm text-ink/70 leading-relaxed flex-1">
                  {it.desc}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
import {
  ShieldCheck,
  KeyRound,
  Webhook,
  Server,
  Code2,
  Terminal,
  Layers,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { Reveal } from "./Reveal";
import { SpotlightCard } from "./SpotlightCard";

const POINTS = [
  {
    icon: Server,
    title: "Sandbox & Production isolés",
    desc: "Clés, webhooks, limites et identifiants strictement séparés entre environnements.",
  },
  {
    icon: Webhook,
    title: "Webhooks signés & rejouables",
    desc: "Chaque événement est signé, journalisé et rejouable. Aucun secret exposé dans les logs.",
  },
  {
    icon: ShieldCheck,
    title: "Statut confirmé côté serveur",
    desc: "Vérification via GET /v1/transactions/:id. Jamais sur simple redirection navigateur.",
  },
  {
    icon: KeyRound,
    title: "Idempotence native",
    desc: "Référence unique par transaction : aucune double créditation en cas de retry ou timeout.",
  },
];

const INTEGRATIONS = [
  {
    name: "REST / cURL",
    lang: "HTTP · JSON",
    badge: "Sandbox",
    cmd: "POST /v1/collect",
    stable: true,
  },
  {
    name: "TypeScript / Next.js",
    lang: "Node 20+ · React 19",
    badge: "Bêta",
    cmd: "npm i @seckypay/sdk",
    stable: false,
  },
  {
    name: "PHP / Laravel",
    lang: "PHP 8.2+ · Laravel 11+",
    badge: "Bêta",
    cmd: "composer require seckypay/sdk",
    stable: false,
  },
  {
    name: "Python",
    lang: "Python 3.11+",
    badge: "Bêta",
    cmd: "pip install seckypay",
    stable: false,
  },
];

export default function DevSection() {
  return (
    <section
      id="dev"
      className="px-5 md:px-6 py-16 md:py-24 bg-secky-blue-900 text-white relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-dark-grid opacity-70 pointer-events-none" />
      <div className="absolute -top-24 right-1/4 w-[420px] h-[420px] rounded-full bg-secky-cyan-400/15 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-secky-cyan-400 mb-5">
                <Code2 size={13} /> Developer Experience
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight">
                Conçu pour les équipes techniques.
              </h2>
              <p className="mt-4 text-white/70 leading-relaxed">
                Documentation claire, environnements séparés, erreurs normalisées et outils pensés pour réduire le temps d&apos;intégration.
              </p>
            </Reveal>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {POINTS.map((p, i) => (
                <Reveal key={p.title} delay={i * 70}>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 h-full">
                    <div className="w-9 h-9 rounded-lg bg-secky-blue-600/25 border border-secky-cyan-400/30 flex items-center justify-center mb-3">
                      <p.icon size={17} className="text-secky-cyan-400" />
                    </div>
                    <h3 className="text-sm font-bold text-white">{p.title}</h3>
                    <p className="mt-1.5 text-xs text-white/65 leading-relaxed">{p.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={280}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/aide"
                  className="inline-flex items-center gap-2 bg-white text-secky-blue-900 hover:bg-secky-blue-50 px-5 py-3 rounded-xl font-semibold text-sm transition-colors"
                >
                  Explorer la documentation <ArrowRight size={15} />
                </Link>
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-2 border border-white/25 text-white hover:bg-white/10 px-5 py-3 rounded-xl font-semibold text-sm transition-colors"
                >
                  Ouvrir la Sandbox
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={100}>
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 md:p-6">
                {/* Image développeur */}
                <div className="relative h-44 md:h-52 rounded-2xl overflow-hidden border border-white/10 mb-5">
                  <img
                    src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=900&auto=format&fit=crop"
                    alt="Espace développeur SeckyPay"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08142B]/90 via-[#08142B]/30 to-transparent" />
                  <div className="absolute left-4 bottom-3 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-secky-blue-600 px-3 py-1 text-[10px] font-bold text-white">
                      <Terminal size={12} /> Sandbox prête en 5 min
                    </span>
                    <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur border border-white/20 px-3 py-1 text-[10px] font-semibold text-white/80">
                      API REST · Webhooks · Logs
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 mb-4">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-secky-cyan-400">
                      Intégrations &amp; Starters
                    </div>
                    <h3 className="text-lg font-bold mt-1">
                      Un écosystème progressif
                    </h3>
                  </div>
                  <span className="text-[11px] px-2.5 py-1 rounded-full bg-white/10 text-white/75 border border-white/15 whitespace-nowrap">
                    Roadmap SDK
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {INTEGRATIONS.map((item, i) => (
                    <Reveal key={item.name} delay={i * 70}>
                      <SpotlightCard className="!bg-[#0A193B] !border-white/10 p-4 h-full">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-sm font-bold text-white">
                              {item.name}
                            </div>
                            <div className="text-[11px] text-white/50 mt-0.5">
                              {item.lang}
                            </div>
                          </div>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${
                              item.stable
                                ? "bg-emerald-500/15 text-emerald-300 border-emerald-400/25"
                                : "bg-amber-500/15 text-amber-300 border-amber-400/25"
                            }`}
                          >
                            {item.badge}
                          </span>
                        </div>
                        <div className="mt-4 rounded-lg bg-[#060F22] border border-white/10 px-3 py-2 font-mono text-xs text-secky-cyan-400 flex items-center gap-2 overflow-x-auto">
                          <Terminal size={13} className="text-white/40 flex-shrink-0" />
                          <span className="whitespace-nowrap">{item.cmd}</span>
                        </div>
                      </SpotlightCard>
                    </Reveal>
                  ))}
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-2 text-xs text-white/55">
                  <span className="flex items-center gap-1.5">
                    <Layers size={14} className="text-secky-cyan-400" />
                    API REST native disponible dès la Sandbox
                  </span>
                  <Link
                    href="/aide"
                    className="text-secky-cyan-400 hover:underline font-semibold"
                  >
                    Voir les endpoints →
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
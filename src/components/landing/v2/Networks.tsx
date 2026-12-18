import { MapPin, Globe2, Clock, CheckCircle2, ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

const COUNTRIES_BF_PHASE2 = [
  { flag: "🇧🇫", name: "Burkina Faso", status: "Lancement", active: true },
  { flag: "🇨🇮", name: "Côte d'Ivoire", status: "Phase 2 · 2027+", active: false },
  { flag: "🇸🇳", name: "Sénégal", status: "Phase 2 · 2027+", active: false },
  { flag: "🇲🇱", name: "Mali", status: "Phase 2 · 2027+", active: false },
  { flag: "🇳🇪", name: "Niger", status: "Phase 2 · 2027+", active: false },
  { flag: "🇧🇯", name: "Bénin", status: "Phase 2 · 2027+", active: false },
  { flag: "🇹🇬", name: "Togo", status: "Phase 2 · 2027+", active: false },
  { flag: "🇬🇭", name: "Ghana", status: "Exploration", active: false },
];

const BF_OPERATORS = [
  { name: "Orange Money", note: "Intégration prioritaire · BF", badge: "BF" },
  { name: "Moov Money", note: "Intégration prioritaire · BF", badge: "BF" },
  { name: "Telecel Money", note: "Contractualisation en cours", badge: "En cours" },
  { name: "Wave", note: "Bientôt · Prévu en 2027", badge: "2027" },
];

export default function Networks() {
  return (
    <section id="couverture" className="px-5 md:px-6 py-16 md:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Texte + pays */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-secky-blue-100 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-secky-blue-600 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-secky-blue-600" />
                Stratégie d&apos;expansion
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secky-blue-900 tracking-tight leading-tight">
                Un ancrage burkinabè.{" "}
                <span className="pill-highlight">Une expansion maîtrisée.</span>
              </h2>
              <p className="mt-4 text-ink/70 leading-relaxed text-base">
                Nous construisons d&apos;abord une base solide au Burkina Faso, avec des réseaux validés un par un.
                L&apos;extension UEMOA et l&apos;ouverture à de nouveaux opérateurs suivront un calendrier contractuel strict.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {BF_OPERATORS.map((op) => (
                  <div
                    key={op.name}
                    className="flex items-center justify-between rounded-xl border border-secky-blue-100 bg-white px-3.5 py-2.5"
                  >
                    <div>
                      <div className="text-sm font-bold text-secky-blue-900">{op.name}</div>
                      <div className="text-[11px] text-ink/55">{op.note}</div>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                        op.badge === "2027"
                          ? "bg-amber-50 text-status-warning border border-amber-200/60"
                          : op.badge === "En cours"
                          ? "bg-secky-blue-50 text-secky-blue-800 border border-secky-blue-100"
                          : "bg-emerald-50 text-status-success border border-emerald-200/60"
                      }`}
                    >
                      {op.badge}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-6">
                <div className="text-[10px] font-bold uppercase tracking-widest text-ink/45 mb-2.5">
                  Pays &amp; feuille de route régionale
                </div>
                <div className="flex flex-wrap gap-2">
                  {COUNTRIES_BF_PHASE2.map((c) => (
                    <span
                      key={c.name}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold border ${
                        c.active
                          ? "bg-secky-blue-600 text-white border-secky-blue-600 shadow-sm shadow-secky-blue-600/25"
                          : "bg-white text-ink/70 border-secky-blue-100"
                      }`}
                    >
                      <span>{c.flag}</span>
                      <span>{c.name}</span>
                      <span className={c.active ? "text-white/80 text-[10px]" : "text-ink/40 text-[10px]"}>
                        · {c.status}
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Carte Afrique stylisée SVG */}
          <div className="lg:col-span-6">
            <Reveal delay={120}>
              <div className="relative rounded-3xl border border-secky-blue-100 bg-white p-5 md:p-7 shadow-[0_24px_60px_-30px_rgba(11,31,90,0.25)] overflow-hidden">
                <div className="absolute inset-0 bg-tech-grid opacity-50 pointer-events-none" />
                <div className="relative flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-secky-blue-900">
                    <Globe2 size={16} className="text-secky-blue-600" />
                    Hub Burkina Faso · Ouagadougou
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-secky-blue-50 border border-secky-blue-100 text-secky-blue-800">
                    Expansion 2027+
                  </span>
                </div>

                <div className="relative">
                  <svg viewBox="0 0 420 470" className="w-full h-auto" role="img" aria-label="Carte Afrique avec Burkina Faso en surbrillance">
                    <defs>
                      <linearGradient id="bfGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#0049F5" />
                        <stop offset="100%" stopColor="#00C2FD" />
                      </linearGradient>
                      <radialGradient id="bfGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#00C2FD" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#00C2FD" stopOpacity="0" />
                      </radialGradient>
                    </defs>

                    {/* Continent Afrique stylisé */}
                    <path
                      d="M148 42 L205 30 L248 42 L282 40 L305 58 L322 85 L320 118 L338 140 L355 165 L368 205 L372 245 L356 285 L330 320 L312 358 L288 398 L262 432 L238 452 L218 448 L204 420 L190 386 L172 350 L152 310 L132 272 L112 235 L96 198 L84 165 L78 130 L88 98 L102 72 L122 55 Z"
                      fill="#EEF3FB"
                      stroke="#DAE3F3"
                      strokeWidth="2"
                    />

                    {/* Pays UEMOA / voisins en pointillés */}
                    <circle cx="122" cy="185" r="4" fill="#193F92" opacity="0.45" />
                    <circle cx="105" cy="168" r="4" fill="#193F92" opacity="0.45" />
                    <circle cx="132" cy="148" r="4" fill="#193F92" opacity="0.45" />
                    <circle cx="152" cy="158" r="4" fill="#193F92" opacity="0.45" />
                    <circle cx="168" cy="182" r="4" fill="#193F92" opacity="0.45" />
                    <circle cx="112" cy="205" r="4" fill="#193F92" opacity="0.45" />
                    <circle cx="145" cy="220" r="4" fill="#193F92" opacity="0.45" />

                    {/* Lignes d'expansion depuis Burkina */}
                    <g stroke="#00C2FD" strokeWidth="1.5" strokeDasharray="4 5" opacity="0.65">
                      <line x1="146" y1="196" x2="105" y2="168" />
                      <line x1="146" y1="196" x2="122" y2="185" />
                      <line x1="146" y1="196" x2="132" y2="148" />
                      <line x1="146" y1="196" x2="152" y2="158" />
                      <line x1="146" y1="196" x2="168" y2="182" />
                      <line x1="146" y1="196" x2="112" y2="205" />
                      <line x1="146" y1="196" x2="145" y2="220" />
                    </g>

                    {/* Halo Burkina */}
                    <circle cx="146" cy="196" r="42" fill="url(#bfGlow)" />

                    {/* Point Burkina Faso + anneaux pulsants */}
                    <circle cx="146" cy="196" r="18" fill="none" stroke="#0049F5" strokeWidth="1.5" opacity="0.35" className="animate-ping-slow" />
                    <circle cx="146" cy="196" r="12" fill="none" stroke="#00C2FD" strokeWidth="2" opacity="0.65" />
                    <circle cx="146" cy="196" r="7.5" fill="url(#bfGrad)" stroke="#FFFFFF" strokeWidth="2.5" />

                    {/* Label Burkina */}
                    <g transform="translate(160, 174)">
                      <rect x="0" y="0" width="132" height="42" rx="10" fill="#0B1F5A" opacity="0.95" />
                      <text x="12" y="17" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="sans-serif">
                        BURKINA FASO
                      </text>
                      <text x="12" y="32" fill="#00C2FD" fontSize="9.5" fontFamily="monospace">
                        LIVE · XOF · 2026
                      </text>
                    </g>
                  </svg>

                  {/* Légende en bas de carte */}
                  <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px]">
                    <div className="rounded-xl border border-secky-blue-100 bg-secky-blue-50/70 p-2.5">
                      <div className="font-bold text-secky-blue-900">Hub BF</div>
                      <div className="text-ink/55 mt-0.5">Lancement opérationnel</div>
                    </div>
                    <div className="rounded-xl border border-secky-blue-100 bg-white p-2.5">
                      <div className="font-bold text-secky-blue-900">Wave</div>
                      <div className="text-ink/55 mt-0.5 flex items-center gap-1">
                        <Clock size={11} /> Prévu 2027
                      </div>
                    </div>
                    <div className="rounded-xl border border-secky-blue-100 bg-white p-2.5 col-span-2 sm:col-span-1">
                      <div className="font-bold text-secky-blue-900">UEMOA</div>
                      <div className="text-ink/55 mt-0.5">Déploiement progressif</div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={200}>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 rounded-2xl border border-secky-blue-100 bg-white px-5 py-4">
            <p className="text-xs text-ink/60 flex items-center gap-2">
              <CheckCircle2 size={15} className="text-secky-blue-600 flex-shrink-0" />
              Chaque réseau est activé uniquement après contrat signé, accès technique, tests et validation opérationnelle.
            </p>
            <a
              href="#roadmap"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-secky-blue-600 hover:text-secky-blue-800 whitespace-nowrap"
            >
              Voir la roadmap publique <ArrowUpRight size={14} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
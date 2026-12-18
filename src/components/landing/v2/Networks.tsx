import { Globe2, Clock, CheckCircle2, ArrowUpRight, MapPin } from "lucide-react";
import { Reveal } from "./Reveal";

const OPERATORS = [
  {
    name: "Orange Money",
    logo: "/logos/operators/logo_orange.jpg",
    status: "Intégré · Live BF",
    live: true,
    note: "Encaissement & décaissement opérationnels",
  },
  {
    name: "Moov Money",
    logo: "/logos/operators/logo_moov.png",
    status: "Intégré · Live BF",
    live: true,
    note: "Encaissement & décaissement opérationnels",
  },
  {
    name: "Telecel Money",
    logo: "/logos/operators/logo_telecel.jpg",
    status: "Intégré · Live BF",
    live: true,
    note: "Encaissement & décaissement opérationnels",
  },
  {
    name: "Wave",
    logo: "/logos/operators/logo_wave.png",
    status: "Prévu · 2027",
    live: false,
    note: "Ouverture planifiée après validation",
  },
];

const COUNTRIES = [
  { flag: "🇧🇫", name: "Burkina Faso", status: "Live", active: true },
  { flag: "🇨🇮", name: "Côte d'Ivoire", status: "Phase 2 · 2027+", active: false },
  { flag: "🇸🇳", name: "Sénégal", status: "Phase 2 · 2027+", active: false },
  { flag: "🇲🇱", name: "Mali", status: "Phase 2 · 2027+", active: false },
  { flag: "🇳🇪", name: "Niger", status: "Phase 2 · 2027+", active: false },
  { flag: "🇧🇯", name: "Bénin", status: "Phase 2 · 2027+", active: false },
  { flag: "🇹🇬", name: "Togo", status: "Phase 2 · 2027+", active: false },
  { flag: "🇬🇭", name: "Ghana", status: "Exploration", active: false },
];

export default function Networks() {
  return (
    <section id="couverture" className="px-5 md:px-6 py-16 md:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Colonne gauche */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-secky-blue-100 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-secky-blue-600 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-secky-blue-600" />
                Couverture &amp; Expansion
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secky-blue-900 tracking-tight leading-tight">
                Un ancrage burkinabè.{" "}
                <span className="pill-highlight">Une expansion maîtrisée.</span>
              </h2>
              <p className="mt-4 text-ink/70 leading-relaxed text-base">
                Orange Money, Moov Money et Telecel Money sont intégrés et opérationnels au Burkina Faso.
                Wave arrive en 2027, suivi du déploiement progressif UEMOA.
              </p>
            </Reveal>

            {/* Cartes opérateurs avec logos */}
            <Reveal delay={100}>
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {OPERATORS.map((op) => (
                  <div
                    key={op.name}
                    className={`rounded-2xl border p-4 bg-white flex flex-col gap-3 transition-all hover:shadow-md ${
                      op.live
                        ? "border-secky-blue-100 hover:border-secky-blue-600/30"
                        : "border-amber-200/70 bg-amber-50/20"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="h-12 w-28 rounded-xl bg-white border border-secky-blue-100/80 flex items-center justify-center px-2 overflow-hidden">
                        <img
                          src={op.logo}
                          alt={op.name}
                          className="max-h-10 max-w-full object-contain"
                        />
                      </div>
                      <span
                        className={`inline-flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1 rounded-full border ${
                          op.live
                            ? "bg-emerald-50 text-status-success border-emerald-200/60"
                            : "bg-amber-50 text-status-warning border-amber-200/60"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            op.live ? "bg-status-success" : "bg-status-warning"
                          }`}
                        />
                        {op.status}
                      </span>
                    </div>
                    <div>
                      <div className="text-sm font-bold text-secky-blue-900">
                        {op.name}
                      </div>
                      <div className="text-[11px] text-ink/55 mt-0.5">{op.note}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Pays */}
            <Reveal delay={180}>
              <div className="mt-6">
                <div className="text-[10px] font-bold uppercase tracking-widest text-ink/45 mb-2.5">
                  Feuille de route régionale
                </div>
                <div className="flex flex-wrap gap-2">
                  {COUNTRIES.map((c) => (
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
                      <span
                        className={
                          c.active
                            ? "text-white/80 text-[10px]"
                            : "text-ink/40 text-[10px]"
                        }
                      >
                        · {c.status}
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Colonne droite : Vraie carte d'Afrique */}
          <div className="lg:col-span-6">
            <Reveal delay={120}>
              <div className="relative rounded-3xl border border-secky-blue-100 bg-white p-5 md:p-7 shadow-[0_24px_60px_-30px_rgba(11,31,90,0.25)] overflow-hidden">
                <div className="absolute inset-0 bg-tech-grid opacity-50 pointer-events-none" />

                <div className="relative flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-secky-blue-900">
                    <Globe2 size={16} className="text-secky-blue-600" />
                    Hub Burkina Faso · Ouagadougou
                  </div>
                  <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-secky-blue-50 border border-secky-blue-100 text-secky-blue-800">
                    Expansion 2027+
                  </span>
                </div>

                <div className="relative">
                  <svg
                    viewBox="0 0 540 590"
                    className="w-full h-auto"
                    role="img"
                    aria-label="Carte réelle du continent africain avec le Burkina Faso en surbrillance"
                  >
                    <defs>
                      <linearGradient id="africaFill" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#F4F8FF" />
                        <stop offset="100%" stopColor="#E2ECFA" />
                      </linearGradient>
                      <linearGradient id="bfGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#0049F5" />
                        <stop offset="100%" stopColor="#00C2FD" />
                      </linearGradient>
                      <radialGradient id="bfGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#00C2FD" stopOpacity="0.42" />
                        <stop offset="100%" stopColor="#00C2FD" stopOpacity="0" />
                      </radialGradient>
                      <filter id="africaShadow" x="-15%" y="-10%" width="130%" height="125%">
                        <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#0B1F5A" floodOpacity="0.10" />
                      </filter>
                    </defs>

                    {/* Contour réel du continent africain */}
                    <path
                      d="M126 74
                         C142 58 172 52 204 54
                         L232 42 L244 58 L236 76
                         L272 74 L322 68 L368 78
                         L404 80 L412 104 L422 132
                         L444 164 L466 196 L482 226
                         L508 252
                         C520 262 526 276 514 290
                         L486 318 L462 344 L438 362
                         L418 390 L404 420
                         L394 452 L376 482 L356 506
                         L338 530 L316 554
                         L294 566
                         C282 570 270 562 264 548
                         L250 522 L238 490 L224 458
                         L206 430 L190 404 L178 374
                         L164 348 L156 322
                         L162 302 L144 296 L126 292
                         L102 284 L82 268 L64 250
                         L50 232 L42 212
                         L30 192 L24 172 L34 154
                         L54 132 L74 114 L96 96 L112 84 Z"
                      fill="url(#africaFill)"
                      stroke="#C6D7F0"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                      filter="url(#africaShadow)"
                    />

                    {/* Madagascar */}
                    <path
                      d="M438 420 L450 406 L458 426 L456 462 L444 492 L432 474 L428 444 Z"
                      fill="url(#africaFill)"
                      stroke="#C6D7F0"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />

                    {/* Lignes internes subtiles (Repères géographiques) */}
                    <g stroke="#CBD9EE" strokeWidth="1" strokeDasharray="3 4" opacity="0.55" fill="none">
                      <path d="M126 74 C150 110 160 150 156 200" />
                      <path d="M236 76 C230 120 220 150 210 190" />
                      <path d="M368 78 C350 120 330 150 300 190" />
                      <path d="M404 80 C390 130 370 170 350 220" />
                      <path d="M156 322 C200 310 240 320 280 340" />
                      <path d="M238 490 C260 460 290 440 320 430" />
                    </g>

                    {/* Liaisons UEMOA depuis Burkina Faso */}
                    <g stroke="#00C2FD" strokeWidth="1.6" strokeDasharray="4 5" opacity="0.7">
                      <line x1="112" y1="230" x2="34" y2="176" />
                      <line x1="112" y1="230" x2="72" y2="212" />
                      <line x1="112" y1="230" x2="136" y2="204" />
                      <line x1="112" y1="230" x2="76" y2="264" />
                      <line x1="112" y1="230" x2="112" y2="258" />
                      <line x1="112" y1="230" x2="124" y2="252" />
                      <line x1="112" y1="230" x2="98" y2="266" />
                    </g>

                    {/* Nœuds UEMOA / voisins */}
                    <g fill="#193F92" opacity="0.55">
                      <circle cx="34" cy="176" r="3.5" />
                      <circle cx="72" cy="212" r="3.5" />
                      <circle cx="136" cy="204" r="3.5" />
                      <circle cx="76" cy="264" r="3.5" />
                      <circle cx="112" cy="258" r="3.5" />
                      <circle cx="124" cy="252" r="3.5" />
                      <circle cx="98" cy="266" r="3.5" />
                    </g>

                    {/* Halo Burkina */}
                    <circle cx="112" cy="230" r="46" fill="url(#bfGlow)" />

                    {/* Anneaux pulsants */}
                    <circle
                      cx="112"
                      cy="230"
                      r="20"
                      fill="none"
                      stroke="#0049F5"
                      strokeWidth="1.5"
                      opacity="0.35"
                      className="animate-ping-slow"
                    />
                    <circle
                      cx="112"
                      cy="230"
                      r="13"
                      fill="none"
                      stroke="#00C2FD"
                      strokeWidth="2"
                      opacity="0.7"
                    />

                    {/* Polygone Burkina Faso surligné */}
                    <path
                      d="M98 222 L114 216 L128 222 L132 234 L120 244 L102 242 L93 233 Z"
                      fill="url(#bfGrad)"
                      stroke="#FFFFFF"
                      strokeWidth="2.2"
                      strokeLinejoin="round"
                    />
                    <circle cx="112" cy="230" r="4.5" fill="#FFFFFF" />

                    {/* Label Burkina */}
                    <g transform="translate(150, 198)">
                      <rect
                        x="0"
                        y="0"
                        width="156"
                        height="46"
                        rx="11"
                        fill="#0B1F5A"
                        opacity="0.96"
                      />
                      <circle cx="16" cy="23" r="4" fill="#12A150" />
                      <text
                        x="27"
                        y="19"
                        fill="#FFFFFF"
                        fontSize="11.5"
                        fontWeight="700"
                        fontFamily="sans-serif"
                      >
                        BURKINA FASO
                      </text>
                      <text
                        x="27"
                        y="34"
                        fill="#00C2FD"
                        fontSize="9.5"
                        fontFamily="monospace"
                      >
                        3 RÉSEAUX · LIVE · XOF
                      </text>
                    </g>

                    {/* Label Wave */}
                    <g transform="translate(318, 300)">
                      <rect
                        x="0"
                        y="0"
                        width="88"
                        height="28"
                        rx="8"
                        fill="#FFFFFF"
                        stroke="#F5A400"
                        strokeOpacity="0.4"
                      />
                      <text
                        x="10"
                        y="18"
                        fill="#9A6700"
                        fontSize="10"
                        fontWeight="700"
                        fontFamily="sans-serif"
                      >
                        WAVE · 2027
                      </text>
                    </g>
                  </svg>

                  {/* Légende */}
                  <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px]">
                    <div className="rounded-xl border border-secky-blue-100 bg-secky-blue-50/70 p-2.5">
                      <div className="font-bold text-secky-blue-900">Hub BF</div>
                      <div className="text-ink/55 mt-0.5">3 réseaux opérationnels</div>
                    </div>
                    <div className="rounded-xl border border-amber-200/70 bg-amber-50/40 p-2.5">
                      <div className="font-bold text-secky-blue-900">Wave</div>
                      <div className="text-ink/55 mt-0.5 flex items-center gap-1">
                        <Clock size={11} /> Prévu en 2027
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
              Wave et l&apos;expansion UEMOA seront activés progressivement après contractualisation, tests et validation opérationnelle.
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
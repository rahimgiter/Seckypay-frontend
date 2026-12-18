"use client";
import { useEffect, useState } from "react";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { Reveal } from "./Reveal";
import AfricaMap, { type MapView } from "./AfricaMap";
import { COVERAGE, OPERATORS, type CoverageStatus } from "./coverage";

const STATUS_STYLE: Record<CoverageStatus, string> = {
  live: "bg-emerald-50 text-status-success border-emerald-200/70",
  phase2: "bg-secky-blue-50 text-secky-blue-800 border-secky-blue-100",
  explore: "bg-slate-50 text-ink/60 border-slate-200",
};

const VIEWS: { id: MapView; label: string; short: string }[] = [
  { id: "africa", label: "Afrique", short: "Afrique" },
  { id: "west", label: "Afrique de l'Ouest", short: "UEMOA" },
];

export default function Networks() {
  const [view, setView] = useState<MapView>("africa");
  const [selected, setSelected] = useState("BF");
  const [hovered, setHovered] = useState<string | null>(null);
  const active = hovered ?? selected;

  // Sur mobile, cadrer par défaut sur l'Afrique de l'Ouest (zones utiles)
  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches) {
      setView("west");
    }
  }, []);

  return (
    <section
      id="couverture"
      className="scroll-mt-24 px-4 sm:px-5 md:px-6 py-14 sm:py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="grid lg:grid-cols-12 gap-4 md:gap-6 lg:gap-12 items-end">
            <h2 className="lg:col-span-7 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-secky-blue-900 tracking-tight leading-[1.1]">
              Un ancrage burkinabè.
              <br />
              Une expansion maîtrisée.
            </h2>
            <p className="lg:col-span-5 text-[13px] sm:text-sm md:text-base text-ink/70 leading-relaxed max-w-lg">
              Nous construisons d&apos;abord une base solide au Burkina Faso, avec des réseaux validés un par un.
              L&apos;extension UEMOA et l&apos;ouverture à de nouveaux opérateurs suivront un calendrier contractuel strict.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 sm:mt-10 md:mt-12 grid lg:grid-cols-12 gap-4 sm:gap-5 md:gap-6">
          {/* Carte */}
          <Reveal delay={80} className="lg:col-span-6">
            <div className="h-full rounded-2xl sm:rounded-3xl border border-secky-blue-100 bg-white p-2.5 sm:p-4 md:p-5 shadow-[0_24px_60px_-34px_rgba(11,31,90,0.28)]">
              <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 px-1.5 sm:px-2 pb-3 sm:pb-4">
                <div className="min-w-0">
                  <div className="text-[13px] sm:text-sm font-semibold text-secky-blue-900">
                    Couverture géographique
                  </div>
                  <div className="text-[11px] sm:text-xs text-ink/55 mt-0.5">
                    Touchez ou survolez un pays
                  </div>
                </div>
                <div
                  role="group"
                  aria-label="Cadrage de la carte"
                  className="inline-flex rounded-lg sm:rounded-xl border border-secky-blue-100 bg-secky-blue-50 p-0.5 sm:p-1"
                >
                  {VIEWS.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      aria-pressed={view === v.id}
                      onClick={() => setView(v.id)}
                      className={`rounded-md sm:rounded-lg px-3 py-2.5 sm:px-3 sm:py-1.5 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-secky-blue-600 ${
                        view === v.id
                          ? "bg-white text-secky-blue-900 shadow-sm"
                          : "text-ink/60 hover:text-secky-blue-900"
                      }`}
                    >
                      <span className="hidden sm:inline">{v.label}</span>
                      <span className="sm:hidden">{v.short}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-hidden rounded-xl sm:rounded-2xl border border-secky-blue-100 bg-[#F4F8FF]">
                <AfricaMap
                  coverage={COVERAGE}
                  view={view}
                  active={active}
                  selected={selected}
                  onHover={setHovered}
                  onSelect={setSelected}
                />
              </div>

              <ul className="mt-3 sm:mt-4 px-1 sm:px-0 flex flex-wrap gap-x-3 sm:gap-x-5 gap-y-1.5 sm:gap-y-2 text-[11px] sm:text-xs text-ink/70">
                <li className="flex items-center gap-1.5 sm:gap-2">
                  <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-sm bg-[#0049F5]" /> Live
                </li>
                <li className="flex items-center gap-1.5 sm:gap-2">
                  <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-sm bg-[#C7D8FF]" /> Phase 2 · 2027+
                </li>
                <li className="flex items-center gap-1.5 sm:gap-2">
                  <span
                    className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-sm border border-[#B7C7E4]"
                    style={{ backgroundImage: "repeating-linear-gradient(45deg,#B7C7E4 0 1px,#EEF3FB 1px 4px)" }}
                  />
                  Exploration
                </li>
                <li className="flex items-center gap-1.5 sm:gap-2">
                  <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-sm bg-[#E3EAF5]" /> Hors périmètre
                </li>
              </ul>
            </div>
          </Reveal>

          {/* Réseaux + roadmap */}
          <div className="lg:col-span-6 flex flex-col gap-4 sm:gap-5 md:gap-6">
            <Reveal delay={140}>
              <div className="rounded-2xl sm:rounded-3xl border border-secky-blue-100 bg-white overflow-hidden">
                <div className="flex items-baseline justify-between px-3.5 sm:px-5 pt-3.5 sm:pt-5 pb-2.5 sm:pb-3">
                  <h3 className="text-[13px] sm:text-sm font-semibold text-secky-blue-900">
                    Réseaux de paiement
                  </h3>
                  <span className="text-[11px] sm:text-xs text-ink/55">Burkina Faso · XOF</span>
                </div>
                <ul className="divide-y divide-secky-blue-100 border-t border-secky-blue-100">
                  {OPERATORS.map((op) => (
                    <li
                      key={op.name}
                      className="flex items-center gap-3 sm:gap-4 px-3.5 sm:px-5 py-3 sm:py-3.5"
                    >
                      <div className="h-11 w-20 sm:h-12 sm:w-24 shrink-0 rounded-lg border border-secky-blue-100 bg-white flex items-center justify-center p-1 overflow-hidden">
                        <img
                          src={op.logo}
                          alt=""
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-semibold text-secky-blue-900">
                          {op.name}
                        </div>
                        <div className="hidden sm:block text-xs text-ink/55 truncate mt-0.5">
                          {op.note}
                        </div>
                      </div>
                      <span
                        className={`shrink-0 inline-flex items-center gap-1 sm:gap-1.5 rounded-full border px-2 sm:px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-semibold ${
                          op.live
                            ? "bg-emerald-50 text-status-success border-emerald-200/70"
                            : "bg-amber-50 text-status-warning border-amber-200/70"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            op.live ? "bg-status-success" : "bg-status-warning"
                          }`}
                        />
                        {op.status}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={200} className="flex-1">
              <div className="h-full rounded-2xl sm:rounded-3xl border border-secky-blue-100 bg-white overflow-hidden">
                <div className="px-3.5 sm:px-5 pt-3.5 sm:pt-5 pb-2.5 sm:pb-3">
                  <h3 className="text-[13px] sm:text-sm font-semibold text-secky-blue-900">
                    Feuille de route régionale
                  </h3>
                </div>
                <ul className="border-t border-secky-blue-100 divide-y divide-secky-blue-100">
                  {COVERAGE.map((c) => {
                    const isSel = c.code === selected;
                    return (
                      <li key={c.code}>
                        <button
                          type="button"
                          aria-expanded={isSel}
                          onClick={() => setSelected(c.code)}
                          onMouseEnter={() => setHovered(c.code)}
                          onMouseLeave={() => setHovered(null)}
                          onFocus={() => setHovered(c.code)}
                          onBlur={() => setHovered(null)}
                          className={`w-full text-left px-3.5 sm:px-5 py-3 sm:py-3 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secky-blue-600 ${
                            isSel ? "bg-secky-blue-50/70" : "hover:bg-secky-blue-50/40"
                          }`}
                        >
                          <div className="flex items-center gap-2.5 sm:gap-3">
                            <span
                              className={`shrink-0 flex h-7 w-8 sm:w-9 items-center justify-center rounded-md text-[10px] sm:text-[11px] font-bold ${
                                c.status === "live"
                                  ? "bg-secky-blue-600 text-white"
                                  : "bg-secky-blue-50 text-secky-blue-800 border border-secky-blue-100"
                              }`}
                            >
                              {c.code}
                            </span>
                            <span className="flex-1 min-w-0 text-[13px] sm:text-sm font-semibold text-secky-blue-900 truncate">
                              {c.name}
                            </span>
                            <span
                              className={`shrink-0 rounded-full border px-2 sm:px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold ${STATUS_STYLE[c.status]}`}
                            >
                              {c.statusLabel}
                            </span>
                          </div>
                          {isSel && (
                            <p className="mt-2 pl-10 sm:pl-12 text-[11px] sm:text-xs leading-relaxed text-ink/65">
                              <span className="font-semibold text-secky-blue-900">
                                Hub : {c.hub}.
                              </span>{" "}
                              {c.note}
                            </p>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={200}>
          <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 sm:gap-3 rounded-2xl border border-secky-blue-100 bg-white px-3.5 sm:px-5 py-3 sm:py-4">
            <p className="flex items-start gap-2 sm:gap-2.5 text-[12px] sm:text-sm text-ink/65">
              <ShieldCheck size={16} className="mt-0.5 shrink-0 text-secky-blue-600 sm:hidden" />
              <ShieldCheck size={18} className="mt-0.5 shrink-0 text-secky-blue-600 hidden sm:block" />
              Chaque nouveau réseau et chaque nouveau pays est activé après contractualisation, tests et validation opérationnelle.
            </p>
            <a
              href="#roadmap"
              className="inline-flex items-center gap-1.5 whitespace-nowrap text-[12px] sm:text-sm font-semibold text-secky-blue-600 hover:text-secky-blue-800"
            >
              Voir la roadmap
              <ArrowUpRight size={14} className="sm:hidden" />
              <ArrowUpRight size={15} className="hidden sm:inline" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
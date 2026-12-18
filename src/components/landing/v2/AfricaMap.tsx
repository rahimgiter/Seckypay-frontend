"use client";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  AFRICA_COUNTRIES,
  CITIES,
  GRATICULE,
  MAP_H,
  MAP_W,
  WEST_AFRICA_VIEW,
} from "./africaGeo";
import type { Coverage } from "./coverage";

export type MapView = "africa" | "west";

type Props = {
  coverage: Coverage[];
  view: MapView;
  active: string | null;
  selected: string;
  onHover: (code: string | null) => void;
  onSelect: (code: string) => void;
};

const FULL_VIEW = [0, 0, MAP_W, MAP_H];
const WEST_VIEW = [...WEST_AFRICA_VIEW];
const REF_PX_DESKTOP = 560;
const REF_PX_MOBILE = 320;

const WEST_LABELS: Record<string, "centroid" | { dx: number; dy: number; anchor: "start" | "middle" | "end" }> = {
  ML: "centroid",
  NE: "centroid",
  SN: "centroid",
  CI: "centroid",
  GH: { dx: -7, dy: 20, anchor: "end" },
  TG: { dx: 0,  dy: 20, anchor: "middle" },
  BJ: { dx: 7,  dy: 20, anchor: "start" },
};

const FILL = {
  neutral: "#E3EAF5",
  phase2: "#C7D8FF",
  phase2Active: "#9FBDFF",
};

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const on = () => setIsMobile(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return isMobile;
}

function arc(x1: number, y1: number, x2: number, y2: number) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  let px = -dy / len;
  let py = dx / len;
  if (py > 0) { px = -px; py = -py; }
  const k = len * 0.22;
  return `M${x1} ${y1} Q${(mx + px * k).toFixed(1)} ${(my + py * k).toFixed(1)} ${x2} ${y2}`;
}

export default function AfricaMap({ coverage, view, active, selected, onHover, onSelect }: Props) {
  const uid = useId().replace(/:/g, "");
  const reduced = usePrefersReducedMotion();
  const isMobile = useIsMobile();
  const refPx = isMobile ? REF_PX_MOBILE : REF_PX_DESKTOP;
  const target = view === "west" ? WEST_VIEW : FULL_VIEW;

  const [vb, setVb] = useState<number[]>(target);
  const vbRef = useRef<number[]>(target);
  useEffect(() => {
    if (reduced) { vbRef.current = target; setVb(target); return; }
    const from = vbRef.current;
    const start = performance.now();
    const dur = isMobile ? 500 : 700;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      const cur = from.map((f, i) => f + (target[i] - f) * e);
      vbRef.current = cur;
      setVb(cur);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, reduced]);

  const u = vb[2] / refPx;
  const byId = useMemo(() => new Map(coverage.map((c) => [c.id, c])), [coverage]);
  const bf = CITIES.BF;

  const ordered = useMemo(() => {
    const rank = (id: string) => {
      const c = byId.get(id);
      if (!c) return 0;
      if (c.code === active) return 3;
      return c.status === "live" ? 2 : 1;
    };
    return [...AFRICA_COUNTRIES].sort((a, b) => rank(a.id) - rank(b.id));
  }, [byId, active]);

  const centroids = useMemo(() => {
    const m: Record<string, { x: number; y: number }> = {};
    for (const c of coverage) {
      const g = AFRICA_COUNTRIES.find((a) => a.id === c.id);
      if (g) m[c.code] = { x: g.cx, y: g.cy };
    }
    return m;
  }, [coverage]);

  const fillFor = (id: string) => {
    const c = byId.get(id);
    if (!c) return FILL.neutral;
    if (c.status === "live") return `url(#${uid}-live)`;
    if (c.status === "explore") return `url(#${uid}-hatch)`;
    return c.code === active ? FILL.phase2Active : FILL.phase2;
  };

  const halo = {
    stroke: "#F4F8FF",
    strokeWidth: 3.2 * u,
    paintOrder: "stroke" as const,
    strokeLinejoin: "round" as const,
  };

  // Dimensions adaptatives pour le callout Burkina
  const calloutW = (isMobile ? 112 : 132) * u;
  const calloutH = (isMobile ? 34 : 38) * u;
  const calloutX = bf.x - calloutW / 2;
  const calloutY = bf.y - (isMobile ? 72 : 78) * u;
  const calloutFontBig = (isMobile ? 11 : 12) * u;
  const calloutFontSm = (isMobile ? 9 : 10) * u;

  return (
    <svg
      viewBox={vb.map((n) => n.toFixed(2)).join(" ")}
      className="block w-full h-auto select-none touch-manipulation"
      style={{ touchAction: "manipulation" }}
      role="group"
      aria-label="Carte de l'Afrique : couverture SeckyPay, du Burkina Faso à l'extension régionale"
    >
      <defs>
        <linearGradient id={`${uid}-live`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0049F5" />
          <stop offset="100%" stopColor="#0A7BFF" />
        </linearGradient>
        <pattern id={`${uid}-hatch`} width={5 * u} height={5 * u} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width={5 * u} height={5 * u} fill="#EEF3FB" />
          <line x1="0" y1="0" x2="0" y2={5 * u} stroke="#B7C7E4" strokeWidth={1.4 * u} />
        </pattern>
      </defs>

      <rect x={vb[0] - 400} y={vb[1] - 400} width={vb[2] + 800} height={vb[3] + 800} fill="#F4F8FF" />
      <path d={GRATICULE} fill="none" stroke="#DCE6F6" strokeWidth={1} vectorEffect="non-scaling-stroke" />

      <g>
        {ordered.map((c) => {
          const cov = byId.get(c.id);
          const isActive = !!cov && cov.code === active;
          const common = {
            d: c.d,
            fill: fillFor(c.id),
            stroke: isActive ? "#0B1F5A" : "#FFFFFF",
            strokeWidth: isActive ? 1.8 : 1,
            strokeLinejoin: "round" as const,
            vectorEffect: "non-scaling-stroke" as const,
          };
          if (!cov) return <path key={c.id} {...common} aria-hidden="true" />;
          return (
            <path
              key={c.id}
              {...common}
              role="button"
              tabIndex={0}
              aria-label={`${cov.name} : ${cov.statusLabel}`}
              aria-pressed={cov.code === selected}
              className="cursor-pointer outline-none transition-[fill] duration-200"
              onMouseEnter={() => onHover(cov.code)}
              onMouseLeave={() => onHover(null)}
              onFocus={() => onHover(cov.code)}
              onBlur={() => onHover(null)}
              onClick={() => onSelect(cov.code)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelect(cov.code); }
              }}
            />
          );
        })}
      </g>

      <g fill="none" pointerEvents="none">
        {coverage
          .filter((c) => c.code !== "BF")
          .map((c) => {
            const city = CITIES[c.code];
            if (!city) return null;
            const on = c.code === active;
            return (
              <path
                key={c.code}
                d={arc(bf.x, bf.y, city.x, city.y)}
                stroke="#0049F5"
                strokeOpacity={on ? 0.9 : 0.4}
                strokeWidth={on ? 1.8 : 1.2}
                strokeDasharray={on ? undefined : "2 5"}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
      </g>

      <g pointerEvents="none">
        {coverage
          .filter((c) => c.code !== "BF")
          .map((c) => {
            const city = CITIES[c.code];
            if (!city) return null;
            const on = c.code === active;
            return (
              <circle
                key={c.code}
                cx={city.x}
                cy={city.y}
                r={(on ? 4.6 : 3.4) * u}
                fill={on ? "#0B1F5A" : "#FFFFFF"}
                stroke="#0B1F5A"
                strokeWidth={1.6 * u}
              />
            );
          })}
      </g>

      <g pointerEvents="none" fontSize={11 * u} fontWeight={600} fill="#0B1F5A">
        {coverage
          .filter((c) => c.code !== "BF")
          .map((c) => {
            const city = CITIES[c.code];
            if (!city) return null;
            if (view === "west") {
              const spec = WEST_LABELS[c.code];
              if (!spec) return null;
              if (spec === "centroid") {
                const p = centroids[c.code];
                return (
                  <text key={c.code} x={p.x} y={p.y} textAnchor="middle" {...halo}>
                    {c.name}
                  </text>
                );
              }
              return (
                <text key={c.code} x={city.x + spec.dx * u} y={city.y + spec.dy * u} textAnchor={spec.anchor} {...halo}>
                  {c.name}
                </text>
              );
            }
            if (c.code !== active) return null;
            return (
              <text key={c.code} x={city.x + 9 * u} y={city.y + 4 * u} {...halo}>
                {c.name}
              </text>
            );
          })}
      </g>

      <g pointerEvents="none">
        <circle cx={bf.x} cy={bf.y} r={14 * u} fill="#0049F5" opacity={0.14}>
          {!reduced && (
            <>
              <animate attributeName="r" values={`${9 * u};${22 * u};${9 * u}`} dur="3.2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.28;0;0.28" dur="3.2s" repeatCount="indefinite" />
            </>
          )}
        </circle>
        <circle cx={bf.x} cy={bf.y} r={5.2 * u} fill="#FFFFFF" stroke="#0B1F5A" strokeWidth={2 * u} />

        <line x1={bf.x} y1={bf.y - 6 * u} x2={bf.x} y2={bf.y - (isMobile ? 34 : 40) * u} stroke="#0B1F5A" strokeWidth={1.2 * u} />
        <g transform={`translate(${calloutX} ${calloutY})`}>
          <rect width={calloutW} height={calloutH} rx={8 * u} fill="#0B1F5A" />
          <text x={10 * u} y={14 * u} fontSize={calloutFontBig} fontWeight={700} fill="#FFFFFF">
            Burkina Faso
          </text>
          <text x={10 * u} y={26 * u} fontSize={calloutFontSm} fill="#9ED8FF">
            Hub · Ouagadougou
          </text>
        </g>
      </g>
    </svg>
  );
}
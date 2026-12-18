import { Reveal } from "./Reveal";

const STATS = [
  { k: "1",   label: "API unifiée",   sub: "Un endpoint pour tous les réseaux" },
  { k: "2",   label: "Flux centraux", sub: "Collect et Payout" },
  { k: "0",   label: "Abonnement",    sub: "Commission seule sur transactions éligibles" },
  { k: "XOF", label: "Burkina Faso",  sub: "Marché de lancement" },
];

export default function StatsBar() {
  return (
    <section className="px-5 md:px-6 py-10">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 80}>
            <div className="rounded-2xl border border-secky-blue-100 bg-white p-5 text-center">
              <div className="text-3xl md:text-4xl font-bold text-secky-blue-600">{s.k}</div>
              <div className="mt-1 text-sm font-semibold text-secky-blue-900">{s.label}</div>
              <div className="mt-1 text-xs text-ink/60">{s.sub}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
import { Reveal } from "./Reveal";

const STATS = [
  {
    k: "3",
    label: "Réseaux intégrés BF",
    sub: "Orange Money, Moov Money, Telecel",
  },
  {
    k: "1",
    label: "Pays en opération",
    sub: "Burkina Faso · transactions XOF",
  },
  {
    k: "2027",
    label: "Wave & UEMOA",
    sub: "Extension régionale planifiée",
  },
  {
    k: "0",
    label: "Abonnement",
    sub: "Commission seule sur transactions",
  },
];

export default function StatsBar() {
  return (
    <section className="px-5 md:px-6 py-10">
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 70}>
            <div className="rounded-2xl border border-secky-blue-100 bg-white p-5 md:p-6 relative overflow-hidden group hover:border-secky-blue-600/30 transition-colors">
              <div className="absolute top-0 right-0 w-24 h-24 bg-secky-cyan-400/10 rounded-full blur-2xl group-hover:bg-secky-blue-600/15 transition-colors" />
              <div className="text-3xl md:text-4xl font-bold text-secky-blue-600 tracking-tight">
                {s.k}
              </div>
              <div className="mt-1.5 text-sm font-bold text-secky-blue-900">
                {s.label}
              </div>
              <div className="mt-1 text-xs text-ink/60 leading-relaxed">{s.sub}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
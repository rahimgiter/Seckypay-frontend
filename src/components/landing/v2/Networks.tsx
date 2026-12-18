import { Reveal } from "./Reveal";

const OPS = [
  { n: "Orange Money", s: "/logos/operators/logo_orange.jpg" },
  { n: "Moov Money",   s: "/logos/operators/logo_moov.png" },
  { n: "Wave",         s: "/logos/operators/logo_wave.png" },
  { n: "Telecel",      s: "/logos/operators/logo_telecel.jpg" },
];

export default function Networks() {
  return (
    <section id="reseaux" className="px-5 md:px-6 py-16 md:py-24">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-secky-blue-900">Multi-réseaux. Progressivement.</h2>
            <p className="mt-4 text-ink/70">
              Réseaux pris en charge progressivement et contractuellement au Burkina Faso. Aucun moyen de paiement n&apos;est annoncé disponible sans contrat, accès technique, tests et validation opérationnelle.
            </p>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {OPS.map((o, i) => (
            <Reveal key={o.n} delay={i * 80}>
              <div className="rounded-2xl border border-secky-blue-100 bg-white p-6 flex items-center justify-center h-28 grayscale hover:grayscale-0 transition-all">
                <img src={o.s} alt={o.n} className="max-h-14 max-w-full object-contain" />
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={200}>
          <p className="mt-8 text-center text-xs text-ink/50">
            Disponibilité soumise à contractualisation. D&apos;autres réseaux seront ajoutés selon les accords.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
import { Building2, Rocket } from "lucide-react";
import { Reveal } from "./Reveal";

const PARCOURS = [
  {
    badge: "KYB",
    title: "Entreprise",
    icon: Building2,
    items: [
      "RCCM ou document équivalent, IFU / identifiant fiscal",
      "Identité du représentant légal",
      "Bénéficiaires effectifs selon seuils applicables",
      "Compte de règlement vérifié (titularité)",
      "Origine des fonds si nécessaire",
    ],
  },
  {
    badge: "SANDBOX",
    title: "Startup / développeur",
    icon: Rocket,
    items: [
      "Identité du porteur et pièce officielle",
      "Description du projet, cas d'usage, modèle de revenus",
      "URL, démo ou dépôt du produit",
      "Coordonnées bancaires ou Mobile Money vérifiables",
      "Engagement contractuel personnel",
    ],
    note: "Voie d'examen spécifique, pas une dispense des obligations légales.",
  },
];

export default function KycSection() {
  return (
    <section id="kyc" className="px-5 md:px-6 py-16 md:py-24">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-secky-blue-900">
              Deux parcours, un même niveau d&apos;exigence.
            </h2>
            <p className="mt-4 text-ink/70">
              L&apos;accès sandbox ne vaut pas autorisation de production. Chaque dossier est examiné, tracé et réévalué périodiquement.
            </p>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-5">
          {PARCOURS.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <article className="rounded-2xl border border-secky-blue-100 bg-white p-6 h-full flex flex-col">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-secky-blue-50 flex items-center justify-center">
                    <p.icon size={20} className="text-secky-blue-600" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold tracking-widest text-secky-cyan-400">
                      {p.badge}
                    </div>
                    <h3 className="text-lg font-bold text-secky-blue-900">{p.title}</h3>
                  </div>
                </div>
                <ul className="mt-5 space-y-2.5 flex-1">
                  {p.items.map((item, j) => (
                    <li key={j} className="flex gap-2 text-sm text-ink/75 leading-relaxed">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-secky-blue-600 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {p.note && (
                  <p className="mt-5 text-xs text-ink/50 italic border-t border-secky-blue-100 pt-3">
                    {p.note}
                  </p>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
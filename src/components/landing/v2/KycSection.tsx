"use client";
import Link from "next/link";
import { Building2, Rocket, CheckCircle2, ShieldCheck, ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { SpotlightCard } from "./SpotlightCard";

const PROFILES = [
  {
    href: "/signup?profil=startup",
    badge: "SANDBOX · STARTUP",
    title: "Startup / Développeur",
    subtitle: "Idéal pour MVP et intégration rapide",
    cta: "Ouvrir le formulaire Startup",
    icon: Rocket,
    highlight: true,
    items: [
      "Identité du porteur et pièce officielle",
      "Description du projet, cas d'usage et modèle de revenus",
      "URL, démo ou dépôt du produit",
      "Coordonnées de règlement vérifiables",
      "Engagement contractuel personnel",
    ],
    note: "Accès Sandbox ouvert sur base légère. Passage en production soumis à revue individuelle obligatoire.",
  },
  {
    href: "/signup?profil=entreprise",
    badge: "KYB · ENTREPRISE",
    title: "Entreprise / Marchand",
    subtitle: "Pour les structures immatriculées",
    cta: "Ouvrir le formulaire Entreprise",
    icon: Building2,
    highlight: false,
    items: [
      "RCCM ou document équivalent, IFU / identifiant fiscal",
      "Identité du représentant légal et pouvoir de représentation",
      "Bénéficiaires effectifs selon seuils applicables",
      "Compte de règlement vérifié (titularité)",
      "Origine des fonds si nécessaire",
    ],
    note: "Contrôles renforcés et réévaluation périodique. Décision humaine documentée.",
  },
];

export default function KycSection() {
  return (
    <section id="kyc" className="px-5 md:px-6 py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-secky-blue-100 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-secky-blue-600 mb-4">
                <ShieldCheck size={13} /> Onboarding &amp; Conformité
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secky-blue-900 tracking-tight leading-tight">
                Deux parcours.{" "}
                <span className="pill-highlight">Un même niveau d&apos;exigence.</span>
              </h2>
              <p className="mt-4 text-ink/70 leading-relaxed">
                Choisissez votre profil : vous serez directement dirigé vers le formulaire adapté.
                L&apos;accès à la Sandbox ne vaut pas autorisation de production.
              </p>
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-6 rounded-2xl border border-secky-blue-100 bg-white p-5">
                <div className="text-xs font-bold uppercase tracking-widest text-secky-blue-600 mb-2">
                  Principes de contrôle
                </div>
                <ul className="space-y-2 text-xs text-ink/70">
                  <li className="flex gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-secky-blue-600 flex-shrink-0" />
                    Cohérence entre nom déclaré, pièces, site, activité et compte de règlement.
                  </li>
                  <li className="flex gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-secky-blue-600 flex-shrink-0" />
                    Détection de doublons de personnes, entreprises, numéros, domaines et comptes.
                  </li>
                  <li className="flex gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-secky-blue-600 flex-shrink-0" />
                    Décision humaine documentée : approbation, complément, refus ou suspension.
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="mt-5 relative h-44 rounded-2xl overflow-hidden border border-secky-blue-100 shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=900&auto=format&fit=crop"
                  alt="Accompagnement onboarding SeckyPay"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secky-blue-900/85 via-secky-blue-900/25 to-transparent" />
                <div className="absolute left-4 bottom-3 text-white">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-secky-cyan-400">
                    Onboarding humain &amp; tracé
                  </div>
                  <div className="text-xs font-semibold mt-0.5">
                    Chaque dossier est examiné et réévalué périodiquement.
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <Reveal>
              <div className="flex items-center gap-3 text-xs font-semibold text-ink/55">
                <span className="w-6 h-6 rounded-full bg-secky-blue-600 text-white flex items-center justify-center text-[11px] font-bold">
                  1
                </span>
                Choisissez votre profil
                <span className="flex-1 h-px bg-secky-blue-100" />
                <span className="w-6 h-6 rounded-full bg-white border border-secky-blue-100 text-secky-blue-600 flex items-center justify-center text-[11px] font-bold">
                  2
                </span>
                Accédez au formulaire
              </div>
            </Reveal>

            {PROFILES.map((p, i) => (
              <Reveal key={p.title} delay={i * 90}>
                <Link href={p.href} className="block group">
                  <SpotlightCard
                    className={`p-6 md:p-7 border-2 transition-all group-hover:-translate-y-0.5 group-hover:border-secky-blue-600/50 group-hover:shadow-xl ${
                      p.highlight ? "border-secky-blue-600/25" : "border-secky-blue-100"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center border transition-colors ${
                            p.highlight
                              ? "bg-secky-blue-600 text-white border-secky-blue-600"
                              : "bg-secky-blue-50 text-secky-blue-600 border-secky-blue-100 group-hover:bg-secky-blue-600 group-hover:text-white group-hover:border-secky-blue-600"
                          }`}
                        >
                          <p.icon size={20} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-lg font-bold text-secky-blue-900">
                              {p.title}
                            </h3>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-secky-blue-50 border border-secky-blue-100 text-secky-blue-800">
                              {p.badge}
                            </span>
                          </div>
                          <p className="text-xs text-ink/55 mt-0.5">{p.subtitle}</p>
                        </div>
                      </div>
                      <span
                        className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-1 flex items-center justify-center transition-colors ${
                          p.highlight
                            ? "border-secky-blue-600 bg-secky-blue-600"
                            : "border-secky-blue-100 bg-white group-hover:border-secky-blue-600"
                        }`}
                      >
                        {p.highlight && (
                          <span className="w-2 h-2 rounded-full bg-white" />
                        )}
                      </span>
                    </div>

                    <ul className="mt-5 grid sm:grid-cols-2 gap-2.5">
                      {p.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-ink/75 leading-relaxed"
                        >
                          <CheckCircle2
                            size={14}
                            className="text-status-success flex-shrink-0 mt-0.5"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 pt-4 border-t border-secky-blue-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <p className="text-[11px] text-ink/50 italic">{p.note}</p>
                      <span className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-secky-blue-600 group-hover:text-secky-blue-800 whitespace-nowrap">
                        {p.cta} <ArrowRight size={14} />
                      </span>
                    </div>
                  </SpotlightCard>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
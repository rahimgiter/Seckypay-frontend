import { ShieldCheck, Clock, Globe2 } from "lucide-react";

const ITEMS = [
  "Orange Money BF · Intégration prioritaire",
  "Moov Money BF · Intégration prioritaire",
  "Telecel Money BF · Contractualisation en cours",
  "Wave · Bientôt en 2027",
  "UEMOA Phase 2 · 2027+",
  "API REST unifiée",
  "Webhooks signés & rejouables",
  "Idempotence native",
  "0 abonnement · Commission seule",
];

export default function TrustBar() {
  return (
    <section className="border-y border-secky-blue-100 bg-white py-4 overflow-hidden">
      <div className="relative flex overflow-hidden">
        <div className="animate-marquee flex whitespace-nowrap items-center gap-8 pr-8">
          {[...ITEMS, ...ITEMS].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-2.5 text-xs font-semibold text-ink/65">
              <span className="w-1.5 h-1.5 rounded-full bg-secky-cyan-400" />
              {item}
            </span>
          ))}
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-5 md:px-6 mt-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-ink/50">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck size={13} className="text-secky-blue-600" />
          Aucun moyen de paiement n&apos;est annoncé actif sans contrat, tests et validation opérationnelle.
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock size={13} className="text-secky-blue-600" />
          Wave &amp; expansion UEMOA : feuille de route 2027
        </span>
      </div>
    </section>
  );
}
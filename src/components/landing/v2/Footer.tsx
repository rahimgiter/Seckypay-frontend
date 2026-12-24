import Link from "next/link";
import { Lock, ShieldAlert, MapPin } from "lucide-react";

const COLS = [
  {
    title: "Produit",
    links: [
      ["#piliers", "Flux Collect / Payout"],
      ["#couverture", "Couverture & Réseaux"],
      ["#pricing", "Tarification"],
      ["#kyc", "Conformité KYC / KYB"],
      ["#roadmap", "Roadmap publique"],
    ],
  },
  {
    title: "Développeurs",
    links: [
      ["/aide", "Documentation"],
      ["/aide", "Référence API"],
      ["/signup", "Sandbox"],
      ["/login", "Console marchand"],
      ["/status", "État des services"],
    ],
  },
  {
    title: "Légal",
    links: [
      ["/legal/terms", "Conditions d'utilisation"],
      ["/legal/privacy", "Confidentialité"],
      ["/support", "Support"],
      ["/aide", "Centre d'aide"],
      ["/verify", "Vérifier un paiement"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-secky-blue-900 text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 md:px-6 py-14">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-xl bg-white/95 px-3 py-2">
              <img src="/logo.png" alt="SeckyPay" className="h-8 w-auto" />
            </div>
            <p className="mt-4 text-sm text-white/65 leading-relaxed max-w-sm">
              Plateforme d&apos;orchestration, d&apos;intégration et de distribution d&apos;API de paiement. Une API unifiée pour vos flux Collect, Payout et Withdrawal.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-white/60">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-2.5 py-1">
                <MapPin size={12} className="text-secky-cyan-400" />
                Burkina Faso
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-2.5 py-1">
                XOF · UEMOA 2027+
              </span>
            </div>
          </div>

          {COLS.map((c) => (
            <div key={c.title} className="md:col-span-2">
              <div className="text-[11px] font-bold tracking-widest text-white/45 mb-3.5 uppercase">
                {c.title}
              </div>
              <ul className="space-y-2.5">
                {c.links.map(([href, label]) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm text-white/70 hover:text-secky-cyan-400 transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Disclaimer CDC */}
        <div className="mt-10 rounded-2xl border border-amber-400/20 bg-amber-400/[0.06] px-5 py-4 flex items-start gap-3">
          <ShieldAlert size={18} className="text-amber-300 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-white/65 leading-relaxed">
            <strong className="text-white">Mention réglementaire :</strong> SeckyPay est une plateforme technologique d&apos;orchestration et d&apos;intégration de paiements éditée par Secky Tech. Sauf autorisation et modèle contractuel distincts, SeckyPay n&apos;est ni une banque, ni un établissement de monnaie électronique, ni un opérateur télécom, et ne conserve pas les fonds pour son propre compte. La disponibilité des réseaux est progressive et soumise à contractualisation, tests et validation opérationnelle.
          </p>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-white/50">
          <p>© 2026 Secky Tech SARL · Burkina Faso. Tous droits réservés.</p>
          <p className="flex items-center gap-1.5">
            <Lock size={12} /> Confirmation serveur · Secrets isolés
          </p>
        </div>
      </div>
    </footer>
  );
}
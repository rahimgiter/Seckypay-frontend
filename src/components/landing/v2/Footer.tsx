import Link from "next/link";
import { Lock } from "lucide-react";

const COLS = [
  {
    title: "Produit",
    links: [
      ["#piliers", "Flux"],
      ["#reseaux", "Réseaux"],
      ["#pricing", "Tarifs"],
      ["#kyc", "Conformité"],
    ],
  },
  {
    title: "Développeurs",
    links: [
      ["/aide", "Documentation"],
      ["/aide", "Référence API"],
      ["/signup", "Sandbox"],
    ],
  },
  {
    title: "Légal",
    links: [
      ["/legal/terms", "Conditions d'utilisation"],
      ["/legal/privacy", "Confidentialité"],
      ["/aide", "Aide & contact"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-secky-blue-100 bg-white">
      <div className="max-w-6xl mx-auto px-5 md:px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <img src="/logo.png" alt="SeckyPay" className="h-8 w-auto" />
            <p className="mt-3 text-xs text-ink/60 leading-relaxed">
              Plateforme d&apos;orchestration, d&apos;intégration et de distribution d&apos;API de paiement.
            </p>
            <p className="mt-3 text-xs text-ink/50">
              Produit de Secky Tech · Burkina Faso
            </p>
          </div>
          {COLS.map((c) => (
            <div key={c.title}>
              <div className="text-xs font-bold tracking-widest text-ink/60 mb-3">
                {c.title.toUpperCase()}
              </div>
              <ul className="space-y-2.5">
                {c.links.map(([href, label]) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm text-ink/70 hover:text-secky-blue-600 transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 pt-6 border-t border-secky-blue-100 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-ink/50">
          <p>© 2026 Secky Tech SARL · Burkina Faso. Tous droits réservés.</p>
          <p className="flex items-center gap-1.5">
            <Lock size={12} /> Paiements sécurisés
          </p>
        </div>
      </div>
    </footer>
  );
}
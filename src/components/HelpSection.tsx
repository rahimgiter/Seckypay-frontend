"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ChevronDown, LifeBuoy, MessageCircle, Mail, BookOpen,
  ExternalLink, ShieldCheck, Code2, CreditCard, HelpCircle,
} from "lucide-react";

const FAQS = [
  {
    q: "Comment générer une demande de paiement ?",
    a: "Allez dans Tableau de bord → bouton « Encaisser », renseignez le montant et l'objet, puis partagez le lien généré avec votre client (WhatsApp, email, SMS).",
  },
  {
    q: "Quels opérateurs sont supportés ?",
    a: "SeckyPay supporte Orange Money, Moov Money et Telecel Money. Wave et les cartes bancaires (Visa / Mastercard) sont progressivement activés.",
  },
  {
    q: "Comment recevoir mes fonds ?",
    a: "Les paiements sont réglés directement sur le compte de règlement configuré dans votre dossier de conformité. SeckyPay ne détient jamais les fonds.",
  },
  {
    q: "Que faire si un paiement reste en « En attente » ?",
    a: "Ouvrez la transaction et cliquez sur « Re-vérifier ». Notre système interroge l'opérateur pour récupérer le statut définitif (généralement < 5 min). Au-delà de 15 min, contactez le support.",
  },
  {
    q: "Comment tester l'API sans risque ?",
    a: "Utilisez le mode Sandbox (bannière en haut). Toutes les transactions y sont simulées et aucune ne débite réellement vos clients. Passez en Production uniquement après validation de votre dossier.",
  },
  {
    q: "Comment sont calculés les frais ?",
    a: "SeckyPay prélève uniquement une commission sur les transactions encaissées (0 % d'abonnement). Le détail (montant brut, frais partenaires, commission, net) est visible sur chaque transaction.",
  },
];

const QUICK_LINKS = [
  {
    href: "/aide",
    label: "Centre d'aide complet",
    desc: "FAQ détaillée, guides pas-à-pas et documentation publique",
    icon: BookOpen,
    external: false,
  },
  {
    href: "/status",
    label: "État des services",
    desc: "Statut en temps réel des connecteurs Orange, Moov, Telecel, Wave, Visa",
    icon: ShieldCheck,
    external: false,
  },
  {
    href: "/playground",
    label: "Playground API",
    desc: "Tester vos appels en Sandbox sans écrire de code",
    icon: Code2,
    external: false,
  },
  {
    href: "/compliance",
    label: "Mon dossier de conformité",
    desc: "Suivre l'avancement KYC/KYB et l'activation production",
    icon: CreditCard,
    external: false,
  },
];

export default function HelpSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section className="bg-white rounded-2xl border border-neutral-100 p-6 md:p-8 space-y-6">
      <header className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-secky-blue-50 text-secky-blue-600 flex items-center justify-center shrink-0">
          <LifeBuoy size={22} />
        </div>
        <div>
          <h2 className="text-lg font-extrabold text-secky-blue-900">Aide &amp; Support</h2>
          <p className="text-sm text-neutral-500 font-medium mt-1">
            Réponses rapides aux questions fréquentes, contact direct avec l&apos;équipe SeckyPay.
          </p>
        </div>
      </header>

      {/* FAQ */}
      <div>
        <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
          <HelpCircle size={12} /> Questions fréquentes
        </h3>
        <div className="space-y-2">
          {FAQS.map((faq, i) => {
            const open = openFaq === i;
            return (
              <div key={i} className="border border-neutral-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(open ? null : i)}
                  className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-neutral-50 transition-colors"
                >
                  <span className="text-sm font-bold text-secky-blue-900">{faq.q}</span>
                  <ChevronDown
                    size={16}
                    className={"text-neutral-400 transition-transform shrink-0 " + (open ? "rotate-180" : "")}
                  />
                </button>
                {open && (
                  <div className="px-4 pb-4 text-sm text-neutral-600 font-medium leading-relaxed border-t border-neutral-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Liens rapides */}
      <div>
        <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-3">Accès rapide</h3>
        <div className="grid md:grid-cols-2 gap-3">
          {QUICK_LINKS.map((l) => {
            const Icon = l.icon;
            return (
              <Link
                key={l.href}
                href={l.href}
                className="group flex items-start gap-3 p-4 rounded-xl border border-neutral-200 hover:border-secky-blue-300 hover:bg-secky-blue-50/40 transition-all"
              >
                <div className="w-9 h-9 rounded-lg bg-secky-blue-50 text-secky-blue-600 flex items-center justify-center shrink-0 group-hover:bg-secky-blue-600 group-hover:text-white transition-colors">
                  <Icon size={16} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-secky-blue-900 flex items-center gap-1">
                    {l.label}
                    <ExternalLink size={11} className="text-neutral-400" />
                  </p>
                  <p className="text-xs text-neutral-500 mt-0.5 leading-snug">{l.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Contact direct */}
      <div className="pt-4 border-t border-neutral-100">
        <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-3">Contacter le support</h3>
        <div className="grid sm:grid-cols-2 gap-3">
          <a
            href="https://wa.me/22670000000"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 h-12 px-4 bg-[#25D366] text-white font-bold text-sm rounded-xl hover:bg-[#20bd5a] transition-colors"
          >
            <MessageCircle size={18} /> WhatsApp support
          </a>
          <a
            href="mailto:support@seckypay.bf"
            className="flex items-center gap-3 h-12 px-4 bg-secky-blue-600 text-white font-bold text-sm rounded-xl hover:bg-secky-blue-800 transition-colors"
          >
            <Mail size={18} /> support@seckypay.bf
          </a>
        </div>
        <p className="text-[11px] text-neutral-400 mt-3">
          Réponse sous 24h ouvrées · Urgences techniques : mentionnez « URGENT » dans l&apos;objet.
        </p>
      </div>
    </section>
  );
}
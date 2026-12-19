"use client";
import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Clock, CheckCircle2, FileText, MessageCircle, ArrowRight, ShieldCheck, Mail } from "lucide-react";

type Profil = "startup" | "entreprise";

function PendingInner() {
  const searchParams = useSearchParams();
  const queryProfil = searchParams.get("profil");
  const profil: Profil | null =
    queryProfil === "startup" || queryProfil === "entreprise" ? queryProfil : null;

  // Textes adaptés au profil
  const isStartup = profil === "startup";
  const isEntreprise = profil === "entreprise";

  const title = isStartup
    ? "Dossier Sandbox en revue"
    : isEntreprise
    ? "Dossier KYB en revue"
    : "Compte en validation";

  const subtitle = isStartup
    ? "Merci ! Votre dossier Startup a bien été reçu. Notre équipe conformité examine votre projet sur pièce (CNIB, business plan, captures). Réponse généralement sous 48h ouvrées."
    : isEntreprise
    ? "Merci ! Votre dossier Entreprise a bien été reçu. Notre équipe conformité vérifie vos informations KYB. Réponse généralement sous 48h ouvrées."
    : "Merci ! Votre demande d'inscription a bien été reçue. Notre équipe vérifie vos informations. Réponse généralement sous 48h ouvrées.";

  const steps = [
    {
      label: "Inscription",
      desc: "Terminée",
      status: "done" as const,
      icon: CheckCircle2,
    },
    {
      label: isStartup ? "Vérification du dossier Sandbox" : "Vérification des documents KYB",
      desc: "En cours par notre équipe",
      status: "current" as const,
      icon: FileText,
    },
    {
      label: isStartup ? "Activation de la Sandbox" : "Activation du compte Production",
      desc: "En attente",
      status: "pending" as const,
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex justify-center py-8 px-4 md:py-12">
      <div className="w-full max-w-[480px]">

        <div className="bg-white p-8 rounded-[32px] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-neutral-100 text-center">

          <div className="inline-flex items-center justify-center w-20 h-20 bg-orange-50 rounded-full mb-4 border border-orange-100">
            <Clock size={40} className="text-status-warning" />
          </div>

          <h2 className="text-2xl font-extrabold text-secky-blue-900 mb-2">{title}</h2>
          <p className="text-sm font-medium text-neutral-500 mb-8 leading-relaxed">
            {subtitle}
          </p>

          <div className="bg-neutral-50 rounded-2xl p-5 mb-8 text-left">
            <p className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-4">Étapes de validation</p>
            <div className="space-y-4">
              {steps.map((s, i) => {
                const Icon = s.icon;
                const isDone = s.status === "done";
                const isCurrent = s.status === "current";
                return (
                  <div key={i} className={`flex items-start gap-3 ${s.status === "pending" ? "opacity-40" : ""}`}>
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                        isDone
                          ? "bg-status-success"
                          : isCurrent
                          ? "bg-orange-100"
                          : "bg-neutral-200"
                      }`}
                    >
                      <Icon
                        size={14}
                        className={
                          isDone
                            ? "text-white"
                            : isCurrent
                            ? "text-orange-600"
                            : "text-neutral-400"
                        }
                      />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-secky-blue-900">{s.label}</p>
                      <p className="text-xs text-neutral-500 font-medium">{s.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl bg-secky-blue-50 border border-secky-blue-100 p-3.5 mb-6 text-left">
            <p className="text-xs text-neutral-600 leading-relaxed flex items-start gap-2">
              <Mail size={14} className="text-secky-blue-600 shrink-0 mt-0.5" />
              <span>
                Vous recevrez un <strong className="text-secky-blue-900">email</strong> dès que votre compte sera validé. Toutes nos notifications passent par email.
              </span>
            </p>
          </div>

          <div className="space-y-3">
            <a
              href="mailto:support@seckypay.bf"
              className="w-full h-14 bg-white text-secky-blue-900 font-bold rounded-2xl flex items-center justify-center border border-neutral-200 active:scale-95 transition-transform shadow-sm hover:bg-neutral-50"
            >
              <MessageCircle size={18} className="mr-2" />
              Contacter le support par email
            </a>
            <Link
              href="/"
              className="w-full h-14 bg-secky-blue-600 text-white font-bold rounded-2xl flex items-center justify-center active:scale-95 transition-transform shadow-lg shadow-secky-blue-600/30 hover:bg-secky-blue-800"
            >
              Retour à l'accueil <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>

          <div className="mt-6 flex items-center justify-center gap-1.5 text-[11px] text-neutral-400">
            <ShieldCheck size={12} />
            <span>Vos documents sont chiffrés et traités de manière confidentielle</span>
          </div>

        </div>
      </div>
    </div>
  );
}

export default function AccountPendingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
          <div className="text-sm text-neutral-500 font-medium">Chargement...</div>
        </div>
      }
    >
      <PendingInner />
    </Suspense>
  );
}
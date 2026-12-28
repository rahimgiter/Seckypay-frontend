"use client";
import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import {
  ArrowLeft, User, Lock, Bell, Users, Palette, FileCheck,
  Globe, ExternalLink, ShieldCheck, ChevronRight, Loader2, HelpCircle,
} from "lucide-react";
import Sidebar from "@/components/Sidebar";
import BottomNav from "@/components/BottomNav";
import HelpSection from "@/components/HelpSection";

type MerchantUser = {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  profileType: "startup" | "entreprise";
  status: string;
};

const SHORTCUTS = [
  { href: "/notifications", label: "Notifications", desc: "Préférences et canaux (in-app, push, email)", icon: Bell },
  { href: "/equipe", label: "Équipe", desc: "Membres, rôles et permissions", icon: Users },
  { href: "/marque", label: "Ma Marque", desc: "Logo, nom, couleurs de votre espace", icon: Palette },
  { href: "/compliance", label: "Conformité KYC/KYB", desc: "Dossier, documents, statut", icon: FileCheck },
];

function ParametresContent() {
  const [user, setUser] = useState<MerchantUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth/merchant/me", { cache: "no-store" })
      .then(r => r.ok ? r.json() : null)
      .then(j => { if (j?.user) setUser(j.user); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      <Sidebar />
      <main className="flex-1 md:ml-64 pb-32 md:pb-8">
        <header className="pt-8 pb-4 px-5 md:px-8 flex items-center gap-4">
          <Link href="/dashboard" className="w-10 h-10 flex items-center justify-center bg-white border border-neutral-200 text-secky-blue-900 rounded-full md:hidden">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-2xl font-extrabold text-secky-blue-900 tracking-tight">Paramètres</h1>
            <p className="text-sm text-neutral-500 font-medium mt-1">Aperçu de votre compte et liens vers les réglages avancés</p>
          </div>
        </header>

        <div className="px-5 md:px-8 mt-4 max-w-3xl mx-auto space-y-4">

          {/* Compte */}
          <section className="bg-white rounded-2xl border border-neutral-100 p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-secky-blue-50 text-secky-blue-600 flex items-center justify-center">
                <User size={16} />
              </div>
              <h2 className="text-sm font-extrabold text-secky-blue-900">Mon compte</h2>
            </div>
            {loading ? (
              <div className="flex justify-center py-6"><Loader2 size={20} className="animate-spin text-secky-blue-600" /></div>
            ) : user ? (
              <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
                <div>
                  <dt className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1">Nom</dt>
                  <dd className="font-bold text-secky-blue-900">{user.fullName}</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1">Email</dt>
                  <dd className="font-mono text-secky-blue-900">{user.email}</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1">Téléphone</dt>
                  <dd className="font-mono text-secky-blue-900">{user.phone || "—"}</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1">Profil</dt>
                  <dd className="font-bold text-secky-blue-900 capitalize">{user.profileType}</dd>
                </div>
                <div className="sm:col-span-2 pt-2 border-t border-neutral-100">
                  <Link href="/profil" className="inline-flex items-center gap-1.5 text-xs font-bold text-secky-blue-600 hover:underline">
                    Modifier mon profil <ChevronRight size={12} />
                  </Link>
                </div>
              </dl>
            ) : (
              <p className="text-xs text-neutral-500">Impossible de charger les informations du compte.</p>
            )}
          </section>

          {/* Sécurité */}
          <section className="bg-white rounded-2xl border border-neutral-100 p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-secky-blue-50 text-secky-blue-600 flex items-center justify-center">
                <Lock size={16} />
              </div>
              <h2 className="text-sm font-extrabold text-secky-blue-900">Sécurité</h2>
            </div>
            <div className="space-y-2">
              <Link href="/profil" className="flex items-center justify-between gap-3 p-3 rounded-xl border border-neutral-200 hover:border-secky-blue-300 hover:bg-secky-blue-50/40 transition-all">
                <div className="flex items-center gap-3">
                  <Lock size={16} className="text-secky-blue-600 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-secky-blue-900">Mot de passe</p>
                    <p className="text-xs text-neutral-500">Modifier votre mot de passe</p>
                  </div>
                </div>
                <ChevronRight size={16} className="text-neutral-400" />
              </Link>
              <Link href="/profil" className="flex items-center justify-between gap-3 p-3 rounded-xl border border-neutral-200 hover:border-secky-blue-300 hover:bg-secky-blue-50/40 transition-all">
                <div className="flex items-center gap-3">
                  <ShieldCheck size={16} className="text-secky-blue-600 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-secky-blue-900">Authentification à deux facteurs (2FA)</p>
                    <p className="text-xs text-neutral-500">Renforcez la sécurité de votre compte</p>
                  </div>
                </div>
                <ChevronRight size={16} className="text-neutral-400" />
              </Link>
            </div>
          </section>

          {/* Localisation (info) */}
          <section className="bg-white rounded-2xl border border-neutral-100 p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-secky-blue-50 text-secky-blue-600 flex items-center justify-center">
                <Globe size={16} />
              </div>
              <h2 className="text-sm font-extrabold text-secky-blue-900">Localisation</h2>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secky-blue-50 text-secky-blue-800 border border-secky-blue-100">Devise : XOF</span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secky-blue-50 text-secky-blue-800 border border-secky-blue-100">Fuseau : Ouagadougou (UTC+0)</span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secky-blue-50 text-secky-blue-800 border border-secky-blue-100">Langue : Français</span>
            </div>
            <p className="text-[11px] text-neutral-400 mt-3">Ces paramètres sont définis par la plateforme et ne sont pas modifiables individuellement.</p>
          </section>

          {/* Raccourcis */}
          <section>
            <h2 className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-3 px-1">Réglages avancés</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {SHORTCUTS.map(s => {
                const Icon = s.icon;
                return (
                  <Link
                    key={s.href}
                    href={s.href}
                    className="group bg-white rounded-2xl border border-neutral-100 hover:border-secky-blue-300 hover:bg-secky-blue-50/40 transition-all p-4 flex items-start gap-3"
                  >
                    <div className="w-9 h-9 rounded-lg bg-secky-blue-50 text-secky-blue-600 flex items-center justify-center shrink-0 group-hover:bg-secky-blue-600 group-hover:text-white transition-colors">
                      <Icon size={16} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-secky-blue-900 flex items-center gap-1">
                        {s.label}
                        <ExternalLink size={11} className="text-neutral-400" />
                      </p>
                      <p className="text-xs text-neutral-500 mt-0.5 leading-snug">{s.desc}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Aide & Support */}
          <HelpSection />

        </div>
      </main>
      <BottomNav />
    </div>
  );
}

export default function Parametres() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin text-secky-blue-600" size={40} /></div>}>
      <ParametresContent />
    </Suspense>
  );
}
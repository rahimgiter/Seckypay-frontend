"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, ArrowRight, CheckCircle2 } from "lucide-react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // TODO backend : POST /api/auth/forgot-password { email }
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex justify-center items-center py-8 px-4 md:py-12">
      <div className="w-full max-w-[440px]">

        <Link href="/login" className="inline-flex items-center gap-2 text-sm font-bold text-neutral-500 hover:text-secky-blue-600 mb-8 transition-colors">
          <ArrowLeft size={18} /> Retour à la connexion
        </Link>

        {!sent ? (
          <div className="bg-white p-8 rounded-[32px] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-neutral-100">
            <div className="mb-8">
              <div className="w-14 h-14 bg-secky-blue-50 rounded-2xl flex items-center justify-center text-secky-blue-600 mb-4">
                <Mail size={26} />
              </div>
              <h2 className="text-2xl font-extrabold text-secky-blue-900 mb-2">Mot de passe oublié ?</h2>
              <p className="text-sm font-medium text-neutral-500 leading-relaxed">
                Pas de panique. Entrez votre <strong className="text-secky-blue-900">adresse email professionnelle</strong> et nous vous enverrons un code de réinitialisation.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-secky-blue-900 mb-2">Email professionnel</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full h-12 pl-11 pr-4 bg-white border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 focus:ring-4 focus:ring-secky-blue-600/10 transition-all font-medium text-secky-blue-900"
                    placeholder="nom@entreprise.com"
                  />
                </div>
                <p className="text-[11px] text-neutral-400 font-medium mt-1.5">
                  Un code de réinitialisation vous sera envoyé par email.
                </p>
              </div>

              <button type="submit" disabled={loading} className="w-full h-14 bg-secky-blue-600 text-white font-bold rounded-2xl flex items-center justify-center transition-all active:scale-95 shadow-lg shadow-secky-blue-600/30 hover:bg-secky-blue-800 mt-4 disabled:opacity-70">
                {loading ? "Envoi..." : "Recevoir le code"}
                {!loading && <ArrowRight size={18} className="ml-2" />}
              </button>
            </form>

            <div className="mt-6 rounded-xl bg-secky-blue-50 border border-secky-blue-100 p-3.5">
              <p className="text-xs text-neutral-600 leading-relaxed">
                <strong className="text-secky-blue-900">Note :</strong> Toutes les notifications SeckyPay sont envoyées par <strong>email</strong>. Aucun SMS ni WhatsApp n&apos;est utilisé.
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-white p-8 rounded-[32px] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-neutral-100 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-50 rounded-full mb-4 border border-green-100">
              <CheckCircle2 size={32} className="text-status-success" />
            </div>
            <h2 className="text-xl font-extrabold text-secky-blue-900 mb-2">Email envoyé !</h2>
            <p className="text-sm font-medium text-neutral-500 mb-6 leading-relaxed">
              Si un compte existe avec cet email, vous recevrez un code de réinitialisation dans quelques instants.
              <br />
              Vérifiez aussi vos courriers indésirables.
            </p>
            <Link href="/login" className="w-full h-14 bg-secky-blue-600 text-white font-bold rounded-2xl flex items-center justify-center transition-all shadow-lg hover:bg-secky-blue-800">
              Retour à la connexion
            </Link>
            <p className="text-[11px] text-neutral-400 font-medium mt-4">
              Le code expire dans 10 minutes.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}
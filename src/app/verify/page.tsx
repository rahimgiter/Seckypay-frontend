"use client";
import { Suspense, useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Mail,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

function VerifyInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryProfil = searchParams.get("profil");
  const queryEmail = searchParams.get("email");

  const [email, setEmail] = useState(queryEmail || "");
  const [code, setCode] = useState<string[]>(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [cooldown, setCooldown] = useState(0);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Récupérer l'email depuis localStorage (stocké par signup)
  useEffect(() => {
    if (!email) {
      try {
        const stored = localStorage.getItem("seckypay_signup_email");
        if (stored) setEmail(stored);
      } catch {}
    }
  }, [email]);

  // Cooldown resend
  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newCode = [...code];
    newCode[index] = value.slice(-1);
    setCode(newCode);
    setError("");
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    const newCode = [...code];
    for (let i = 0; i < 6; i++) newCode[i] = pasted[i] || "";
    setCode(newCode);
    if (pasted.length === 6) inputRefs.current[5]?.focus();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const codeStr = code.join("");
    if (codeStr.length !== 6) {
      setError("Veuillez entrer les 6 chiffres.");
      return;
    }
    setLoading(true);
    setError("");
    // TODO backend : POST /api/auth/verify-email { email, code }
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    const q = queryProfil ? `?profil=${queryProfil}` : "";
    router.push(`/account-pending${q}`);
  };

  const handleResend = async () => {
    if (cooldown > 0) return;
    setCooldown(60);
    // TODO backend : POST /api/auth/resend-verification { email }
  };

  const displayEmail = email || "votre email";

  return (
    <div className="min-h-screen flex bg-[#F8FAFC]">

      {/* Panneau gauche */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?q=80&w=1200&auto=format&fit=crop"
          alt="SeckyPay"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1633] via-[#0A1633]/60 to-transparent" />

        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <Link href="/">
            <img src="/logo.png" alt="SeckyPay" className="h-12 w-auto object-contain bg-white p-2 rounded-xl shadow-lg" />
          </Link>

          <div className="max-w-md">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-[10px] font-bold uppercase tracking-wider mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-status-success animate-pulse" />
              Vérification en cours
            </div>
            <h1 className="text-4xl font-extrabold text-white leading-tight mb-4">
              Vérifiez votre adresse email.
            </h1>
            <p className="text-white/80 text-base font-medium">
              Un code à 6 chiffres vous a été envoyé par email pour sécuriser votre compte.
            </p>
          </div>

          <div className="flex items-center gap-4 text-white/60 text-xs">
            <span>© 2026 Secky Tech SARL</span>
            <span>•</span>
            <span>Ouagadougou, Burkina Faso</span>
          </div>
        </div>
      </div>

      {/* Panneau droit */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md">

          <div className="lg:hidden flex justify-center mb-8">
            <Link href="/"><img src="/logo.png" alt="SeckyPay" className="h-10 w-auto" /></Link>
          </div>

          <div className="mb-8">
            <div className="w-14 h-14 bg-secky-blue-50 rounded-2xl flex items-center justify-center text-secky-blue-600 mb-5">
              <Mail size={26} />
            </div>
            <h2 className="text-3xl font-extrabold text-secky-blue-900">Vérifiez votre email</h2>
            <p className="text-sm text-neutral-500 font-medium mt-2 leading-relaxed">
              Nous avons envoyé un code à 6 chiffres à{" "}
              <strong className="text-secky-blue-900">{displayEmail}</strong>.
              <br />
              Vérifiez aussi vos courriers indésirables.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-secky-blue-900 mb-3">
                Code de vérification
              </label>
              <div className="grid grid-cols-6 gap-2">
                {code.map((digit, i) => (
                  <input
                    key={i}
                    ref={(el) => { inputRefs.current[i] = el; }}
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleChange(i, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(i, e)}
                    onPaste={i === 0 ? handlePaste : undefined}
                    className="w-full aspect-square text-center text-2xl font-extrabold bg-white border-2 border-neutral-200 rounded-xl focus:outline-none focus:border-secky-blue-600 focus:ring-4 focus:ring-secky-blue-600/10 transition-all text-secky-blue-900"
                  />
                ))}
              </div>
              {error && <p className="text-xs text-red-500 font-medium mt-2">{error}</p>}
            </div>

            <button
              type="submit"
              disabled={loading || code.join("").length !== 6}
              className="w-full h-14 bg-secky-blue-600 text-white font-bold rounded-2xl flex items-center justify-center transition-all active:scale-95 shadow-lg shadow-secky-blue-600/30 hover:bg-secky-blue-800 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Vérification..." : "Vérifier mon email"}
              {!loading && <ArrowRight size={18} className="ml-2" />}
            </button>
          </form>

          <div className="mt-6 flex items-center justify-between text-sm">
            <button
              onClick={handleResend}
              disabled={cooldown > 0}
              className="inline-flex items-center gap-1.5 text-secky-blue-600 font-bold hover:underline disabled:opacity-50 disabled:no-underline disabled:cursor-not-allowed"
            >
              <RefreshCw size={14} className={cooldown > 0 ? "animate-spin" : ""} />
              {cooldown > 0 ? `Renvoyer dans ${cooldown}s` : "Renvoyer le code"}
            </button>
            <Link href="/login" className="text-neutral-500 hover:text-secky-blue-600 font-medium">
              Retour à la connexion
            </Link>
          </div>

          <div className="mt-8 rounded-xl bg-secky-blue-50 border border-secky-blue-100 p-3.5">
            <p className="text-xs text-neutral-600 leading-relaxed">
              <strong className="text-secky-blue-900">Note :</strong> Toutes les notifications SeckyPay
              (code de vérification, confirmation de transaction, alertes de sécurité) sont envoyées par{" "}
              <strong>email</strong>. Aucun SMS ni message WhatsApp n&apos;est utilisé.
            </p>
          </div>

          {queryProfil && (
            <div className="mt-4 text-center text-xs text-neutral-400 font-medium">
              Profil : <strong className="text-secky-blue-900 capitalize">{queryProfil}</strong>
            </div>
          )}

          <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-neutral-400">
            <ShieldCheck size={12} />
            <span>Vérification sécurisée · Code valable 10 minutes</span>
          </div>

        </div>
      </div>
    </div>
  );
}

export default function VerifyPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
          <div className="text-sm text-neutral-500 font-medium">Chargement...</div>
        </div>
      }
    >
      <VerifyInner />
    </Suspense>
  );
}
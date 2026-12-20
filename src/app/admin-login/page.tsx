"use client";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Shield, Mail, Lock, ArrowRight, Loader2, AlertTriangle, CheckCircle2, KeyRound, RefreshCw } from "lucide-react";

function AdminLoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextUrl = searchParams.get("next") || "/admin";

  const [step, setStep] = useState<"credentials" | "2fa">("credentials");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [devCode, setDevCode] = useState("");
  const [attempts, setAttempts] = useState(0);

  async function submitCredentials(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setInfo("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const j = await res.json();
      if (!res.ok) {
        setAttempts(a => a + 1);
        setError(j.message || j.error || "Identifiants invalides");
        return;
      }
      setStep("2fa");
      setInfo(j.message || "");
      if (j.dev2FACode) setDevCode(j.dev2FACode);
    } catch (e: any) {
      setError("Erreur reseau");
    } finally {
      setLoading(false);
    }
  }

  async function submit2FA(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/admin/verify-2fa", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code }),
      });
      const j = await res.json();
      if (!res.ok) {
        setError("Code invalide (" + (j.reason || j.error || "erreur") + ")");
        return;
      }
      router.push(nextUrl);
    } catch (e) {
      setError("Erreur reseau");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0A1633] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "linear-gradient(to right, #00C2FD 1px, transparent 1px), linear-gradient(to bottom, #00C2FD 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
      <div className="absolute -top-32 left-1/4 w-[500px] h-[500px] rounded-full bg-secky-blue-600/20 blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-secky-cyan-400/15 blur-3xl" />

      <div className="relative w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-[10px] font-bold uppercase tracking-wider mb-4">
            <Shield size={12} className="text-secky-cyan-400" />
            Espace reserve - Equipe SeckyPay
          </div>
          <img src="/logo.png" alt="SeckyPay" className="h-12 w-auto object-contain bg-white/95 p-2 rounded-xl mx-auto" />
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-2xl border border-white/20">
          {step === "credentials" && (
            <>
              <div className="mb-6">
                <h1 className="text-2xl font-extrabold text-secky-blue-900">Acces administrateur</h1>
                <p className="text-sm text-neutral-500 font-medium mt-1">Authentification securisee requise</p>
              </div>

              <form onSubmit={submitCredentials} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-secky-blue-900 uppercase tracking-wider mb-2">Email admin</label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      required
                      autoComplete="username"
                      placeholder="prenom@seckypay.bf"
                      className="w-full h-12 pl-10 pr-4 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 focus:ring-4 focus:ring-secky-blue-600/10 font-medium text-secky-blue-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-secky-blue-900 uppercase tracking-wider mb-2">Mot de passe</label>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                    <input
                      type="password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      required
                      autoComplete="current-password"
                      className="w-full h-12 pl-10 pr-4 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 focus:ring-4 focus:ring-secky-blue-600/10 font-medium text-secky-blue-900"
                    />
                  </div>
                </div>

                {error && (
                  <div className="rounded-xl bg-red-50 border border-red-200 p-3 flex items-start gap-2">
                    <AlertTriangle size={14} className="text-status-error mt-0.5 shrink-0" />
                    <p className="text-xs font-bold text-status-error">{error}</p>
                  </div>
                )}
                {attempts >= 3 && (
                  <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 flex items-start gap-2">
                    <AlertTriangle size={14} className="text-amber-700 mt-0.5 shrink-0" />
                    <p className="text-xs font-medium text-amber-800">Tentatives : {attempts}. Apres 5, votre IP sera bloquee 15 min.</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-12 bg-secky-blue-600 text-white font-bold text-sm rounded-xl hover:bg-secky-blue-800 transition-colors disabled:opacity-50 flex items-center justify-center gap-2 shadow-lg shadow-secky-blue-600/20"
                >
                  {loading ? <Loader2 size={16} className="animate-spin" /> : <ArrowRight size={16} />}
                  {loading ? "Verification..." : "Se connecter"}
                </button>
              </form>

              <div className="mt-6 pt-4 border-t border-neutral-100">
                <p className="text-[10px] text-center text-neutral-400 font-medium">
                  Acces strictement reserve aux administrateurs SeckyPay.
                  <br />
                  Toutes les tentatives sont journalisees et auditees.
                </p>
              </div>
            </>
          )}

          {step === "2fa" && (
            <>
              <div className="mb-6">
                <div className="w-12 h-12 rounded-xl bg-secky-blue-50 flex items-center justify-center text-secky-blue-600 mb-3">
                  <KeyRound size={22} />
                </div>
                <h1 className="text-2xl font-extrabold text-secky-blue-900">Code de verification</h1>
                <p className="text-sm text-neutral-500 font-medium mt-1">
                  Un code a 6 chiffres a ete envoye a <strong className="text-secky-blue-900">{email}</strong>.
                </p>
              </div>

              {devCode && (
                <div className="mb-4 rounded-xl bg-amber-50 border border-amber-200 p-3">
                  <p className="text-[10px] font-bold text-amber-800 uppercase">Mode DEV</p>
                  <p className="text-sm font-mono font-bold text-amber-900 mt-1">Code : <span className="text-lg">{devCode}</span></p>
                  <p className="text-[10px] text-amber-700 mt-1">En production, ce code sera envoye par email uniquement.</p>
                </div>
              )}

              <form onSubmit={submit2FA} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-secky-blue-900 uppercase tracking-wider mb-2">Code (6 chiffres)</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={code}
                    onChange={e => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    required
                    autoFocus
                    placeholder="000000"
                    className="w-full h-14 px-4 bg-neutral-50 border border-neutral-200 rounded-xl text-2xl font-mono font-bold text-center tracking-widest focus:outline-none focus:border-secky-blue-600 focus:ring-4 focus:ring-secky-blue-600/10 text-secky-blue-900"
                  />
                </div>

                {error && (
                  <div className="rounded-xl bg-red-50 border border-red-200 p-3 flex items-start gap-2">
                    <AlertTriangle size={14} className="text-status-error mt-0.5 shrink-0" />
                    <p className="text-xs font-bold text-status-error">{error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading || code.length !== 6}
                  className="w-full h-12 bg-secky-blue-600 text-white font-bold text-sm rounded-xl hover:bg-secky-blue-800 transition-colors disabled:opacity-50 flex items-center justify-center gap-2 shadow-lg shadow-secky-blue-600/20"
                >
                  {loading ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle2 size={16} />}
                  {loading ? "Verification..." : "Valider"}
                </button>

                <button
                  type="button"
                  onClick={() => { setStep("credentials"); setCode(""); setDevCode(""); setError(""); setInfo(""); }}
                  className="w-full h-10 text-xs font-bold text-neutral-500 hover:text-secky-blue-600 transition-colors"
                >
                  ← Retour
                </button>
              </form>
            </>
          )}
        </div>

        <p className="text-center text-[11px] text-white/40 mt-6">
          Secky Tech SARL &middot; Ouagadougou, Burkina Faso
        </p>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0A1633] flex items-center justify-center"><Loader2 size={28} className="animate-spin text-white" /></div>}>
      <AdminLoginContent />
    </Suspense>
  );
}
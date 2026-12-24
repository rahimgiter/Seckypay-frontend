"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, Send, CheckCircle2, Mail, MessageSquare, Bug, Lightbulb, CreditCard, HelpCircle, X } from "lucide-react";

const CATEGORIES = [
  { value: "bug", label: "Signaler un bug", icon: Bug },
  { value: "question", label: "Question générale", icon: HelpCircle },
  { value: "feature", label: "Suggestion de fonctionnalité", icon: Lightbulb },
  { value: "billing", label: "Facturation", icon: CreditCard },
  { value: "other", label: "Autre", icon: MessageSquare },
];

export default function SupportPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("question");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<{ id: string } | null>(null);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSending(true);
    try {
      const res = await fetch("/api/support/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, category, subject, message }),
      });
      const j = await res.json();
      if (!res.ok) {
        setError(j.error === "invalid_email" ? "Adresse email invalide." : "Une erreur est survenue. Réessayez.");
        return;
      }
      setSent({ id: j.ticket.id });
    } catch {
      setError("Impossible d'envoyer le message. Vérifiez votre connexion.");
    } finally {
      setSending(false);
    }
  }

  function reset() {
    setName(""); setEmail(""); setCategory("question"); setSubject(""); setMessage(""); setSent(null); setError("");
  }

  if (sent) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8">
        <div className="max-w-2xl mx-auto">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-secky-blue-600 hover:underline mb-3">
            <ArrowLeft size={16} /> Retour à l'accueil
          </Link>
          <div className="bg-white rounded-2xl border border-neutral-100 p-8 text-center">
            <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-status-success mx-auto mb-4">
              <CheckCircle2 size={32} />
            </div>
            <h1 className="text-xl font-extrabold text-secky-blue-900 mb-2">Message envoyé</h1>
            <p className="text-sm text-neutral-500 mb-1">Merci pour votre message, notre équipe vous répondra sous 24 h ouvrées.</p>
            <p className="text-xs text-neutral-400 font-mono mb-6">Référence : {sent.id}</p>
            <div className="flex gap-2 justify-center">
              <button onClick={reset} className="h-10 px-4 bg-neutral-100 text-neutral-700 text-xs font-bold rounded-xl hover:bg-neutral-200">
                Envoyer un autre message
              </button>
              <Link href="/aide" className="h-10 px-4 bg-secky-blue-600 text-white text-xs font-bold rounded-xl hover:bg-secky-blue-800 inline-flex items-center">
                Consulter l'aide
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        <header className="mb-6">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-secky-blue-600 hover:underline mb-3">
            <ArrowLeft size={16} /> Retour à l'accueil
          </Link>
          <h1 className="text-2xl md:text-3xl font-extrabold text-secky-blue-900 tracking-tight">Support</h1>
          <p className="text-sm text-neutral-500 font-medium mt-1">Une question ? Un bug ? Notre équipe est là.</p>
        </header>

        <div className="bg-white rounded-2xl border border-neutral-100 p-6">
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-2">Catégorie</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {CATEGORIES.map((cat) => {
                  const Icon = cat.icon;
                  const active = category === cat.value;
                  return (
                    <button
                      key={cat.value}
                      type="button"
                      onClick={() => setCategory(cat.value)}
                      className={"flex items-center gap-2 h-10 px-3 rounded-xl text-xs font-bold border transition-colors " +
                        (active ? "bg-secky-blue-600 text-white border-secky-blue-600" : "bg-neutral-50 text-neutral-600 border-neutral-200 hover:border-secky-blue-300")}
                    >
                      <Icon size={14} className="shrink-0" />
                      <span className="truncate">{cat.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Nom complet</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Ex: Awa Ouedraogo"
                  className="w-full h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 font-medium text-secky-blue-900"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="vous@exemple.bf"
                  className="w-full h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 font-mono text-secky-blue-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Sujet</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
                placeholder="Résumé court de votre demande"
                className="w-full h-11 px-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 font-medium text-secky-blue-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-secky-blue-900 uppercase mb-1.5">Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={6}
                placeholder="Décrivez votre demande le plus précisément possible..."
                className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-secky-blue-600 font-medium text-secky-blue-900 resize-none"
              />
            </div>

            {error && (
              <div className="flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-status-error">
                <X size={14} className="shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={sending}
              className="w-full h-12 rounded-xl bg-secky-blue-600 text-white font-bold text-sm hover:bg-secky-blue-800 disabled:opacity-50 flex items-center justify-center gap-2 shadow-lg shadow-secky-blue-600/20"
            >
              {sending ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
              Envoyer le message
            </button>
          </form>
        </div>

        <div className="mt-4 bg-white rounded-2xl border border-neutral-100 p-4 flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-secky-blue-50 flex items-center justify-center text-secky-blue-600 shrink-0">
            <Mail size={18} />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-secky-blue-900">Vous préférez l'email ?</p>
            <p className="text-xs text-neutral-500 mt-0.5">
              Écrivez-nous directement à{" "}
              <a href="mailto:support@seckypay.bf" className="font-mono font-bold text-secky-blue-600 hover:underline">
                support@seckypay.bf
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
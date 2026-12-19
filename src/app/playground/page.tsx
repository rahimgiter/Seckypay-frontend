"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Play, Loader2, Copy, Check, Terminal, Code2, AlertTriangle, CheckCircle2, XCircle, Clock, Zap } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import BottomNav from "@/components/BottomNav";

type Endpoint = {
  id: string;
  method: "GET" | "POST";
  path: string;
  label: string;
  desc: string;
  body: string;
};

const ENDPOINTS: Endpoint[] = [
  {
    id: "collect",
    method: "POST",
    path: "/v1/collect",
    label: "Creer un paiement",
    desc: "Encaissement via Mobile Money",
    body: '{\n  "amount": 15000,\n  "currency": "XOF",\n  "channel": "orange_money",\n  "reference": "cmd-2026-00123",\n  "callback_url": "https://mon-app.bf/webhooks/seckypay"\n}',
  },
  {
    id: "payout",
    method: "POST",
    path: "/v1/payout",
    label: "Envoyer un decaissement",
    desc: "Transfert vers un beneficiaire",
    body: '{\n  "amount": 7500,\n  "currency": "XOF",\n  "channel": "moov_money",\n  "beneficiary": "+22670000000",\n  "reference": "pay-2026-00456"\n}',
  },
  {
    id: "withdraw",
    method: "POST",
    path: "/v1/withdraw",
    label: "Retrait marchand",
    desc: "Retrait vers votre propre numero verifie",
    body: '{\n  "amount": 100000,\n  "currency": "XOF",\n  "destination": "+22676000000",\n  "label": "Retrait marchand verifie"\n}',
  },
  {
    id: "tx-list",
    method: "GET",
    path: "/v1/transactions",
    label: "Lister les transactions",
    desc: "Liste paginee des transactions",
    body: "{}",
  },
  {
    id: "tx-get",
    method: "GET",
    path: "/v1/transactions/tx_8f3a2b",
    label: "Detail d'une transaction",
    desc: "Verifier le statut reel",
    body: "{}",
  },
];

type ApiResponse = {
  status: number;
  statusText: string;
  headers: Record<string, string>;
  body: any;
  error?: string;
  durationMs: number;
};

export default function PlaygroundPage() {
  const [selected, setSelected] = useState<Endpoint>(ENDPOINTS[0]);
  const [bodyText, setBodyText] = useState(ENDPOINTS[0].body);
  const [sending, setSending] = useState(false);
  const [response, setResponse] = useState<ApiResponse | null>(null);
  const [parseError, setParseError] = useState<string | null>(null);
  const [copied, setCopied] = useState("");

  function selectEndpoint(ep: Endpoint) {
    setSelected(ep);
    setBodyText(ep.body);
    setResponse(null);
    setParseError(null);
  }

  async function handleSend() {
    let payload: any = {};
    if (selected.method === "POST") {
      try {
        payload = bodyText.trim() ? JSON.parse(bodyText) : {};
        setParseError(null);
      } catch (e: any) {
        setParseError("JSON invalide : " + (e?.message || "erreur de syntaxe"));
        return;
      }
    }
    setSending(true);
    setResponse(null);
    try {
      const res = await fetch("/api/playground", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          method: selected.method,
          path: selected.path,
          payload,
        }),
      });
      const j = await res.json();
      setResponse(j);
    } catch (e: any) {
      setResponse({
        status: 0,
        statusText: "Network error",
        headers: {},
        body: null,
        error: e?.message || "network_error",
        durationMs: 0,
      });
    } finally {
      setSending(false);
    }
  }

  function copy(text: string, tag: string) {
    navigator.clipboard.writeText(text);
    setCopied(tag);
    setTimeout(() => setCopied(""), 1500);
  }

  function copyCurl() {
    const cmd = "curl -X " + selected.method + " 'https://api.seckypay.bf" + selected.path + "' \\\n  -H 'Authorization: Bearer sk_sandbox_...' \\\n  -H 'Content-Type: application/json'" + (selected.method === "POST" ? " \\\n  -d '" + bodyText.replace(/\n/g, " ") + "'" : "");
    copy(cmd, "curl");
  }

  const methodColor = (m: string) => m === "GET" ? "bg-blue-50 text-blue-700 border-blue-200" : "bg-emerald-50 text-emerald-700 border-emerald-200";
  const statusColor = (s: number) => s >= 200 && s < 300 ? "text-status-success" : s >= 400 ? "text-status-error" : "text-amber-600";
  const statusBg = (s: number) => s >= 200 && s < 300 ? "bg-emerald-50 border-emerald-200" : s >= 400 ? "bg-red-50 border-red-200" : "bg-amber-50 border-amber-200";

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      <Sidebar />
      <main className="flex-1 md:ml-64 pb-32 md:pb-8">
        <header className="pt-8 pb-4 px-5 md:px-8 flex items-center gap-4">
          <Link href="/dashboard" className="w-10 h-10 flex items-center justify-center bg-white border border-neutral-200 text-secky-blue-900 rounded-full md:hidden">
            <ArrowLeft size={20} />
          </Link>
          <div className="flex-1">
            <h1 className="text-2xl font-extrabold text-secky-blue-900 tracking-tight">Playground</h1>
            <p className="text-sm text-neutral-500 font-medium mt-1">Testez l&apos;API en Sandbox</p>
          </div>
          <div className="hidden md:flex items-center gap-2 h-10 px-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-700 text-xs font-bold">
            <Zap size={14} /> Mode Sandbox
          </div>
        </header>

        <div className="px-5 md:px-8 mt-4 max-w-6xl mx-auto grid lg:grid-cols-[280px_1fr] gap-4">
          {/* Colonne endpoints */}
          <div className="space-y-2">
            <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider px-1">Endpoints disponibles</p>
            {ENDPOINTS.map(ep => {
              const on = selected.id === ep.id;
              return (
                <button
                  key={ep.id}
                  onClick={() => selectEndpoint(ep)}
                  className={"w-full text-left p-3 rounded-xl border-2 transition-all " + (on ? "border-secky-blue-600 bg-secky-blue-50" : "border-neutral-200 bg-white hover:border-neutral-300")}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className={"text-[10px] font-bold px-1.5 py-0.5 rounded border " + methodColor(ep.method)}>{ep.method}</span>
                    <code className="text-[11px] font-mono text-secky-blue-900 truncate">{ep.path}</code>
                  </div>
                  <p className="text-xs font-bold text-secky-blue-900 leading-tight">{ep.label}</p>
                  <p className="text-[10px] text-neutral-500 mt-0.5">{ep.desc}</p>
                </button>
              );
            })}
          </div>

          {/* Colonne principale */}
          <div className="space-y-4">
            {/* Requete */}
            <div className="bg-white rounded-2xl border border-neutral-100 overflow-hidden">
              <div className="p-4 border-b border-neutral-100 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className={"text-xs font-bold px-2 py-1 rounded border " + methodColor(selected.method)}>{selected.method}</span>
                  <code className="text-sm font-mono text-secky-blue-900 truncate">{selected.path}</code>
                </div>
                <button onClick={copyCurl} className="text-xs font-bold text-neutral-500 hover:text-secky-blue-600 inline-flex items-center gap-1 shrink-0">
                  {copied === "curl" ? <Check size={12} className="text-status-success" /> : <Copy size={12} />}
                  cURL
                </button>
              </div>
              <div className="p-4 border-b border-neutral-100 bg-neutral-50">
                <div className="flex items-center gap-2 text-[11px] font-mono text-neutral-500 mb-1">
                  <Terminal size={12} /> Headers
                </div>
                <div className="space-y-0.5 text-[11px] font-mono text-neutral-600">
                  <div>Authorization: Bearer <span className="text-secky-blue-600">sk_sandbox_***</span></div>
                  <div>Content-Type: application/json</div>
                  <div>Idempotency-Key: <span className="text-neutral-400">auto</span></div>
                </div>
              </div>
              {selected.method === "POST" && (
                <div className="p-4">
                  <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-2">Body (JSON)</label>
                  <textarea
                    value={bodyText}
                    onChange={e => setBodyText(e.target.value)}
                    rows={10}
                    spellCheck={false}
                    className="w-full p-3 bg-[#0A1633] text-emerald-300 font-mono text-xs rounded-xl border border-neutral-800 focus:outline-none focus:border-secky-blue-600 resize-none"
                  />
                  {parseError && (
                    <p className="mt-2 text-xs text-status-error font-medium flex items-center gap-1">
                      <AlertTriangle size={12} /> {parseError}
                    </p>
                  )}
                </div>
              )}
              <div className="p-4 border-t border-neutral-100 bg-neutral-50 flex items-center justify-between gap-3">
                <p className="text-[11px] text-neutral-500 font-medium">Les reponses sont simulees (Sandbox).</p>
                <button
                  onClick={handleSend}
                  disabled={sending}
                  className="inline-flex items-center gap-2 h-11 px-6 bg-secky-blue-600 text-white font-bold text-sm rounded-xl hover:bg-secky-blue-800 transition-colors disabled:opacity-50 shadow-lg shadow-secky-blue-600/20"
                >
                  {sending ? <Loader2 size={16} className="animate-spin" /> : <Play size={16} />}
                  {sending ? "Envoi..." : "Envoyer"}
                </button>
              </div>
            </div>

            {/* Reponse */}
            {response && (
              <div className="bg-white rounded-2xl border border-neutral-100 overflow-hidden">
                <div className="p-4 border-b border-neutral-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {response.status >= 200 && response.status < 300 ? <CheckCircle2 size={16} className="text-status-success" /> : <XCircle size={16} className="text-status-error" />}
                    <span className={"text-sm font-bold " + statusColor(response.status)}>
                      {response.status} {response.statusText}
                    </span>
                    <span className="text-xs text-neutral-400 font-mono flex items-center gap-1 ml-2">
                      <Clock size={11} /> {response.durationMs}ms
                    </span>
                  </div>
                  <button onClick={() => copy(JSON.stringify(response.body, null, 2), "res")} className="text-xs font-bold text-neutral-500 hover:text-secky-blue-600 inline-flex items-center gap-1">
                    {copied === "res" ? <Check size={12} className="text-status-success" /> : <Copy size={12} />}
                    Copier
                  </button>
                </div>
                <div className="p-4 border-b border-neutral-100 bg-neutral-50">
                  <div className="flex items-center gap-2 text-[11px] font-mono text-neutral-500 mb-1">
                    <Terminal size={12} /> Response Headers
                  </div>
                  <div className="space-y-0.5 text-[11px] font-mono text-neutral-600">
                    {Object.entries(response.headers || {}).map(([k, v]) => (
                      <div key={k}>{k}: <span className="text-secky-blue-600">{v}</span></div>
                    ))}
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 text-[11px] font-mono text-neutral-500 mb-2">
                    <Code2 size={12} /> Response Body
                  </div>
                  <pre className="p-3 bg-[#0A1633] text-emerald-300 font-mono text-xs rounded-xl overflow-x-auto whitespace-pre">
{JSON.stringify(response.body, null, 2)}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
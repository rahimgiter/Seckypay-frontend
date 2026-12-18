"use client";
import { useState } from "react";
import { Check, Copy, Terminal, ShieldCheck } from "lucide-react";

type TabKey = "collect" | "payout" | "withdraw";

const TABS: Record<TabKey, { label: string; method: string; endpoint: string; body: string; note: string }> = {
  collect: {
    label: "COLLECT",
    method: "POST",
    endpoint: "/v1/collect",
    body: `{
  "amount": 15000,
  "currency": "XOF",
  "channel": "orange_money",
  "reference": "cmd-2026-00123",
  "callback_url": "https://app.bf/webhooks/seckypay"
}`,
    note: "202 Accepted · Idempotent · Statut final via webhook signé",
  },
  payout: {
    label: "PAYOUT",
    method: "POST",
    endpoint: "/v1/payout",
    body: `{
  "amount": 7500,
  "currency": "XOF",
  "channel": "moov_money",
  "beneficiary": "+22670XXXXXX",
  "reference": "pay-2026-00456"
}`,
    note: "Bénéficiaire vérifié · Reprise auto sur timeout",
  },
  withdraw: {
    label: "WITHDRAWAL",
    method: "POST",
    endpoint: "/v1/withdraw",
    body: `{
  "amount": 100000,
  "currency": "XOF",
  "destination": "+22676XXXXXX",
  "label": "Retrait marchand vérifié"
}`,
    note: "Uniquement vers numéro Mobile Money du marchand vérifié",
  },
};

export default function ApiTerminal() {
  const [tab, setTab] = useState<TabKey>("collect");
  const [copied, setCopied] = useState(false);
  const current = TABS[tab];

  const copyCode = () => {
    const text = `${current.method} ${current.endpoint}\nAuthorization: Bearer sk_live_***\nContent-Type: application/json\n\n${current.body}`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="rounded-2xl bg-[#08142B] border border-white/10 shadow-2xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/[0.02]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-status-error" />
          <span className="w-2.5 h-2.5 rounded-full bg-status-warning" />
          <span className="w-2.5 h-2.5 rounded-full bg-status-success" />
          <span className="ml-2 text-xs font-mono text-white/50 flex items-center gap-1.5">
            <Terminal size={13} /> seckypay-api.http
          </span>
        </div>
        <button
          onClick={copyCode}
          className="inline-flex items-center gap-1.5 text-xs text-white/60 hover:text-white px-2 py-1 rounded-md hover:bg-white/10 transition-colors"
        >
          {copied ? <Check size={13} className="text-status-success" /> : <Copy size={13} />}
          {copied ? "Copié" : "Copier"}
        </button>
      </div>

      <div className="flex border-b border-white/10 bg-white/[0.015]">
        {(Object.keys(TABS) as TabKey[]).map((k) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={`px-4 py-2.5 text-[11px] font-bold tracking-wider transition-colors border-b-2 ${
              tab === k
                ? "text-secky-cyan-400 border-secky-cyan-400 bg-white/[0.03]"
                : "text-white/45 border-transparent hover:text-white/80"
            }`}
          >
            {TABS[k].label}
          </button>
        ))}
      </div>

      <div className="p-5 font-mono text-xs md:text-[13px] leading-relaxed text-white/90 overflow-x-auto">
        <div>
          <span className="text-secky-cyan-400 font-bold">{current.method}</span>{" "}
          <span className="text-white">{current.endpoint}</span>
        </div>
        <div className="text-white/40 mt-0.5">Authorization: Bearer sk_live_***</div>
        <div className="text-white/40">Content-Type: application/json</div>
        <pre className="mt-3 text-emerald-300/90 whitespace-pre">{current.body}</pre>
      </div>

      <div className="px-5 py-3 border-t border-white/10 bg-white/[0.02] flex items-center justify-between gap-2 text-[11px] text-white/60">
        <span className="flex items-center gap-1.5">
          <ShieldCheck size={13} className="text-secky-cyan-400" />
          {current.note}
        </span>
      </div>
    </div>
  );
}
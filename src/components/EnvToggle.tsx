"use client";
import { useEnv } from "@/contexts/EnvContext";
import { FlaskConical, Zap } from "lucide-react";

export default function EnvToggle({ compact = false }: { compact?: boolean }) {
  const { env, setEnv } = useEnv();

  if (compact) {
    return (
      <button
        onClick={() => setEnv(env === "sandbox" ? "production" : "sandbox")}
        className={"inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-xs font-bold transition-colors " + (env === "sandbox" ? "bg-amber-100 text-amber-800 hover:bg-amber-200" : "bg-emerald-100 text-status-success hover:bg-emerald-200")}
      >
        {env === "sandbox" ? <><FlaskConical size={12} /> Sandbox</> : <><Zap size={12} /> Production</>}
      </button>
    );
  }

  return (
    <div className="inline-flex items-center rounded-xl bg-neutral-100 p-1 border border-neutral-200">
      <button
        onClick={() => setEnv("sandbox")}
        className={"inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-xs font-bold transition-all " + (env === "sandbox" ? "bg-white text-amber-700 shadow-sm" : "text-neutral-500 hover:text-secky-blue-900")}
      >
        <FlaskConical size={13} /> Sandbox
      </button>
      <button
        onClick={() => setEnv("production")}
        className={"inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-xs font-bold transition-all " + (env === "production" ? "bg-white text-status-success shadow-sm" : "text-neutral-500 hover:text-secky-blue-900")}
      >
        <Zap size={13} /> Production
      </button>
    </div>
  );
}
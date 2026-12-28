"use client";
import { useEnv } from "@/contexts/EnvContext";
import { usePathname } from "next/navigation";
import { FlaskConical, ArrowRight, ShieldCheck } from "lucide-react";

const SHOW_ON = [
  "/dashboard","/transactions","/api-keys","/webhooks","/logs","/playground",
  "/finances","/rapports","/facturation","/compliance","/equipe","/marque",
  "/notifications","/parametres","/profil",
];

export default function EnvBanner() {
  const { isSandbox, setEnv } = useEnv();
  const pathname = usePathname();

  if (!isSandbox) return null;
  if (!SHOW_ON.some(h => pathname === h || pathname.startsWith(h + "/"))) return null;

  function goProduction() {
    if (typeof window !== "undefined" && confirm("Passer en mode Production ? Les transactions seront réelles et débitées.")) {
      setEnv("production");
    }
  }

  return (
    <div className="sticky top-0 z-40 md:ml-64">
      <div className="relative overflow-hidden bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 text-white shadow-md">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.6) 0, transparent 40%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.4) 0, transparent 40%)" }} />
        <div className="relative max-w-7xl mx-auto px-4 py-2 flex flex-wrap items-center justify-center gap-2 md:gap-3 text-[11px] md:text-xs font-bold">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-sm border border-white/25 px-2.5 py-1">
            <FlaskConical size={13} />
            MODE SANDBOX
          </span>
          <span className="hidden sm:inline">Aucune transaction réelle n&apos;est effectuée</span>
          <span className="sm:hidden">Transactions simulées</span>
          <button
            onClick={goProduction}
            className="inline-flex items-center gap-1 rounded-lg bg-white text-amber-700 px-2.5 py-1 text-[10px] md:text-[11px] font-extrabold hover:bg-white/90 transition-all shadow-sm"
          >
            Passer en Production <ArrowRight size={11} />
          </button>
          <a href="/compliance" className="hidden md:inline-flex items-center gap-1 text-white/85 underline decoration-white/40 hover:text-white">
            <ShieldCheck size={12} /> Vérifier mon dossier
          </a>
        </div>
      </div>
    </div>
  );
}
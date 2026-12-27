"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

const NAV = [
  { href: "#piliers",    label: "Flux" },
  { href: "#dev",        label: "API & SDK" },
  { href: "#pricing",    label: "Tarifs" },
  { href: "#kyc",        label: "Conformité" },
  { href: "#cartes",     label: "Cartes" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [healthy, setHealthy] = useState<boolean | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/status", { cache: "no-store" })
      .then((r) => r.json())
      .then((j) => { if (!cancelled) setHealthy(j.overall === "operational"); })
      .catch(() => { if (!cancelled) setHealthy(null); });
    return () => { cancelled = true; };
  }, []);

  const dotCls =
    healthy === true ? "bg-status-success" :
    healthy === false ? "bg-amber-400" :
    "bg-neutral-300";

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 md:px-6 pt-3">
      <nav className="mx-auto max-w-7xl rounded-2xl border border-secky-blue-100/90 bg-white/85 backdrop-blur-xl shadow-[0_10px_35px_-15px_rgba(11,31,90,0.22)]">
        <div className="flex items-center justify-between px-4 md:px-6 h-15">
          <Link href="/" className="flex items-center gap-2.5">
            <img src="/logo.png" alt="SeckyPay" className="h-8 w-auto" />
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-secky-blue-50 border border-secky-blue-100 px-2.5 py-0.5 text-[10px] font-semibold text-secky-blue-800">
              <span className="w-1.5 h-1.5 rounded-full bg-status-success animate-pulse" />
              BF · XOF
            </span>
          </Link>

          <ul className="hidden lg:flex items-center gap-7 text-sm font-medium text-ink/75">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-secky-blue-600 transition-colors">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-1">
            <Link
              href="/status"
              title={healthy === true ? "Tous les services sont opérationnels" : healthy === false ? "Certains services sont dégradés" : "État des services"}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-ink/70 hover:text-secky-blue-600 transition-colors"
            >
              <span className={"w-2 h-2 rounded-full " + dotCls + (healthy === true ? " animate-pulse" : "")} />
              <span className="hidden lg:inline">Statut</span>
            </Link>
            <Link
              href="/login"
              className="text-sm font-medium text-ink/70 hover:text-secky-blue-600 px-3 py-2 transition-colors"
            >
              Connexion
            </Link>
            <Link
              href="/signup"
              className="ml-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-white bg-secky-blue-600 hover:bg-secky-blue-800 px-4 py-2 rounded-xl transition-all shadow-md shadow-secky-blue-600/20"
            >
              Obtenir une clé API
              <ArrowRight size={14} />
            </Link>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 text-ink rounded-lg hover:bg-secky-blue-50"
            aria-label="Menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {open && (
          <div className="md:hidden border-t border-secky-blue-100 px-4 py-4 space-y-1 bg-white/95 rounded-b-2xl">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="block py-2.5 text-sm font-medium text-ink/80 hover:text-secky-blue-600"
              >
                {n.label}
              </Link>
            ))}
            <div className="pt-3 mt-2 border-t border-secky-blue-100 space-y-1">
              <Link href="/status" onClick={() => setOpen(false)} className="flex items-center gap-2 py-2.5 text-sm font-medium text-ink/80 hover:text-secky-blue-600">
                <span className={"w-2 h-2 rounded-full " + dotCls} />
                État des services
              </Link>
              <Link href="/support" onClick={() => setOpen(false)} className="block py-2.5 text-sm font-medium text-ink/80 hover:text-secky-blue-600">
                Support
              </Link>
            </div>
            <div className="pt-3 border-t border-secky-blue-100 flex gap-2">
              <Link href="/login" className="flex-1 text-center py-2.5 text-sm font-medium border border-secky-blue-100 rounded-xl">
                Connexion
              </Link>
              <Link href="/signup" className="flex-1 text-center py-2.5 text-sm font-semibold text-white bg-secky-blue-600 rounded-xl">
                Sandbox
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
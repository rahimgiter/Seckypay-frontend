"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV = [
  { href: "#piliers",  label: "Flux" },
  { href: "#reseaux",  label: "Réseaux" },
  { href: "#dev",      label: "API" },
  { href: "#pricing",  label: "Tarifs" },
  { href: "#kyc",      label: "Conformité" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 md:px-6 pt-3">
      <nav className="mx-auto max-w-7xl rounded-2xl border border-secky-blue-100 bg-white/85 backdrop-blur-xl shadow-[0_8px_30px_-12px_rgba(11,31,90,0.15)]">
        <div className="flex items-center justify-between px-4 md:px-6 h-14">
          <Link href="/" className="flex items-center gap-2">
            <img src="/logo.png" alt="SeckyPay" className="h-8 w-auto" />
          </Link>
          <ul className="hidden md:flex items-center gap-7 text-sm font-medium text-ink/80">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-secky-blue-600 transition-colors">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="hidden md:flex items-center gap-2">
            <Link href="/login" className="text-sm font-medium text-ink/70 hover:text-ink px-3 py-2 transition-colors">
              Connexion
            </Link>
            <Link href="/signup" className="text-sm font-semibold text-white bg-secky-blue-600 hover:bg-secky-blue-800 px-4 py-2 rounded-xl transition-colors">
              Sandbox
            </Link>
          </div>
          <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-ink" aria-label="Menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {open && (
          <div className="md:hidden border-t border-secky-blue-100 px-4 py-4 space-y-1">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="block py-2 text-sm font-medium text-ink/80"
              >
                {n.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-secky-blue-100 flex gap-2">
              <Link href="/login" className="flex-1 text-center py-2 text-sm font-medium border border-secky-blue-100 rounded-xl">
                Connexion
              </Link>
              <Link href="/signup" className="flex-1 text-center py-2 text-sm font-semibold text-white bg-secky-blue-600 rounded-xl">
                Sandbox
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
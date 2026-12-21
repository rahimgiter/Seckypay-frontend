"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Menu, X, LayoutDashboard, TrendingUp, Bell, Layers,
  Palette, Settings, Plug, Globe, ClipboardCheck, Building2,
  Network, AlertTriangle, ScrollText, Users,
} from "lucide-react";

const NAV_SECTIONS = [
  {
    title: "Pilotage",
    items: [
      { href: "/admin", label: "Vue d'ensemble", icon: LayoutDashboard, exact: true },
      { href: "/admin/onboarding", label: "Onboarding KYC", icon: ClipboardCheck },
      { href: "/admin/companies", label: "Entreprises", icon: Building2 },
      { href: "/admin/transactions", label: "Transactions", icon: TrendingUp },
    ],
  },
  {
    title: "Opérations",
    items: [
      { href: "/admin/connectors", label: "Connecteurs", icon: Network },
      { href: "/admin/incidents", label: "Incidents", icon: AlertTriangle },
      { href: "/admin/audit", label: "Audit", icon: ScrollText },
    ],
  },
  {
    title: "Configuration",
    items: [
      { href: "/admin/team", label: "Équipe", icon: Users },
      { href: "/admin/notifications", label: "Notifications", icon: Bell },
      { href: "/admin/plans", label: "Plans & commissions", icon: Layers },
      { href: "/admin/brands", label: "Brands", icon: Palette },
      { href: "/admin/integrations", label: "Intégrations", icon: Plug },
      { href: "/admin/settings", label: "Paramètres", icon: Settings },
    ],
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  function isActive(href: string, exact?: boolean) {
    if (exact) return pathname === href;
    return pathname === href || pathname.startsWith(href + "/");
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 w-10 h-10 rounded-xl bg-white border border-neutral-200 shadow-lg flex items-center justify-center text-secky-blue-900"
        aria-label="Ouvrir le menu"
      >
        <Menu size={18} />
      </button>

      {open && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/40"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={
          "fixed md:sticky top-0 left-0 z-50 h-screen w-64 bg-white border-r border-neutral-100 flex flex-col shrink-0 transition-transform md:translate-x-0 " +
          (open ? "translate-x-0" : "-translate-x-full")
        }
      >
        <div className="h-16 flex items-center justify-between px-5 border-b border-neutral-100 shrink-0">
          <Link href="/admin" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-secky-blue-600 to-secky-blue-400 flex items-center justify-center text-white font-extrabold text-xs shadow-md shadow-secky-blue-600/20">
              SP
            </div>
            <div>
              <p className="text-sm font-extrabold text-secky-blue-900 leading-none">SeckyPay</p>
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider mt-1">Admin</p>
            </div>
          </Link>
          <button
            onClick={() => setOpen(false)}
            className="md:hidden w-8 h-8 rounded-lg hover:bg-neutral-100 flex items-center justify-center text-neutral-400"
            aria-label="Fermer le menu"
          >
            <X size={16} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-5">
          {NAV_SECTIONS.map(section => (
            <div key={section.title}>
              <p className="px-3 text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-2">
                {section.title}
              </p>
              <div className="space-y-1">
                {section.items.map(item => {
                  const active = isActive(item.href, item.exact);
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={
                        "flex items-center gap-3 h-11 px-3 rounded-xl text-sm font-bold transition-colors " +
                        (active
                          ? "bg-secky-blue-600 text-white shadow-md shadow-secky-blue-600/20"
                          : "text-neutral-600 hover:bg-neutral-100 hover:text-secky-blue-900")
                      }
                    >
                      <Icon size={16} className="shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-3 border-t border-neutral-100 shrink-0">
          <Link
            href="/"
            className="flex items-center gap-3 h-10 px-3 rounded-xl text-xs font-bold text-neutral-500 hover:bg-neutral-100 hover:text-secky-blue-900 transition-colors"
          >
            <Globe size={14} /> Retour au site
          </Link>
        </div>
      </aside>
    </>
  );
}
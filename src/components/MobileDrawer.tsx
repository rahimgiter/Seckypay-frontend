"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { X, Home, Receipt, Key, Webhook, FileText, Code2, PieChart, TrendingUp, FileCheck, Users, Palette, Bell, User, HelpCircle, LogOut, Settings } from "lucide-react";
import BrandAvatar from "./BrandAvatar";
import { useBrand } from "@/contexts/BrandContext";

export default function MobileDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const router = useRouter();
  async function handleLogout() {
    try { await fetch("/api/auth/merchant/logout", { method: "POST" }); } catch {}
    router.push("/login");
  }
  const pathname = usePathname();
  const { branding } = useBrand();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => { document.body.style.overflow = "unset"; };
  }, [isOpen]);

  const operationsMenu = [
    { name: "Tableau de bord", href: "/dashboard", icon: Home },
    { name: "Transactions", href: "/transactions", icon: Receipt },
    { name: "API Keys", href: "/api-keys", icon: Key },
    { name: "Webhooks", href: "/webhooks", icon: Webhook },
    { name: "Logs API", href: "/logs", icon: FileText },
    { name: "Playground", href: "/playground", icon: Code2 },
  ];

  const businessMenu = [
    { name: "Finances", href: "/finances", icon: PieChart },
    { name: "Rapports", href: "/rapports", icon: TrendingUp },
    { name: "Conformité", href: "/compliance", icon: FileCheck },
  ];

  const settingsMenu = [
    { name: "Équipe", href: "/equipe", icon: Users },
    { name: "Ma Marque", href: "/marque", icon: Palette },
    { name: "Notifications", href: "/notifications", icon: Bell },
    { name: "Paramètres", href: "/parametres", icon: Settings },
  ];

  const supportMenu = [
    { name: "Mon Profil", href: "/profil", icon: User },
  ];

  const renderLink = (item: any) => {
    const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
    const cls = "flex items-center gap-3 px-3 py-2.5 rounded-xl font-semibold text-sm transition-all " + (isActive ? "bg-secky-blue-50 text-secky-blue-600" : "text-neutral-600 hover:bg-neutral-50");
    const iconCls = isActive ? "text-secky-blue-600" : "text-neutral-400";
    return (
      <Link key={item.name} href={item.href} onClick={onClose} className={cls}>
        <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} className={iconCls} />
        {item.name}
      </Link>
    );
  };

  if (!isOpen) return null;

  const drawerCls = "md:hidden fixed top-0 right-0 bottom-0 w-[85%] max-w-sm bg-white z-[95] shadow-2xl transform transition-transform duration-300 ease-out flex flex-col " + (isOpen ? "translate-x-0" : "translate-x-full");

  return (
    <>
      <div className="md:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-[90] animate-fade-in" onClick={onClose}></div>
      <div className={drawerCls}>
        <div className="bg-white p-6 border-b border-neutral-100 relative shadow-sm z-10">
          <div className="flex justify-between items-start mb-6">
            <Link href="/" onClick={onClose}>
              <img src={branding.logoDataUrl || "/logo.png"} alt={branding.brandName} className="h-8 w-auto object-contain max-w-[140px]" />
            </Link>
            <button onClick={onClose} className="w-9 h-9 bg-neutral-100 border border-neutral-200 rounded-full flex items-center justify-center text-secky-blue-900 hover:bg-neutral-200 transition-all">
              <X size={18} />
            </button>
          </div>
          <div className="flex items-center gap-3">
            <BrandAvatar size="lg" showRing />
            <div>
              <p className="font-bold text-secky-blue-900 text-base">{branding.brandName}</p>
              <p className="text-xs text-neutral-500 font-medium">Admin d&apos;entreprise</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
          <div>
            <p className="px-3 mb-2 text-[10px] font-bold text-neutral-400 uppercase tracking-wider">{"Opérations API"}</p>
            <div className="space-y-1">{operationsMenu.map(renderLink)}</div>
          </div>
          <div>
            <p className="px-3 mb-2 text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Business</p>
            <div className="space-y-1">{businessMenu.map(renderLink)}</div>
          </div>
          <div>
            <p className="px-3 mb-2 text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Configuration</p>
            <div className="space-y-1">{settingsMenu.map(renderLink)}</div>
          </div>
          <div>
            <p className="px-3 mb-2 text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Support</p>
            <div className="space-y-1">{supportMenu.map(renderLink)}</div>
          </div>
        </div>

        <div className="p-4 border-t border-neutral-100 bg-white">
          <button onClick={handleLogout} type="button" className="mt-2 w-full flex items-center gap-3 px-3 py-2 rounded-xl font-semibold text-xs text-neutral-500 hover:bg-red-50 hover:text-status-error transition-all"><LogOut size={16} />{"Déconnexion"}</button>
          <p className="text-center text-[10px] text-neutral-400 font-medium mt-3">
            {branding.brandName} {"·"} Propuls{"é"} par SeckyPay
          </p>
        </div>
      </div>
    </>
  );
}

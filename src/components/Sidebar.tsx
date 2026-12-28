"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Home, Receipt, Key, Webhook, FileText, Code2, PieChart, TrendingUp, FileCheck, Users, Bell, Settings, Palette, User, LogOut } from "lucide-react";
import BrandAvatar from "./BrandAvatar";
import { useBrand, clearBrandCache } from "@/contexts/BrandContext";

type MerchantUser = {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  profileType: "startup" | "entreprise";
  status: string;
};

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { branding } = useBrand();
  const [user, setUser] = useState<MerchantUser | null>(null);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    fetch("/api/auth/merchant/me", { cache: "no-store" })
      .then(r => r.ok ? r.json() : null)
      .then(j => { if (j?.user) setUser(j.user); })
      .catch(() => {});
  }, []);

  async function handleLogout() {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await fetch("/api/auth/merchant/logout", { method: "POST" });
    } catch {}
    clearBrandCache();
    router.push("/login");
  }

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
    { name: "Facturation", href: "/facturation", icon: FileText },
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
    const cls = "flex items-center gap-3 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all " + (isActive ? "bg-secky-blue-600 text-white shadow-md shadow-secky-blue-600/20" : "text-neutral-500 hover:bg-neutral-50 hover:text-secky-blue-900");
    return (
      <Link key={item.name} href={item.href} className={cls}>
        <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
        {item.name}
      </Link>
    );
  };

  const initials = user?.fullName
    ? user.fullName.split(/\s+/).map(s => s[0]).filter(Boolean).slice(0, 2).join("").toUpperCase()
    : "…";
  const roleLabel = user?.profileType === "startup" ? "Marchand · Startup" : "Marchand";

  return (
    <aside className="hidden md:flex flex-col w-64 h-screen bg-white border-r border-neutral-100 shadow-[4px_0_24px_rgba(0,0,0,0.02)] fixed left-0 top-0 z-50">
      <div className="p-6 flex items-center gap-3 border-b border-neutral-100">
        <BrandAvatar size="md" rounded="xl" />
        <p className="font-extrabold text-secky-blue-900 text-base truncate">{branding.brandName}</p>
      </div>

      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
        <div>
          <p className="px-4 mb-2 text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Opérations API</p>
          <div className="space-y-1">{operationsMenu.map(renderLink)}</div>
        </div>
        <div>
          <p className="px-4 mb-2 text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Business</p>
          <div className="space-y-1">{businessMenu.map(renderLink)}</div>
        </div>
        <div>
          <p className="px-4 mb-2 text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Configuration</p>
          <div className="space-y-1">{settingsMenu.map(renderLink)}</div>
        </div>
        <div>
          <p className="px-4 mb-2 text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Support</p>
          <div className="space-y-1">{supportMenu.map(renderLink)}</div>
        </div>
      </div>

      <div className="p-4 border-t border-neutral-100">
        <Link href="/profil" className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-neutral-50 transition-all cursor-pointer">
          <div className="w-9 h-9 rounded-full bg-secky-blue-600 text-white font-extrabold text-xs flex items-center justify-center shrink-0">
            {initials}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-secky-blue-900 truncate">{user?.fullName || "Mon compte"}</p>
            <p className="text-xs text-neutral-500 font-medium">{roleLabel}</p>
          </div>
        </Link>
        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="mt-2 w-full flex items-center gap-3 px-3 py-2 rounded-xl font-semibold text-xs text-neutral-500 hover:bg-red-50 hover:text-status-error transition-all disabled:opacity-50"
        >
          <LogOut size={16} />
          {loggingOut ? "Déconnexion..." : "Déconnexion"}
        </button>
      </div>
    </aside>
  );
}
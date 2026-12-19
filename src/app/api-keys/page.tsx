"use client";
import Link from "next/link";
import { ArrowLeft, Construction } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import BottomNav from "@/components/BottomNav";

export default function Page() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      <Sidebar />
      <main className="flex-1 md:ml-64 pb-32 md:pb-8">
        <header className="pt-8 pb-4 px-5 md:px-8 flex items-center gap-4">
          <Link href="/dashboard" className="w-10 h-10 flex items-center justify-center bg-white border border-neutral-200 text-secky-blue-900 rounded-full md:hidden">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-2xl font-extrabold text-secky-blue-900 tracking-tight">API Keys</h1>
            <p className="text-sm text-neutral-500 font-medium mt-1">Gerez vos cles Sandbox et Production</p>
          </div>
        </header>
        <div className="px-5 md:px-8 mt-6 max-w-3xl mx-auto">
          <div className="bg-white rounded-[24px] shadow-sm border border-neutral-100 p-8 md:p-12 text-center">
            <div className="w-16 h-16 bg-secky-blue-50 rounded-2xl flex items-center justify-center text-secky-blue-600 mx-auto mb-4">
              <Construction size={32} />
            </div>
            <h2 className="text-xl font-extrabold text-secky-blue-900 mb-2">En construction</h2>
            <p className="text-sm text-neutral-500 font-medium max-w-md mx-auto">
              Cette page sera disponible dans la prochaine phase. Ref: CDC 2.3
            </p>
          </div>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
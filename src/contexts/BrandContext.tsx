"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Branding = {
  brandName: string;
  primaryColor: string;
  secondaryColor: string;
  logoDataUrl?: string;
  emailFooter?: string;
};

const DEFAULT: Branding = {
  brandName: "Mon entreprise",
  primaryColor: "#0049F5",
  secondaryColor: "#00C2FD",
};

type BrandContextValue = {
  branding: Branding;
  reload: () => Promise<void>;
  setBrandingLocal: (patch: Partial<Branding>) => void;
};

const BrandContext = createContext<BrandContextValue>({
  branding: DEFAULT,
  reload: async () => {},
  setBrandingLocal: () => {},
});

const CACHE_KEY = "seckypay_branding_cache";

export function BrandProvider({ children }: { children: ReactNode }) {
  const [branding, setBranding] = useState<Branding>(DEFAULT);

  // Hydrate depuis le cache local (évite le flash "Mon entreprise")
  useEffect(() => {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) setBranding({ ...DEFAULT, ...JSON.parse(cached) });
    } catch {}
  }, []);

  async function reload() {
    try {
      const res = await fetch("/api/merchant/branding", { cache: "no-store" });
      if (!res.ok) return;
      const j = await res.json();
      if (j.branding) {
        const b: Branding = {
          brandName: j.branding.brandName,
          primaryColor: j.branding.primaryColor,
          secondaryColor: j.branding.secondaryColor,
          logoDataUrl: j.branding.logoDataUrl,
          emailFooter: j.branding.emailFooter,
        };
        setBranding(b);
        try { localStorage.setItem(CACHE_KEY, JSON.stringify(b)); } catch {}
      }
    } catch {}
  }

  useEffect(() => { reload(); }, []);

  function setBrandingLocal(patch: Partial<Branding>) {
    setBranding(prev => {
      const next = { ...prev, ...patch };
      try { localStorage.setItem(CACHE_KEY, JSON.stringify(next)); } catch {}
      return next;
    });
  }

  return (
    <BrandContext.Provider value={{ branding, reload, setBrandingLocal }}>
      {children}
    </BrandContext.Provider>
  );
}

export function clearBrandCache() {
  try { localStorage.removeItem("seckypay_branding_cache"); } catch {}
}

export function useBrand() {
  return useContext(BrandContext);
}
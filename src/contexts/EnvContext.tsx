"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type EnvMode = "sandbox" | "production";

type EnvContextValue = {
  env: EnvMode;
  setEnv: (e: EnvMode) => void;
  isSandbox: boolean;
  isProduction: boolean;
};

const EnvContext = createContext<EnvContextValue>({
  env: "sandbox",
  setEnv: () => {},
  isSandbox: true,
  isProduction: false,
});

const STORAGE_KEY = "seckypay_env_mode";

export function EnvProvider({ children }: { children: ReactNode }) {
  const [env, setEnvState] = useState<EnvMode>("sandbox");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "sandbox" || stored === "production") setEnvState(stored);
    } catch {}
    setHydrated(true);
  }, []);

  function setEnv(e: EnvMode) {
    setEnvState(e);
    try { localStorage.setItem(STORAGE_KEY, e); } catch {}
  }

  return (
    <EnvContext.Provider
      value={{
        env,
        setEnv,
        isSandbox: env === "sandbox",
        isProduction: env === "production",
      }}
    >
      {children}
    </EnvContext.Provider>
  );
}

export function useEnv() {
  return useContext(EnvContext);
}
"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { useStoreSessionSync } from "@/hooks/use-store-session-sync";

type Panel = "cart" | "menu" | null;

type HeaderContextValue = {
  panel: Panel;
  openPanel: (panel: Exclude<Panel, null>) => void;
  closePanel: () => void;
  mobileSearchOpen: boolean;
  toggleMobileSearch: () => void;
  closeMobileSearch: () => void;
};

const HeaderContext = createContext<HeaderContextValue | null>(null);

export function HeaderProvider({ children }: { children: ReactNode }) {
  const [panel, setPanel] = useState<Panel>(null);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  useStoreSessionSync();

  const value = useMemo<HeaderContextValue>(
    () => ({
      panel,
      openPanel: (next) => {
        setPanel(next);
        setMobileSearchOpen(false);
      },
      closePanel: () => setPanel(null),
      mobileSearchOpen,
      toggleMobileSearch: () => setMobileSearchOpen((open) => !open),
      closeMobileSearch: () => setMobileSearchOpen(false),
    }),
    [panel, mobileSearchOpen],
  );

  return <HeaderContext.Provider value={value}>{children}</HeaderContext.Provider>;
}

export function useHeader() {
  const context = useContext(HeaderContext);
  if (!context) throw new Error("useHeader must be used inside HeaderProvider");
  return context;
}

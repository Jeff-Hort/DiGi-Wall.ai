"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

/**
 * DiGi-Wall.ai runs in two viewing modes:
 *  - "hud": eyewear-first heads-up display — minimal text, glanceable tiles,
 *    voice-first actions, high-contrast palette on translucent panels.
 *  - "app": standard responsive web/mobile app interface.
 *
 * Everything in the product should be usable in both modes; HUD is the
 * design gravity, App is the fallback/companion.
 */
export type ViewMode = "hud" | "app";

interface ModeCtx {
  mode: ViewMode;
  setMode: (m: ViewMode) => void;
  toggle: () => void;
}

const ModeContext = createContext<ModeCtx | null>(null);

const STORAGE_KEY = "digiwall.mode";

export function ModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<ViewMode>("hud");

  useEffect(() => {
    const saved = typeof window !== "undefined"
      ? (window.localStorage.getItem(STORAGE_KEY) as ViewMode | null)
      : null;
    if (saved === "hud" || saved === "app") setModeState(saved);
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.dataset.mode = mode;
    }
  }, [mode]);

  const setMode = (m: ViewMode) => {
    setModeState(m);
    if (typeof window !== "undefined") window.localStorage.setItem(STORAGE_KEY, m);
  };

  const value = useMemo<ModeCtx>(
    () => ({ mode, setMode, toggle: () => setMode(mode === "hud" ? "app" : "hud") }),
    [mode],
  );

  return <ModeContext.Provider value={value}>{children}</ModeContext.Provider>;
}

export function useMode() {
  const ctx = useContext(ModeContext);
  if (!ctx) throw new Error("useMode must be used within ModeProvider");
  return ctx;
}

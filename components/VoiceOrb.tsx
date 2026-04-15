"use client";

import { useEffect, useState } from "react";
import { useMode } from "./ModeProvider";

/**
 * Voice Orb — the primary input affordance for eyewear mode.
 * On glasses, users speak or pinch-tap. On the web app, the orb doubles as
 * a quick-action palette. This is a visual placeholder wired to state only;
 * real speech integration happens behind a feature flag.
 */
export function VoiceOrb() {
  const { mode } = useMode();
  const [listening, setListening] = useState(false);
  const [hint, setHint] = useState<string | null>(null);

  useEffect(() => {
    if (!listening) return;
    const samples = [
      "Try: \"Pay Jordan $18 for coffee\"",
      "Try: \"How's my budget this week?\"",
      "Try: \"Lock my card\"",
      "Try: \"Show me calm mode\"",
    ];
    let i = 0;
    setHint(samples[0]);
    const t = setInterval(() => {
      i = (i + 1) % samples.length;
      setHint(samples[i]);
    }, 1800);
    return () => clearInterval(t);
  }, [listening]);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-30 flex justify-center px-4">
      <div className="pointer-events-auto flex items-center gap-3">
        {listening && hint && (
          <div className="hud-panel max-w-xs px-3 py-2 text-xs text-hud-ink">
            <span className="text-hud-dim">Listening… </span>
            <span className="text-hud-mint">{hint}</span>
          </div>
        )}
        <button
          onClick={() => setListening((v) => !v)}
          aria-pressed={listening}
          aria-label="Toggle voice input"
          className={`relative h-14 w-14 rounded-full border border-hud-stroke backdrop-blur-hud transition ${
            listening
              ? "bg-hud-mint/20 shadow-glow"
              : "bg-white/5 shadow-hud hover:bg-white/10"
          }`}
        >
          <span
            className={`absolute inset-2 rounded-full ${
              listening ? "animate-breathe bg-hud-mint/40" : "bg-hud-sky/15"
            }`}
          />
          <span className="absolute inset-4 rounded-full bg-gradient-to-br from-white/30 to-transparent" />
          <span className="absolute inset-[22px] rounded-full bg-hud-ink/90" />
          <span className="sr-only">Voice</span>
        </button>
        <div className="hud-chip hidden md:inline-flex">
          <span className={`h-1.5 w-1.5 rounded-full ${mode === "hud" ? "bg-hud-mint" : "bg-hud-sky"}`} />
          {mode === "hud" ? "Gaze · Pinch · Voice" : "Tap · Type · Voice"}
        </div>
      </div>
    </div>
  );
}

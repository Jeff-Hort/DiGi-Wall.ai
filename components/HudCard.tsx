import React from "react";

interface HudCardProps {
  title?: string;
  eyebrow?: string;
  tone?: "neutral" | "mint" | "sky" | "violet" | "amber" | "rose";
  action?: React.ReactNode;
  className?: string;
  scanline?: boolean;
  children: React.ReactNode;
}

const toneRing: Record<NonNullable<HudCardProps["tone"]>, string> = {
  neutral: "",
  mint: "before:bg-hud-mint/40",
  sky: "before:bg-hud-sky/40",
  violet: "before:bg-hud-violet/40",
  amber: "before:bg-hud-amber/40",
  rose: "before:bg-hud-rose/40",
};

/**
 * HudCard — the atomic surface for both eyewear HUD and web app.
 * Glanceable, high-contrast, with a soft left accent "rail" that signals tone.
 */
export function HudCard({
  title,
  eyebrow,
  tone = "neutral",
  action,
  className = "",
  scanline = false,
  children,
}: HudCardProps) {
  return (
    <section
      className={`hud-panel group relative overflow-hidden p-5 before:absolute before:inset-y-4 before:left-0 before:w-[3px] before:rounded-r-full ${
        toneRing[tone]
      } ${scanline ? "hud-scanline" : ""} ${className}`}
    >
      {(title || eyebrow || action) && (
        <header className="mb-4 flex items-start justify-between gap-3">
          <div>
            {eyebrow && (
              <div className="mb-1 text-[10px] uppercase tracking-[0.22em] text-hud-dim">
                {eyebrow}
              </div>
            )}
            {title && <h3 className="text-lg font-semibold text-hud-ink">{title}</h3>}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </header>
      )}
      {children}
    </section>
  );
}

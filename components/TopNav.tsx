"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMode } from "./ModeProvider";

const links = [
  { href: "/", label: "Home" },
  { href: "/wallet", label: "Wallet" },
  { href: "/security", label: "Security" },
  { href: "/social", label: "Social" },
  { href: "/hud", label: "HUD Preview" },
] as const;

export function TopNav() {
  const pathname = usePathname();
  const { mode, toggle } = useMode();

  return (
    <header className="sticky top-3 z-20 mt-4 flex items-center justify-between gap-3 rounded-2xl border border-hud-stroke bg-hud-surface px-4 py-3 backdrop-blur-hud shadow-hud">
      <Link href="/" className="flex items-center gap-2.5">
        <LogoMark />
        <div className="leading-tight">
          <div className="text-[15px] font-semibold tracking-wide text-hud-ink">
            DiGi<span className="text-hud-mint">·</span>Wall
            <span className="text-hud-dim">.ai</span>
          </div>
          <div className="text-[10px] uppercase tracking-[0.22em] text-hud-dim">
            calm money · clear mind
          </div>
        </div>
      </Link>

      <nav className="hidden items-center gap-1 md:flex">
        {links.map((l) => {
          const active = pathname === l.href || (l.href !== "/" && pathname?.startsWith(l.href));
          return (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-lg px-3 py-1.5 text-sm transition ${
                active
                  ? "bg-white/10 text-hud-ink shadow-hud"
                  : "text-hud-dim hover:bg-white/5 hover:text-hud-ink"
              }`}
            >
              {l.label}
            </Link>
          );
        })}
      </nav>

      <button
        onClick={toggle}
        className="hud-btn text-xs"
        aria-label="Toggle viewing mode"
        title="Toggle between eyewear HUD mode and regular app mode"
      >
        <span
          className={`inline-block h-2 w-2 rounded-full ${
            mode === "hud" ? "bg-hud-mint animate-breathe" : "bg-hud-sky"
          }`}
        />
        {mode === "hud" ? "HUD · Eyewear" : "App · Screen"}
      </button>
    </header>
  );
}

function LogoMark() {
  return (
    <span
      aria-hidden
      className="relative inline-flex h-8 w-8 items-center justify-center rounded-xl border border-hud-stroke bg-gradient-to-br from-white/10 to-white/0 shadow-hud"
    >
      <span className="absolute inset-1 rounded-lg border border-hud-mint/40" />
      <span className="absolute inset-[6px] rounded-md bg-hud-mint/20 animate-breathe" />
      <span className="relative h-1.5 w-1.5 rounded-full bg-hud-mint shadow-glow" />
    </span>
  );
}

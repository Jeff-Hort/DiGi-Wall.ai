import Link from "next/link";
import { HudCard } from "@/components/HudCard";
import { Sparkline } from "@/components/Sparkline";
import { accounts, budgets, fmt, netWorthCents } from "@/lib/mockData";

/**
 * HUD Preview — simulates what DiGi-Wall.ai looks like projected onto
 * a pair of smart glasses (Meta Ray-Ban Display, Apple Vision, Snap Spectacles).
 *
 * Design rules:
 *  - One glance = one insight.
 *  - Peripheral placement (top bar + right column).
 *  - No chrome. No scrolling. No decisions required.
 *  - Every primary action is a voice phrase or pinch-tap.
 */
export default function HudPreviewPage() {
  const net = netWorthCents();
  const checking = accounts[0];

  return (
    <div className="flex flex-col gap-6">
      <HudCard
        eyebrow="Eyewear preview"
        title="How it looks on glasses"
        tone="sky"
        action={
          <Link href="/" className="hud-btn text-xs">
            ← Back to dashboard
          </Link>
        }
      >
        <p className="max-w-2xl text-sm text-hud-dim">
          This is a faithful simulation of the DiGi-Wall.ai overlay on Meta Ray-Ban
          Display / Vision-class eyewear. The panels hug the peripheral vision so the
          world stays centered. Say <span className="text-hud-mint">&ldquo;Hey Wall&rdquo;</span>{" "}
          or pinch your fingers to activate.
        </p>
      </HudCard>

      {/* Simulated lens viewport */}
      <div className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-[36px] border border-hud-stroke bg-gradient-to-b from-[#0b1320] via-[#06090f] to-[#0b1320] shadow-hud">
        {/* faux world behind the HUD */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(40% 60% at 30% 40%, rgba(124,200,255,0.10), transparent 60%)," +
              "radial-gradient(30% 40% at 75% 70%, rgba(255,210,122,0.08), transparent 60%)," +
              "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(0,0,0,0.4))",
          }}
        />
        {/* vignette */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            boxShadow: "inset 0 0 120px 40px rgba(0,0,0,0.8)",
          }}
        />

        {/* Lens boundary hint */}
        <div
          aria-hidden
          className="absolute inset-6 rounded-[28px] border border-hud-stroke/40"
        />

        {/* TOP PERIPHERAL BAR */}
        <div className="absolute left-1/2 top-6 flex -translate-x-1/2 items-center gap-3 rounded-full border border-hud-stroke bg-hud-surface px-4 py-2 text-[11px] backdrop-blur-hud">
          <span className="flex items-center gap-1.5 text-hud-mint">
            <span className="h-1.5 w-1.5 rounded-full bg-hud-mint animate-breathe" />
            Calm Shield
          </span>
          <span className="text-hud-dim">·</span>
          <span className="text-hud-ink">Net {fmt(net)}</span>
          <span className="text-hud-dim">·</span>
          <span className="text-hud-sky">Safe to spend {fmt(net * 0.04)}</span>
        </div>

        {/* LEFT: in-context prompt */}
        <div className="absolute bottom-10 left-10 max-w-[260px] hud-panel p-3 text-xs animate-drift">
          <div className="mb-1 text-[10px] uppercase tracking-[0.22em] text-hud-dim">
            Looking at · Blue Bottle
          </div>
          <div className="text-hud-ink">
            You&rsquo;ve spent <span className="text-hud-mint">$27.31</span> on coffee this week.
          </div>
          <div className="mt-1 text-hud-dim">
            Say <span className="text-hud-mint">&ldquo;tap to pay&rdquo;</span> or pinch to approve.
          </div>
        </div>

        {/* RIGHT: glance stack */}
        <div className="absolute right-6 top-1/2 flex w-[240px] -translate-y-1/2 flex-col gap-3">
          <LensTile
            eyebrow="Checking"
            title={fmt(checking.balanceCents)}
            sub={checking.name}
          >
            <div className="text-hud-mint/80">
              <Sparkline values={checking.trend} height={28} />
            </div>
          </LensTile>

          <LensTile eyebrow="Pulse" title="Food" sub="$273 / $400">
            <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-hud-mint"
                style={{
                  width: `${Math.round((budgets[0].spentCents / budgets[0].limitCents) * 100)}%`,
                }}
              />
            </div>
          </LensTile>

          <LensTile eyebrow="From · Jordan" title="Split: $18" sub="Coffee + pastry" tone="mint">
            <div className="mt-1 flex gap-2">
              <span className="hud-chip !text-[9px]">Pinch · Pay</span>
              <span className="hud-chip !text-[9px]">Say · &ldquo;Later&rdquo;</span>
            </div>
          </LensTile>
        </div>

        {/* Bottom center: voice affordance */}
        <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-hud-stroke bg-hud-surface px-3 py-1.5 text-[11px] backdrop-blur-hud">
          <span className="h-2 w-2 rounded-full bg-hud-mint animate-breathe" />
          <span className="text-hud-dim">Say</span>
          <span className="text-hud-mint">&ldquo;Hey Wall, how am I doing?&rdquo;</span>
        </div>

        {/* corner reticles */}
        <Reticle className="left-4 top-4" />
        <Reticle className="right-4 top-4 rotate-90" />
        <Reticle className="left-4 bottom-4 -rotate-90" />
        <Reticle className="right-4 bottom-4 rotate-180" />
      </div>

      <HudCard eyebrow="Design principles" title="Why it's calm" tone="violet">
        <ul className="grid grid-cols-1 gap-3 text-sm md:grid-cols-3">
          <Principle
            title="One glance, one insight"
            body="Every lens tile answers a single question. No stacks of data, no dashboards."
          />
          <Principle
            title="Peripheral, never central"
            body="The world stays centered in your vision. Finance lives in the edges, respectfully."
          />
          <Principle
            title="Voice + pinch first"
            body="Primary actions are phrases. The app is a fallback for when your hands (or eyes) are busy."
          />
          <Principle
            title="Back-of-mind shield"
            body="Calm Shield runs quietly. You only hear from it when something actually needs you."
          />
          <Principle
            title="Context-aware"
            body="It knows you're looking at Blue Bottle. It knows Jordan texted. It surfaces only what fits."
          />
          <Principle
            title="Always on-screen fallback"
            body="Every HUD surface renders identically in the web and mobile app — no feature gap."
          />
        </ul>
      </HudCard>
    </div>
  );
}

function LensTile({
  eyebrow,
  title,
  sub,
  tone = "neutral",
  children,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  tone?: "neutral" | "mint";
  children?: React.ReactNode;
}) {
  const accent = tone === "mint" ? "border-hud-mint/40 shadow-glow" : "";
  return (
    <div className={`hud-panel p-3 text-xs ${accent}`}>
      <div className="text-[10px] uppercase tracking-[0.22em] text-hud-dim">{eyebrow}</div>
      <div className="mt-0.5 text-lg font-semibold text-hud-ink">{title}</div>
      {sub && <div className="text-hud-dim">{sub}</div>}
      {children}
    </div>
  );
}

function Principle({ title, body }: { title: string; body: string }) {
  return (
    <li className="rounded-xl border border-hud-stroke/70 bg-white/[0.02] p-4">
      <div className="text-sm font-medium text-hud-ink">{title}</div>
      <div className="mt-1 text-xs text-hud-dim">{body}</div>
    </li>
  );
}

function Reticle({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`absolute h-4 w-4 ${className}`}
      style={{
        borderTop: "1px solid rgba(140,200,255,0.35)",
        borderLeft: "1px solid rgba(140,200,255,0.35)",
      }}
    />
  );
}

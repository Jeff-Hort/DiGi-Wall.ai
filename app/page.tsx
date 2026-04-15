import Link from "next/link";
import { HudCard } from "@/components/HudCard";
import { Sparkline } from "@/components/Sparkline";
import {
  accounts,
  budgets,
  fmt,
  netWorthCents,
  securityEvents,
  socialPosts,
  transactions,
} from "@/lib/mockData";

export default function DashboardPage() {
  const net = netWorthCents();
  const recent = transactions.slice(0, 5);
  const spendThisWeek = transactions
    .filter((t) => t.amountCents < 0)
    .reduce((s, t) => s + t.amountCents, 0);
  const incomeThisWeek = transactions
    .filter((t) => t.amountCents > 0)
    .reduce((s, t) => s + t.amountCents, 0);

  return (
    <div className="flex flex-col gap-6">
      {/* Hero — eyewear-first peripheral HUD, gracefully adapts to app mode */}
      <section className="relative grid grid-cols-1 gap-6 md:grid-cols-[1.4fr_1fr]">
        <HudCard
          eyebrow="Back-of-mind · 4:42 PM"
          title="Good afternoon, you."
          tone="mint"
          scanline
          action={
            <div className="flex items-center gap-2">
              <span className="hud-chip"><span className="h-1.5 w-1.5 rounded-full bg-hud-mint animate-breathe" /> Calm</span>
              <Link href="/security" className="hud-btn text-xs">Shield</Link>
            </div>
          }
        >
          <div className="flex flex-col gap-6">
            <div>
              <div className="text-xs uppercase tracking-[0.22em] text-hud-dim">Net, across all</div>
              <div className="mt-1 flex items-baseline gap-3">
                <div className="font-display text-5xl font-semibold tracking-tight text-hud-ink md:text-6xl">
                  {fmt(net)}
                </div>
                <div className="text-sm text-hud-mint">+1.2% this week</div>
              </div>
              <p className="mt-3 max-w-lg text-sm text-hud-dim">
                Everything's on track. Bills covered through May 3. No anomalies.
                You can close your eyes — we're watching the edges.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              <MiniStat label="In this week" value={fmt(incomeThisWeek)} tone="mint" />
              <MiniStat label="Out this week" value={fmt(Math.abs(spendThisWeek))} tone="amber" />
              <MiniStat label="Safe to spend" value={fmt(net * 0.04)} tone="sky" />
              <MiniStat label="Calm Shield" value="Active · 24h" tone="violet" />
            </div>

            <div className="flex flex-wrap gap-2">
              <Link href="/wallet" className="hud-btn-primary text-sm">Open Wallet →</Link>
              <Link href="/social" className="hud-btn text-sm">Social</Link>
              <Link href="/security" className="hud-btn text-sm">Security</Link>
              <Link href="/hud" className="hud-btn text-sm">Preview on Glasses</Link>
            </div>
          </div>
        </HudCard>

        <div className="flex flex-col gap-6">
          <HudCard eyebrow="Gaze-glance" title="Today" tone="sky">
            <ul className="space-y-3 text-sm">
              <GlanceRow
                icon="☕"
                label="Morning coffee"
                sub="Blue Bottle · tapped with gaze"
                value={fmt(680)}
              />
              <GlanceRow
                icon="🛡"
                label="Calm Shield"
                sub="Paused 1 unfamiliar charge"
                value="Held"
                tone="amber"
              />
              <GlanceRow
                icon="✦"
                label="Kyoto circle"
                sub="Mira contributed $120"
                value={fmt(12000)}
                tone="mint"
              />
            </ul>
          </HudCard>

          <HudCard eyebrow="Peripheral" title="Budget pulse" tone="violet">
            <BudgetPulse />
          </HudCard>
        </div>
      </section>

      {/* Accounts strip */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {accounts.slice(0, 4).map((a) => (
          <HudCard key={a.id} eyebrow={a.institution} title={a.name} tone="neutral">
            <div className="flex items-baseline justify-between">
              <div className="text-2xl font-semibold text-hud-ink">
                {fmt(Math.abs(a.balanceCents), a.currency)}
              </div>
              <span className="text-xs text-hud-dim">{a.maskedNumber}</span>
            </div>
            <div className="mt-3 text-hud-mint/80">
              <Sparkline values={a.trend} />
            </div>
          </HudCard>
        ))}
      </section>

      {/* Activity + Social */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <HudCard eyebrow="Activity" title="Recent" tone="amber"
          action={<Link href="/wallet" className="text-xs text-hud-dim hover:text-hud-ink">All →</Link>}
        >
          <ul className="divide-y divide-hud-stroke/60">
            {recent.map((t) => (
              <li key={t.id} className="flex items-center justify-between gap-4 py-3">
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium text-hud-ink">{t.merchant}</div>
                  <div className="truncate text-xs text-hud-dim">
                    {t.note ?? cap(t.category)} · {new Date(t.timestamp).toLocaleString("en-US", { weekday: "short", hour: "numeric", minute: "2-digit" })}
                  </div>
                </div>
                <div className={`font-mono text-sm ${t.amountCents < 0 ? "text-hud-ink" : "text-hud-mint"}`}>
                  {t.amountCents < 0 ? "−" : "+"}{fmt(Math.abs(t.amountCents))}
                </div>
              </li>
            ))}
          </ul>
        </HudCard>

        <HudCard eyebrow="Social · circles" title="Your money people" tone="rose"
          action={<Link href="/social" className="text-xs text-hud-dim hover:text-hud-ink">Open →</Link>}
        >
          <ul className="space-y-3">
            {socialPosts.slice(0, 3).map((p) => (
              <li key={p.id} className="flex items-start gap-3">
                <Avatar hue={p.author.avatarHue} name={p.author.name} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs text-hud-dim">
                    <span className="text-hud-ink">{p.author.name}</span>
                    <span>·</span>
                    <span className="hud-chip !py-0.5 !text-[9px]">{p.kind}</span>
                  </div>
                  <div className="text-sm text-hud-ink">{p.text}</div>
                  {p.amountCents !== undefined && (
                    <div className="mt-1 text-xs text-hud-mint">{fmt(p.amountCents)}</div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </HudCard>
      </section>

      {/* Security whisper */}
      <section>
        <HudCard eyebrow="Back of mind" title="Comfort check" tone="mint">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {securityEvents.slice(0, 3).map((e) => (
              <div key={e.id} className="rounded-xl border border-hud-stroke/70 bg-white/[0.02] p-4">
                <div className={`mb-1 text-[10px] uppercase tracking-[0.22em] ${
                  e.severity === "warn" ? "text-hud-amber" :
                  e.severity === "ok" ? "text-hud-mint" : "text-hud-sky"
                }`}>
                  {e.kind}
                </div>
                <div className="text-sm font-medium text-hud-ink">{e.title}</div>
                <div className="mt-1 text-xs text-hud-dim">{e.detail}</div>
              </div>
            ))}
          </div>
        </HudCard>
      </section>
    </div>
  );
}

function MiniStat({ label, value, tone }: { label: string; value: string; tone: "mint" | "sky" | "amber" | "violet" }) {
  const toneClass = {
    mint: "text-hud-mint",
    sky: "text-hud-sky",
    amber: "text-hud-amber",
    violet: "text-hud-violet",
  }[tone];
  return (
    <div className="rounded-xl border border-hud-stroke/70 bg-white/[0.02] p-3">
      <div className="text-[10px] uppercase tracking-[0.2em] text-hud-dim">{label}</div>
      <div className={`mt-1 text-lg font-semibold ${toneClass}`}>{value}</div>
    </div>
  );
}

function GlanceRow({
  icon, label, sub, value, tone = "sky",
}: { icon: string; label: string; sub: string; value: string; tone?: "mint" | "amber" | "sky" }) {
  const t = { mint: "text-hud-mint", amber: "text-hud-amber", sky: "text-hud-sky" }[tone];
  return (
    <li className="flex items-center gap-3">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-hud-stroke bg-white/5 text-base">{icon}</span>
      <div className="min-w-0 flex-1">
        <div className="truncate text-hud-ink">{label}</div>
        <div className="truncate text-xs text-hud-dim">{sub}</div>
      </div>
      <div className={`font-mono text-sm ${t}`}>{value}</div>
    </li>
  );
}

function BudgetPulse() {
  return (
    <ul className="space-y-2.5">
      {budgets.slice(0, 4).map((b) => {
        const pct = Math.min(100, Math.round((b.spentCents / b.limitCents) * 100));
        const over = pct >= 90;
        return (
          <li key={b.category}>
            <div className="flex items-center justify-between text-xs text-hud-dim">
              <span className="capitalize text-hud-ink">{b.category}</span>
              <span>
                {fmt(b.spentCents)} <span className="opacity-60">/ {fmt(b.limitCents)}</span>
              </span>
            </div>
            <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
              <div
                className={`h-full rounded-full ${over ? "bg-hud-amber" : "bg-hud-mint"}`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function Avatar({ hue, name }: { hue: number; name: string }) {
  const bg = `linear-gradient(135deg, hsl(${hue} 70% 40%), hsl(${(hue + 60) % 360} 70% 55%))`;
  const initial = name.slice(0, 1).toUpperCase();
  return (
    <span
      aria-hidden
      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-hud-stroke text-[11px] font-semibold text-white"
      style={{ background: bg }}
    >
      {initial}
    </span>
  );
}

function cap(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

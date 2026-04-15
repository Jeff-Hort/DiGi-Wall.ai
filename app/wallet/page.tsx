import { HudCard } from "@/components/HudCard";
import { Sparkline } from "@/components/Sparkline";
import {
  accounts,
  budgets,
  fmt,
  netWorthCents,
  transactions,
} from "@/lib/mockData";

export default function WalletPage() {
  const net = netWorthCents();

  return (
    <div className="flex flex-col gap-6">
      <HudCard eyebrow="Wallet" title="All your money, one calm surface" tone="mint">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-[0.22em] text-hud-dim">Net</div>
            <div className="font-display text-5xl font-semibold text-hud-ink">{fmt(net)}</div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="hud-btn-primary text-sm">+ Link account</button>
            <button className="hud-btn text-sm">Send</button>
            <button className="hud-btn text-sm">Request</button>
            <button className="hud-btn text-sm">Move</button>
          </div>
        </div>
      </HudCard>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {accounts.map((a) => (
          <HudCard
            key={a.id}
            eyebrow={`${a.institution} · ${cap(a.type)}`}
            title={a.name}
            tone={tintFor(a.type)}
          >
            <div className="flex items-baseline justify-between">
              <div className="text-3xl font-semibold text-hud-ink">
                {a.balanceCents < 0 ? "−" : ""}
                {fmt(Math.abs(a.balanceCents), a.currency)}
              </div>
              <span className="text-xs text-hud-dim">{a.maskedNumber}</span>
            </div>

            <div className="mt-3 text-hud-mint/80">
              <Sparkline values={a.trend.map((v) => Math.abs(v))} />
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button className="hud-btn text-xs">Details</button>
              <button className="hud-btn text-xs">Move money</button>
              {a.type === "card" && <button className="hud-btn text-xs">Lock card</button>}
            </div>
          </HudCard>
        ))}
      </section>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-[1.6fr_1fr]">
        <HudCard eyebrow="Activity" title="Transactions" tone="amber">
          <ul className="divide-y divide-hud-stroke/60">
            {transactions.map((t) => (
              <li key={t.id} className="grid grid-cols-[auto_1fr_auto] items-center gap-4 py-3">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-hud-stroke bg-white/5 text-base"
                  aria-hidden
                >
                  {emojiFor(t.category)}
                </span>
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium text-hud-ink">{t.merchant}</div>
                  <div className="truncate text-xs text-hud-dim">
                    {t.note ?? cap(t.category)} ·{" "}
                    {new Date(t.timestamp).toLocaleString("en-US", {
                      month: "short",
                      day: "numeric",
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </div>
                </div>
                <div className={`font-mono text-sm ${t.amountCents < 0 ? "text-hud-ink" : "text-hud-mint"}`}>
                  {t.amountCents < 0 ? "−" : "+"}
                  {fmt(Math.abs(t.amountCents))}
                </div>
              </li>
            ))}
          </ul>
        </HudCard>

        <HudCard eyebrow="Budgets · this month" title="Calm targets" tone="violet">
          <ul className="space-y-3">
            {budgets.map((b) => {
              const pct = Math.min(100, Math.round((b.spentCents / b.limitCents) * 100));
              const over = pct >= 90;
              const left = Math.max(0, b.limitCents - b.spentCents);
              return (
                <li key={b.category}>
                  <div className="flex items-baseline justify-between text-sm">
                    <span className="capitalize text-hud-ink">{b.category}</span>
                    <span className="text-xs text-hud-dim">
                      {fmt(left)} left
                    </span>
                  </div>
                  <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-white/5">
                    <div
                      className={`h-full rounded-full ${over ? "bg-hud-amber" : "bg-hud-mint"}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="mt-1 text-xs text-hud-dim">
                    {fmt(b.spentCents)} of {fmt(b.limitCents)} · {pct}%
                  </div>
                </li>
              );
            })}
          </ul>
        </HudCard>
      </section>
    </div>
  );
}

function cap(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function tintFor(type: string): "mint" | "sky" | "violet" | "amber" | "rose" {
  switch (type) {
    case "checking": return "sky";
    case "savings": return "mint";
    case "card": return "amber";
    case "investment": return "violet";
    case "crypto": return "rose";
    default: return "sky";
  }
}

function emojiFor(cat: string) {
  const m: Record<string, string> = {
    food: "☕",
    transit: "🚗",
    income: "✨",
    bills: "💡",
    fun: "🎬",
    transfer: "↔",
    health: "✚",
  };
  return m[cat] ?? "·";
}

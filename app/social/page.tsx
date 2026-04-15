import { HudCard } from "@/components/HudCard";
import { fmt, socialPosts } from "@/lib/mockData";

/**
 * Social Platform Management — money is social, but the feed must be calm.
 *
 * Core surfaces:
 *  - Circles: small trust-graphs for shared goals (trips, rent, kids).
 *  - Splits: glance-to-approve payment requests.
 *  - Gentle milestones: you celebrate privately by default; opt in to share.
 *  - Tips: money wisdom from people you trust, not influencers.
 */
export default function SocialPage() {
  return (
    <div className="flex flex-col gap-6">
      <HudCard eyebrow="Social" title="Your money people" tone="rose"
        action={<button className="hud-btn-primary text-sm">+ New circle</button>}
      >
        <p className="max-w-2xl text-sm text-hud-dim">
          Small circles of people you trust. Split bills with a glance, save toward
          trips together, and celebrate gentle wins — without the noisy feed.
        </p>
      </HudCard>

      {/* Circles */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Circle
          name="Kyoto in the Fall"
          members={["Mira", "Dev", "You"]}
          progressCents={128000}
          goalCents={600000}
          tone="violet"
        />
        <Circle
          name="Home Team"
          members={["Jordan", "You"]}
          progressCents={184000}
          goalCents={240000}
          tone="mint"
          sub="Rent · monthly"
        />
        <Circle
          name="Coffee Club"
          members={["Dev", "Mira", "Jordan", "You"]}
          progressCents={4200}
          goalCents={0}
          tone="amber"
          sub="Casual splits"
        />
      </section>

      {/* Feed */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-[1.5fr_1fr]">
        <HudCard eyebrow="Feed" title="From your circles" tone="sky">
          <ul className="space-y-4">
            {socialPosts.map((p) => (
              <li key={p.id} className="flex items-start gap-3">
                <Avatar hue={p.author.avatarHue} name={p.author.name} />
                <div className="min-w-0 flex-1 rounded-xl border border-hud-stroke/60 bg-white/[0.02] p-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-hud-dim">
                    <span className="text-hud-ink">{p.author.name}</span>
                    <span className="text-hud-dim">{p.author.handle}</span>
                    <span>·</span>
                    <span className="hud-chip !py-0.5 !text-[9px] capitalize">{p.kind}</span>
                    <span className="ml-auto">
                      {new Date(p.timestamp).toLocaleString("en-US", { month: "short", day: "numeric" })}
                    </span>
                  </div>
                  <div className="mt-1 text-sm text-hud-ink">{p.text}</div>
                  {p.amountCents !== undefined && (
                    <div className="mt-2 inline-flex items-center gap-2 rounded-lg border border-hud-stroke/80 bg-white/[0.03] px-2.5 py-1 text-xs">
                      <span className="text-hud-mint">{fmt(p.amountCents)}</span>
                      {p.kind === "split" && (
                        <>
                          <span className="text-hud-dim">·</span>
                          <button className="text-hud-ink hover:text-hud-mint">Pay</button>
                          <span className="text-hud-dim">·</span>
                          <button className="text-hud-dim hover:text-hud-ink">Later</button>
                        </>
                      )}
                    </div>
                  )}
                  <div className="mt-2 flex items-center gap-3 text-xs">
                    <Reaction emoji="✦" count={p.reactions.spark} label="spark" />
                    <Reaction emoji="🛡" count={p.reactions.shield} label="shield" />
                    <Reaction emoji="●" count={p.reactions.mint} label="mint" tone="mint" />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </HudCard>

        <div className="flex flex-col gap-6">
          <HudCard eyebrow="Quick" title="Send · Split · Request" tone="mint">
            <div className="grid grid-cols-3 gap-3 text-center">
              <QuickAction icon="↗" label="Send" />
              <QuickAction icon="↔" label="Split" />
              <QuickAction icon="↙" label="Request" />
            </div>
            <div className="mt-4 text-[11px] text-hud-dim">
              On glasses: say <span className="text-hud-mint">&ldquo;split lunch with Jordan&rdquo;</span> —
              DiGi-Wall asks both of you for a pinch.
            </div>
          </HudCard>

          <HudCard eyebrow="Privacy" title="What others can see" tone="violet">
            <ul className="space-y-2 text-sm">
              <PrivacyRow label="Net worth" value="Hidden" />
              <PrivacyRow label="Transactions" value="Hidden" />
              <PrivacyRow label="Circle contributions" value="Circle only" />
              <PrivacyRow label="Milestones you share" value="Chosen circles" />
              <PrivacyRow label="Presence" value="Off on glasses" />
            </ul>
            <div className="mt-3 text-[11px] text-hud-dim">
              Default is always private. You choose what to share, one post at a time.
            </div>
          </HudCard>
        </div>
      </section>
    </div>
  );
}

function Circle({
  name,
  members,
  progressCents,
  goalCents,
  sub,
  tone,
}: {
  name: string;
  members: string[];
  progressCents: number;
  goalCents: number;
  sub?: string;
  tone: "mint" | "sky" | "violet" | "amber";
}) {
  const pct = goalCents ? Math.min(100, Math.round((progressCents / goalCents) * 100)) : 0;
  return (
    <HudCard eyebrow={sub ?? `${members.length} members`} title={name} tone={tone}>
      <div className="flex items-center gap-2">
        {members.slice(0, 4).map((m, i) => (
          <span
            key={m}
            className="-ml-1 inline-flex h-7 w-7 items-center justify-center rounded-full border border-hud-stroke bg-white/10 text-[11px] text-hud-ink first:ml-0"
            style={{ zIndex: 10 - i }}
          >
            {m.slice(0, 1).toUpperCase()}
          </span>
        ))}
        <span className="ml-2 text-xs text-hud-dim">{members.join(" · ")}</span>
      </div>

      {goalCents > 0 ? (
        <>
          <div className="mt-4 flex items-baseline justify-between">
            <div className="text-xl font-semibold text-hud-ink">{fmt(progressCents)}</div>
            <div className="text-xs text-hud-dim">of {fmt(goalCents)}</div>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/5">
            <div className="h-full rounded-full bg-hud-mint" style={{ width: `${pct}%` }} />
          </div>
          <div className="mt-1 text-[11px] text-hud-dim">{pct}% toward goal</div>
        </>
      ) : (
        <div className="mt-4 text-sm text-hud-dim">
          Ongoing splits · <span className="text-hud-ink">{fmt(progressCents)}</span> moved this week
        </div>
      )}

      <div className="mt-4 flex gap-2">
        <button className="hud-btn text-xs">Open</button>
        <button className="hud-btn text-xs">Contribute</button>
      </div>
    </HudCard>
  );
}

function Avatar({ hue, name }: { hue: number; name: string }) {
  const bg = `linear-gradient(135deg, hsl(${hue} 70% 40%), hsl(${(hue + 60) % 360} 70% 55%))`;
  const initial = name.slice(0, 1).toUpperCase();
  return (
    <span
      aria-hidden
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hud-stroke text-sm font-semibold text-white"
      style={{ background: bg }}
    >
      {initial}
    </span>
  );
}

function Reaction({
  emoji,
  count,
  label,
  tone,
}: {
  emoji: string;
  count: number;
  label: string;
  tone?: "mint";
}) {
  const t = tone === "mint" ? "text-hud-mint" : "text-hud-dim";
  return (
    <button
      className={`inline-flex items-center gap-1 rounded-full border border-hud-stroke/70 bg-white/[0.02] px-2 py-0.5 hover:bg-white/[0.05] ${t}`}
      aria-label={label}
    >
      <span aria-hidden>{emoji}</span>
      <span className="text-[11px]">{count}</span>
    </button>
  );
}

function QuickAction({ icon, label }: { icon: string; label: string }) {
  return (
    <button className="rounded-xl border border-hud-stroke bg-white/[0.02] p-3 transition hover:bg-white/[0.06]">
      <div className="text-xl text-hud-mint" aria-hidden>{icon}</div>
      <div className="mt-1 text-xs text-hud-ink">{label}</div>
    </button>
  );
}

function PrivacyRow({ label, value }: { label: string; value: string }) {
  return (
    <li className="flex items-center justify-between rounded-lg border border-hud-stroke/60 bg-white/[0.02] px-3 py-2 text-sm">
      <span className="text-hud-ink">{label}</span>
      <span className="text-xs text-hud-dim">{value}</span>
    </li>
  );
}

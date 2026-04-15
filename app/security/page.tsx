import { HudCard } from "@/components/HudCard";
import { securityEvents } from "@/lib/mockData";

/**
 * Security Center — the "back-of-mind comfort" surface.
 *
 * Principles:
 *  - Default to quiet. The user shouldn't think about this unless we ask them to.
 *  - Zero-knowledge where possible (on-device biometrics, passkeys, local AI).
 *  - Every alert explains itself in plain language.
 *  - Always one obvious next action — never a list of security settings that scare people.
 */
export default function SecurityPage() {
  const shieldOn = true;

  return (
    <div className="flex flex-col gap-6">
      {/* Calm Shield status */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_1.2fr]">
        <HudCard eyebrow="Calm Shield" title={shieldOn ? "Watching the edges" : "Off"} tone="mint" scanline>
          <div className="flex items-center gap-5">
            <ShieldRing active={shieldOn} />
            <div className="flex-1">
              <p className="text-sm text-hud-ink">
                {shieldOn
                  ? "Active across 3 accounts · 2 cards · 1 pair of glasses."
                  : "Turn Calm Shield on to let us watch while you don't."}
              </p>
              <p className="mt-2 text-xs text-hud-dim">
                On-device AI flags anomalies. We only ping you when something genuinely
                needs a human. You can fall asleep without the app open.
              </p>
              <div className="mt-4 flex gap-2">
                <button className="hud-btn-primary text-sm">Test it now</button>
                <button className="hud-btn text-sm">Tune sensitivity</button>
              </div>
            </div>
          </div>
        </HudCard>

        <HudCard eyebrow="Back of mind · live" title="Today at a glance" tone="sky">
          <div className="grid grid-cols-3 gap-3">
            <Metric label="Anomalies" value="0" sub="in last 24h" tone="mint" />
            <Metric label="Held charges" value="1" sub="awaiting you" tone="amber" />
            <Metric label="Devices" value="3" sub="all verified" tone="sky" />
            <Metric label="Passkeys" value="5" sub="hardware-bound" tone="violet" />
            <Metric label="Sessions" value="2" sub="glasses + phone" tone="sky" />
            <Metric label="Trust score" value="A+" sub="stable" tone="mint" />
          </div>
        </HudCard>
      </section>

      {/* Protections checklist */}
      <section>
        <HudCard eyebrow="Protections" title="Your comfort layer" tone="violet">
          <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <Protection
              on
              title="Gaze + pinch approval"
              body="Every tap-to-pay on glasses confirms with a glance and a pinch. No accidental spends."
            />
            <Protection
              on
              title="On-device biometrics"
              body="Face + iris match happens on your glasses. Your face never leaves the hardware."
            />
            <Protection
              on
              title="Passkeys & hardware keys"
              body="No passwords, anywhere. Signed-in devices are bound to your physical keys."
            />
            <Protection
              on
              title="Unfamiliar merchant hold"
              body="First charge from a new merchant is paused for a quick glance-review."
            />
            <Protection
              on
              title="Travel awareness"
              body="We know when your glasses change countries — and quietly raise the bar."
            />
            <Protection
              title="Trusted contacts"
              body="Two people you trust can help you recover your account without knowing your balance."
            />
          </ul>
        </HudCard>
      </section>

      {/* Activity log */}
      <section>
        <HudCard eyebrow="Activity" title="What Calm Shield saw" tone="amber">
          <ol className="relative ml-3 border-l border-hud-stroke/60 pl-5">
            {securityEvents.map((e) => (
              <li key={e.id} className="relative mb-5 last:mb-0">
                <span
                  className={`absolute -left-[26px] top-1 h-2.5 w-2.5 rounded-full border border-hud-stroke ${
                    e.severity === "warn"
                      ? "bg-hud-amber"
                      : e.severity === "ok"
                      ? "bg-hud-mint"
                      : "bg-hud-sky"
                  }`}
                />
                <div className="flex flex-wrap items-baseline gap-2 text-xs text-hud-dim">
                  <span className="text-hud-ink">{e.title}</span>
                  {e.location && <span>· {e.location}</span>}
                  <span>·</span>
                  <time dateTime={e.timestamp}>
                    {new Date(e.timestamp).toLocaleString("en-US", {
                      month: "short",
                      day: "numeric",
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </time>
                </div>
                <div className="mt-1 text-sm text-hud-ink">{e.detail}</div>
              </li>
            ))}
          </ol>
        </HudCard>
      </section>
    </div>
  );
}

function ShieldRing({ active }: { active: boolean }) {
  return (
    <div className="relative h-24 w-24 shrink-0">
      <div className="absolute inset-0 rounded-full border border-hud-stroke" />
      <div
        className={`absolute inset-1.5 rounded-full border ${
          active ? "border-hud-mint/60 shadow-glow animate-breathe" : "border-hud-stroke"
        }`}
      />
      <div className="absolute inset-5 rounded-full bg-gradient-to-br from-white/10 to-transparent" />
      <div className="absolute inset-0 flex items-center justify-center text-2xl">
        <span aria-hidden className={active ? "text-hud-mint" : "text-hud-dim"}>
          ✦
        </span>
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
  sub,
  tone,
}: {
  label: string;
  value: string;
  sub: string;
  tone: "mint" | "sky" | "violet" | "amber";
}) {
  const t = {
    mint: "text-hud-mint",
    sky: "text-hud-sky",
    violet: "text-hud-violet",
    amber: "text-hud-amber",
  }[tone];
  return (
    <div className="rounded-xl border border-hud-stroke/70 bg-white/[0.02] p-3">
      <div className="text-[10px] uppercase tracking-[0.2em] text-hud-dim">{label}</div>
      <div className={`mt-0.5 text-xl font-semibold ${t}`}>{value}</div>
      <div className="text-[11px] text-hud-dim">{sub}</div>
    </div>
  );
}

function Protection({
  title,
  body,
  on,
}: {
  title: string;
  body: string;
  on?: boolean;
}) {
  return (
    <li className="flex items-start gap-3 rounded-xl border border-hud-stroke/70 bg-white/[0.02] p-4">
      <span
        className={`mt-0.5 inline-flex h-6 w-10 items-center rounded-full border border-hud-stroke px-0.5 ${
          on ? "justify-end bg-hud-mint/30" : "justify-start bg-white/5"
        }`}
        aria-hidden
      >
        <span
          className={`h-4 w-4 rounded-full ${on ? "bg-hud-mint shadow-glow" : "bg-hud-dim"}`}
        />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <div className="text-sm font-medium text-hud-ink">{title}</div>
          {on && <span className="hud-chip !text-[9px]">On</span>}
        </div>
        <div className="mt-1 text-xs text-hud-dim">{body}</div>
      </div>
    </li>
  );
}

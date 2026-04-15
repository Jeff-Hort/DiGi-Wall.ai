# DiGi-Wall.ai

> Calm money, clear mind.
>
> A financial ecosystem with **back-of-mind comfort security** and a
> **social layer** — designed first for **smart eyewear** (Meta Ray-Ban
> Display, Apple Vision, Snap Spectacles), with a full web/mobile app
> fallback.

---

## The idea, in one breath

Most finance apps demand your attention. DiGi-Wall.ai does the opposite:
it lives at the edges of your vision, watches quietly, and only speaks up
when something genuinely needs you. When you do look, it shows you the
one thing that matters.

- **Eyewear-first.** The HUD is the reference design — peripheral tiles,
  one glance per insight, voice + pinch input.
- **App-always-available.** Every HUD surface renders identically in the
  responsive web/mobile app.
- **Back-of-mind security.** Calm Shield runs on-device. You can close
  your eyes; we watch the edges.
- **Social, but calm.** Small circles of people you trust. Splits,
  shared goals, gentle milestones — never a noisy feed.

---

## What's in this repo

This is an opinionated first pass: a Next.js 14 app (App Router, TypeScript,
Tailwind) with a custom HUD design system and five primary surfaces.

```
app/
  layout.tsx            Top-level shell (nav, voice orb, ambient lighting)
  page.tsx              Dashboard — hero + accounts + activity + comfort check
  hud/page.tsx          Eyewear simulation — "how it looks on glasses"
  wallet/page.tsx       Wallet & accounts — balances, transactions, budgets
  security/page.tsx     Calm Shield — protections, metrics, activity log
  social/page.tsx       Circles, feed, splits, privacy
  globals.css           HUD palette + scanline + ambient styles

components/
  ModeProvider.tsx      HUD ↔ App viewing mode context
  TopNav.tsx            Sticky glass-morphism nav with mode toggle
  VoiceOrb.tsx          Floating voice/pinch affordance
  HudCard.tsx           Atomic HUD surface (tones, scanline option)
  Sparkline.tsx         Tiny inline SVG sparkline (no chart lib)

lib/
  mockData.ts           Seeded demo data — swap for real providers later
```

No backend yet — the UI runs against `lib/mockData.ts` so you can focus
on feel. Wire real providers (Plaid, Teller, internal ledger, passkeys,
on-device biometrics) behind a thin adapter.

---

## Design principles

1. **One glance, one insight.** Every tile answers a single question.
2. **Peripheral, never central.** The world stays centered in the user's
   vision. Finance lives in the edges, respectfully.
3. **Voice + pinch first.** Primary actions are phrases like
   _"Hey Wall, how am I doing?"_ and _"split lunch with Jordan"_.
   Screens are a fallback, not the default.
4. **Default to quiet.** Calm Shield only speaks up when something
   actually needs a human. No marketing. No gamified nudges.
5. **Privacy by default.** Net worth, transactions, and presence are
   hidden. You opt in to share, one post at a time.
6. **No feature gap between HUD and App.** Anything you can do on
   glasses, you can do on the web or phone.

---

## Run it

```bash
npm install
npm run dev       # http://localhost:3000
npm run typecheck # strict TypeScript check
npm run build     # production build
```

Node 18.18+ recommended (Next 14 requirement).

### Pages to visit

- `/` — dashboard (hero + comfort check)
- `/hud` — **eyewear preview** (simulated glasses lens viewport)
- `/wallet` — accounts, transactions, budgets
- `/security` — Calm Shield, protections, activity
- `/social` — circles, feed, splits, privacy

Toggle the top-right chip to switch between **HUD** (eyewear) and
**App** (screen) mode — both render the same content, tuned differently.

---

## Roadmap (what's next)

- **Real providers**: Plaid / Teller adapter for accounts + transactions.
- **On-device auth**: WebAuthn passkeys + iOS/Android biometrics bridge.
- **AR bridge**: a native companion for Meta Ray-Ban Display and Vision
  that mirrors the HUD page surfaces.
- **Voice intents**: Whisper-on-device + a small intent router for the
  ~30 high-value phrases ("pay", "split", "how am I doing", "lock card").
- **Circles backend**: end-to-end encrypted group state for splits and
  shared goals.
- **Calm Shield**: on-device anomaly model + held-charge flow with a
  single-glance approval.

---

## Branch

All development for this initial scaffold is on
`claude/financial-ecosystem-platform-s7zFz`.

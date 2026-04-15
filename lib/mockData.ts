/**
 * Seeded mock data for the DiGi-Wall.ai demo.
 * Replace with real APIs (Plaid, Teller, internal ledger, etc.) behind
 * a thin adapter in lib/providers/ when wiring to production.
 */

export interface Account {
  id: string;
  name: string;
  type: "checking" | "savings" | "card" | "crypto" | "investment";
  maskedNumber: string;
  balanceCents: number;
  currency: "USD" | "EUR" | "GBP";
  trend: number[]; // last ~14 days
  institution: string;
}

export interface Transaction {
  id: string;
  accountId: string;
  merchant: string;
  category: "food" | "transit" | "income" | "bills" | "fun" | "transfer" | "health";
  amountCents: number; // negative = spend
  timestamp: string;
  note?: string;
  person?: { name: string; handle: string };
}

export interface Budget {
  category: Transaction["category"];
  limitCents: number;
  spentCents: number;
}

export interface SecurityEvent {
  id: string;
  kind: "login" | "tap" | "alert" | "approval" | "shield";
  title: string;
  detail: string;
  timestamp: string;
  severity: "info" | "ok" | "warn";
  location?: string;
}

export interface SocialPost {
  id: string;
  author: { name: string; handle: string; avatarHue: number };
  kind: "goal" | "split" | "tip" | "milestone" | "circle";
  text: string;
  amountCents?: number;
  reactions: { spark: number; shield: number; mint: number };
  timestamp: string;
}

// Mild deterministic fluctuation for the sparklines.
const trend = (base: number, n = 14, amp = 0.05) =>
  Array.from({ length: n }, (_, i) => {
    const phase = Math.sin(i * 0.7 + base / 1000) * amp;
    const drift = (i / n) * amp * 0.6;
    return Math.round(base * (1 + phase + drift));
  });

export const accounts: Account[] = [
  {
    id: "acc_1",
    name: "Calm Checking",
    type: "checking",
    maskedNumber: "•• 4421",
    balanceCents: 486231,
    currency: "USD",
    trend: trend(486231),
    institution: "DiGi-Wall Bank",
  },
  {
    id: "acc_2",
    name: "Resting Reserve",
    type: "savings",
    maskedNumber: "•• 9087",
    balanceCents: 1240500,
    currency: "USD",
    trend: trend(1240500, 14, 0.02),
    institution: "DiGi-Wall Bank",
  },
  {
    id: "acc_3",
    name: "Glass Card",
    type: "card",
    maskedNumber: "•• 1128",
    balanceCents: -62400,
    currency: "USD",
    trend: trend(62400, 14, 0.09).map((v) => -v),
    institution: "DiGi-Wall Credit",
  },
  {
    id: "acc_4",
    name: "Index · Slow & Steady",
    type: "investment",
    maskedNumber: "•• 0042",
    balanceCents: 2874120,
    currency: "USD",
    trend: trend(2874120, 14, 0.03),
    institution: "DiGi-Wall Invest",
  },
  {
    id: "acc_5",
    name: "Onchain · Cold",
    type: "crypto",
    maskedNumber: "0x…A3F2",
    balanceCents: 314200,
    currency: "USD",
    trend: trend(314200, 14, 0.11),
    institution: "Self-custody",
  },
];

export const transactions: Transaction[] = [
  {
    id: "tx_1",
    accountId: "acc_3",
    merchant: "Blue Bottle",
    category: "food",
    amountCents: -680,
    timestamp: "2026-04-15T08:12:00Z",
    note: "Morning focus",
  },
  {
    id: "tx_2",
    accountId: "acc_1",
    merchant: "Acme Payroll",
    category: "income",
    amountCents: 412000,
    timestamp: "2026-04-14T13:00:00Z",
    note: "Bi-weekly",
  },
  {
    id: "tx_3",
    accountId: "acc_3",
    merchant: "Lyft",
    category: "transit",
    amountCents: -1840,
    timestamp: "2026-04-14T22:05:00Z",
  },
  {
    id: "tx_4",
    accountId: "acc_1",
    merchant: "Split → Jordan",
    category: "transfer",
    amountCents: -1800,
    timestamp: "2026-04-13T19:42:00Z",
    person: { name: "Jordan", handle: "@jordan" },
    note: "Coffee + pastry",
  },
  {
    id: "tx_5",
    accountId: "acc_1",
    merchant: "PG&E",
    category: "bills",
    amountCents: -9210,
    timestamp: "2026-04-12T10:00:00Z",
  },
  {
    id: "tx_6",
    accountId: "acc_3",
    merchant: "A24 Cinema",
    category: "fun",
    amountCents: -2200,
    timestamp: "2026-04-11T20:30:00Z",
  },
  {
    id: "tx_7",
    accountId: "acc_1",
    merchant: "One Medical",
    category: "health",
    amountCents: -3500,
    timestamp: "2026-04-10T15:15:00Z",
  },
];

export const budgets: Budget[] = [
  { category: "food", limitCents: 40000, spentCents: 27310 },
  { category: "transit", limitCents: 18000, spentCents: 12450 },
  { category: "fun", limitCents: 25000, spentCents: 9800 },
  { category: "bills", limitCents: 120000, spentCents: 92100 },
  { category: "health", limitCents: 20000, spentCents: 3500 },
];

export const securityEvents: SecurityEvent[] = [
  {
    id: "se_1",
    kind: "shield",
    title: "Calm Shield active",
    detail: "Background monitoring: 0 anomalies in last 24h.",
    timestamp: "2026-04-15T07:00:00Z",
    severity: "ok",
  },
  {
    id: "se_2",
    kind: "approval",
    title: "You approved Glass Card tap",
    detail: "$6.80 · Blue Bottle · confirmed with gaze + pinch.",
    timestamp: "2026-04-15T08:12:04Z",
    severity: "ok",
    location: "San Francisco, CA",
  },
  {
    id: "se_3",
    kind: "alert",
    title: "Unfamiliar merchant paused",
    detail: "We held a $42.00 charge from 'LUMIN*SUBSCR' for your review.",
    timestamp: "2026-04-14T23:11:00Z",
    severity: "warn",
  },
  {
    id: "se_4",
    kind: "login",
    title: "New glasses paired",
    detail: "Meta Ray-Ban · verified with device passkey + face match.",
    timestamp: "2026-04-13T09:22:00Z",
    severity: "info",
    location: "Home",
  },
];

export const socialPosts: SocialPost[] = [
  {
    id: "sp_1",
    author: { name: "Jordan", handle: "@jordan", avatarHue: 160 },
    kind: "split",
    text: "Covered coffee — your share is ready to tap.",
    amountCents: 1800,
    reactions: { spark: 3, shield: 0, mint: 5 },
    timestamp: "2026-04-13T19:42:00Z",
  },
  {
    id: "sp_2",
    author: { name: "Mira", handle: "@mira", avatarHue: 275 },
    kind: "goal",
    text: "Joined 'Kyoto in the Fall' circle · saving $120/week.",
    amountCents: 12000,
    reactions: { spark: 12, shield: 2, mint: 7 },
    timestamp: "2026-04-14T11:10:00Z",
  },
  {
    id: "sp_3",
    author: { name: "Dev", handle: "@dev", avatarHue: 40 },
    kind: "tip",
    text: "Back-of-mind tip: Calm Shield auto-paused a shady subscription. Nice.",
    reactions: { spark: 8, shield: 14, mint: 3 },
    timestamp: "2026-04-15T06:02:00Z",
  },
  {
    id: "sp_4",
    author: { name: "You", handle: "@you", avatarHue: 200 },
    kind: "milestone",
    text: "Resting Reserve crossed $12.4k — a gentle win.",
    amountCents: 1240500,
    reactions: { spark: 22, shield: 1, mint: 18 },
    timestamp: "2026-04-14T07:45:00Z",
  },
];

// ---------- helpers ----------

const USD = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
});

export const fmt = (cents: number, currency: "USD" | "EUR" | "GBP" = "USD") => {
  if (currency === "USD") return USD.format(cents / 100);
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(cents / 100);
};

export const netWorthCents = () =>
  accounts.reduce((sum, a) => sum + a.balanceCents, 0);

export const spendThisWeekCents = () =>
  transactions
    .filter((t) => t.amountCents < 0)
    .reduce((sum, t) => sum + t.amountCents, 0);

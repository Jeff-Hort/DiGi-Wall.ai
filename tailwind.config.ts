import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // HUD palette — tuned for high contrast on translucent eyewear displays.
        hud: {
          bg: "#05070B",
          surface: "rgba(12,18,28,0.55)",
          stroke: "rgba(140,200,255,0.18)",
          ink: "#E8F4FF",
          dim: "#8FA3B8",
          mint: "#7CF5C4",
          sky: "#7CC8FF",
          violet: "#B39CFF",
          amber: "#FFD27A",
          rose: "#FF8FA3",
        },
      },
      fontFamily: {
        display: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Inter",
          "sans-serif",
        ],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      boxShadow: {
        hud: "0 0 0 1px rgba(140,200,255,0.14), 0 12px 40px -12px rgba(124,200,255,0.25)",
        glow: "0 0 32px -4px rgba(124,245,196,0.45)",
      },
      backdropBlur: {
        hud: "14px",
      },
      keyframes: {
        breathe: {
          "0%, 100%": { opacity: "0.85", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.03)" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        drift: {
          "0%, 100%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(0,-6px,0)" },
        },
      },
      animation: {
        breathe: "breathe 3.2s ease-in-out infinite",
        scan: "scan 2.8s linear infinite",
        drift: "drift 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;

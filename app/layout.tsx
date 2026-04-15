import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ModeProvider } from "@/components/ModeProvider";
import { TopNav } from "@/components/TopNav";
import { VoiceOrb } from "@/components/VoiceOrb";

export const metadata: Metadata = {
  title: "DiGi-Wall.ai — Your calm, eyewear-first money ecosystem",
  description:
    "A financial ecosystem built for back-of-mind comfort. Eyewear-first HUD interface with full web app fallback. Money, security, and social — one calm surface.",
  applicationName: "DiGi-Wall.ai",
  authors: [{ name: "DiGi-Wall.ai" }],
  keywords: [
    "fintech",
    "AR",
    "Meta glasses",
    "wallet",
    "budgeting",
    "social finance",
    "security",
  ],
};

export const viewport: Viewport = {
  themeColor: "#05070B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-display">
        <ModeProvider>
          <div className="relative z-10 mx-auto flex min-h-screen max-w-[1280px] flex-col px-5 md:px-8">
            <TopNav />
            <main className="flex-1 py-6 md:py-10">{children}</main>
            <footer className="py-8 text-center text-xs text-hud-dim">
              <span className="opacity-70">DiGi-Wall.ai · calm money, clear mind</span>
            </footer>
          </div>
          <VoiceOrb />
        </ModeProvider>
      </body>
    </html>
  );
}

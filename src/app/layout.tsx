import type { Metadata } from "next";

import { AppShell } from "@/components/layout/app-shell";
import { AppStateProvider } from "@/components/providers/app-state-provider";

import "./globals.css";

export const metadata: Metadata = {
  title: "OptiZenqor Restaurant",
  description: "Premium branch-based restaurant website and ordering app.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppStateProvider>
          <AppShell>{children}</AppShell>
        </AppStateProvider>
      </body>
    </html>
  );
}

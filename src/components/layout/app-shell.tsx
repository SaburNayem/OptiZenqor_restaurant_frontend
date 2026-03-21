import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-brand-radial">
      <SiteHeader />
      <main className="mx-auto flex max-w-7xl flex-col gap-16 px-4 py-8 md:px-6 md:py-10">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}

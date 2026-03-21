"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { branches } from "@/data/mock-data";
import { useAppState } from "@/hooks/use-app-state";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Branches", href: "/branches" },
  { label: "Offers", href: "/offers" },
  { label: "Track Order", href: "/track-order" },
  { label: "Account", href: "/account" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { state, setBranch } = useAppState();

  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-linen/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between md:px-6">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-lg font-bold text-white">
              OQ
            </div>
            <div>
              <p className="font-serif text-2xl text-ink">OptiZenqor</p>
              <p className="text-xs uppercase tracking-[0.3em] text-stone-500">Restaurant</p>
            </div>
          </Link>
          <select
            className="rounded-full border border-stone-200 bg-white px-4 py-2 text-sm text-stone-700 outline-none transition focus:border-brass"
            value={state.selectedBranchId}
            onChange={(event) => setBranch(event.target.value)}
          >
            {branches.map((branch) => (
              <option key={branch.id} value={branch.id}>
                {branch.area}
              </option>
            ))}
          </select>
        </div>

        <nav className="flex flex-wrap items-center gap-2">
          {navItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  active ? "bg-ink text-white" : "text-stone-600 hover:bg-white hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/cart"
            className="rounded-full bg-brass px-5 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#a6793e]"
          >
            Cart
          </Link>
        </nav>
      </div>
    </header>
  );
}

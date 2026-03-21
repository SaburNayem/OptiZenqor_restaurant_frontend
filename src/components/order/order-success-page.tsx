"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { PageHero } from "@/components/shared/page-hero";

export function OrderSuccessPage() {
  const params = useSearchParams();
  const orderNumber = params.get("orderNumber") ?? "OPT-00000";

  return (
    <div className="space-y-10">
      <PageHero
        eyebrow="Order placed"
        title="Your table-worthy order is confirmed"
        description="The kitchen has received your order and the selected branch is preparing it now."
      />

      <section className="rounded-[2rem] border border-white/70 bg-white/90 p-10 text-center shadow-soft">
        <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-emerald-100 text-4xl text-emerald-700">
          ✓
        </div>
        <h2 className="mt-6 font-serif text-4xl text-ink">Order {orderNumber}</h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-stone-600">
          You can continue browsing the menu or jump straight into live order tracking.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/menu" className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5">
            Continue shopping
          </Link>
          <Link href="/track-order" className="rounded-full border border-stone-200 px-5 py-3 text-sm font-semibold text-ink transition hover:bg-stone-50">
            Track order
          </Link>
        </div>
      </section>
    </div>
  );
}

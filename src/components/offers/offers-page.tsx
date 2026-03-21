import { Link } from "react-router-dom";

import { offers } from "@/data/mock-data";
import { PageHero } from "@/components/shared/page-hero";

export function OffersPage() {
  return (
    <div className="space-y-10">
      <PageHero
        eyebrow="Offers"
        title="Curated savings without losing the premium feel"
        description="Coupons, featured promotions, and bundle meals are presented like part of the brand, not like noisy marketplace discounts."
      />

      <section className="grid gap-5 lg:grid-cols-3">
        {offers.map((offer) => (
          <div key={offer.id} className="rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brass">{offer.type}</p>
            <h2 className="mt-3 font-serif text-3xl text-ink">{offer.title}</h2>
            <p className="mt-2 text-sm font-medium text-stone-500">{offer.subtitle}</p>
            <p className="mt-4 text-sm leading-7 text-stone-600">{offer.description}</p>
            <div className="mt-6 flex items-center justify-between rounded-[1.4rem] bg-sand p-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-stone-500">Savings</p>
                <p className="mt-1 font-semibold text-ink">{offer.savingsLabel}</p>
              </div>
              <div className="text-right">
                <p className="text-xs uppercase tracking-[0.2em] text-stone-500">Ends</p>
                <p className="mt-1 font-semibold text-ink">{offer.endsOn}</p>
              </div>
            </div>
            {offer.code ? (
              <div className="mt-4 rounded-full border border-dashed border-stone-300 px-4 py-3 text-center text-sm font-semibold text-stone-700">
                Use code {offer.code}
              </div>
            ) : null}
            <Link
              to="/menu"
              className="mt-6 inline-flex rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            >
              Order now
            </Link>
          </div>
        ))}
      </section>
    </div>
  );
}

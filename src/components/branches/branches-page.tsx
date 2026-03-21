"use client";

import { useMemo, useState } from "react";

import { branches } from "@/data/mock-data";
import { useAppState } from "@/hooks/use-app-state";
import { PageHero } from "@/components/shared/page-hero";
import { StatusPill } from "@/components/shared/status-pill";

export function BranchesPage() {
  const { selectedBranch, setBranch } = useAppState();
  const [areaFilter, setAreaFilter] = useState("All");
  const areaOptions = ["All", ...new Set(branches.map((branch) => branch.area))];

  const visibleBranches = useMemo(() => {
    return areaFilter === "All"
      ? branches
      : branches.filter((branch) => branch.area === areaFilter);
  }, [areaFilter]);

  return (
    <div className="space-y-10">
      <PageHero
        eyebrow="Branches"
        title="Choose the right OptiZenqor branch"
        description="Each branch has its own availability, pace, and dining personality while staying true to the same premium restaurant brand."
      />

      <section className="flex flex-wrap gap-3">
        {areaOptions.map((area) => (
          <button
            key={area}
            type="button"
            onClick={() => setAreaFilter(area)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              areaFilter === area
                ? "bg-ink text-white"
                : "border border-stone-200 bg-white text-stone-600 hover:bg-stone-50"
            }`}
          >
            {area}
          </button>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.15fr,0.85fr]">
        <div className="grid gap-5 md:grid-cols-2">
          {visibleBranches.map((branch) => (
            <button
              key={branch.id}
              type="button"
              onClick={() => setBranch(branch.id)}
              className={`rounded-[2rem] border p-6 text-left shadow-soft transition hover:-translate-y-1 ${
                branch.id === selectedBranch.id
                  ? "border-brass bg-white"
                  : "border-white/60 bg-white/80"
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-brass">{branch.area}</p>
                  <h2 className="mt-2 font-serif text-3xl text-ink">{branch.name}</h2>
                </div>
                {branch.isFlagship ? <StatusPill label="Flagship" tone="neutral" /> : null}
              </div>
              <p className="mt-4 text-sm leading-6 text-stone-600">{branch.address}</p>
              <div className="mt-4 flex items-center gap-3">
                <StatusPill label={branch.isOpen ? "Open now" : "Closed"} tone={branch.isOpen ? "success" : "warning"} />
                <span className="text-sm text-stone-500">{branch.distanceKm} km away</span>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {branch.features.map((feature) => (
                  <span key={feature} className="rounded-full bg-sand px-3 py-1 text-xs font-medium text-stone-700">
                    {feature}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>

        <aside className="space-y-5">
          <div className="rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brass">Selected branch</p>
            <h3 className="mt-3 font-serif text-4xl text-ink">{selectedBranch.name}</h3>
            <p className="mt-4 text-sm leading-7 text-stone-600">{selectedBranch.address}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-[1.4rem] bg-sand p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-stone-500">Open hours</p>
                <p className="mt-2 font-semibold text-ink">{selectedBranch.openHours}</p>
              </div>
              <div className="rounded-[1.4rem] bg-sand p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-stone-500">Phone</p>
                <p className="mt-2 font-semibold text-ink">{selectedBranch.phone}</p>
              </div>
              <div className="rounded-[1.4rem] bg-sand p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-stone-500">Delivery</p>
                <p className="mt-2 font-semibold text-ink">{selectedBranch.averageDeliveryMinutes} min avg</p>
              </div>
              <div className="rounded-[1.4rem] bg-sand p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-stone-500">Branch label</p>
                <p className="mt-2 font-semibold text-ink">{selectedBranch.bannerLabel}</p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-dashed border-stone-300 bg-stone-100/80 p-8 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brass">Map Placeholder</p>
            <div className="mt-4 rounded-[1.5rem] bg-[linear-gradient(135deg,#f4ead7,#e8efe7)] p-8">
              <div className="grid h-60 place-items-center rounded-[1.5rem] border border-white/70 bg-white/70 text-center">
                <div>
                  <p className="font-serif text-3xl text-ink">{selectedBranch.area}</p>
                  <p className="mt-2 text-sm text-stone-600">
                    Interactive branch map can be connected to your preferred maps API later.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";

import { branches, menuCategories, menuItems } from "@/data/mock-data";
import { useAppState } from "@/hooks/use-app-state";
import { formatCurrency } from "@/lib/utils";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHero } from "@/components/shared/page-hero";
import { StatusPill } from "@/components/shared/status-pill";

export function MenuPage() {
  const { state, selectedBranch, selectedBranchMenu, setBranch, addToCart, toggleFavorite } = useAppState();
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [selectedItemId, setSelectedItemId] = useState<string | null>(selectedBranchMenu[0]?.id ?? null);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);

  const visibleItems = useMemo(() => {
    return selectedBranchMenu.filter((item) => {
      const categoryMatch = activeCategory === "All" || item.category === activeCategory;
      const searchMatch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase());
      return categoryMatch && searchMatch;
    });
  }, [activeCategory, search, selectedBranchMenu]);

  const popularItems = selectedBranchMenu.filter((item) => item.popular);
  const recommendedItems = selectedBranchMenu.filter((item) => item.recommended);
  const selectedItem = selectedBranchMenu.find((item) => item.id === selectedItemId) ?? null;

  useEffect(() => {
    if (!selectedBranchMenu.some((item) => item.id === selectedItemId)) {
      setSelectedItemId(selectedBranchMenu[0]?.id ?? null);
      setSelectedAddOns([]);
    }
  }, [selectedBranchMenu, selectedItemId]);

  return (
    <div className="space-y-10">
      <PageHero
        eyebrow="Menu"
        title={`Order from ${selectedBranch.name}`}
        description="Menus adapt by branch, so customers always see what is actually available nearby before they add to cart."
      />

      <section className="grid gap-6 rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-soft md:grid-cols-[1fr,1fr,1.1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brass">Select branch</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {branches.map((branch) => (
              <button
                key={branch.id}
                type="button"
                onClick={() => setBranch(branch.id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  branch.id === state.selectedBranchId
                    ? "bg-ink text-white"
                    : "border border-stone-200 bg-white text-stone-600 hover:bg-stone-50"
                }`}
              >
                {branch.area}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brass">Search dishes</p>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search signature dishes, bowls, desserts..."
            className="mt-4 w-full rounded-full border border-stone-200 bg-white px-5 py-3 outline-none transition focus:border-brass"
          />
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brass">Branch summary</p>
          <div className="mt-4 rounded-[1.5rem] bg-sand p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl text-ink">{selectedBranch.area}</h3>
              <StatusPill label={selectedBranch.isOpen ? "Open now" : "Closed"} tone={selectedBranch.isOpen ? "success" : "warning"} />
            </div>
            <p className="mt-3 text-sm leading-6 text-stone-600">{selectedBranch.address}</p>
            <p className="mt-2 text-sm text-stone-500">
              Delivery in {selectedBranch.averageDeliveryMinutes} min • {selectedBranch.phone}
            </p>
          </div>
        </div>
      </section>

      <section className="flex flex-wrap gap-3">
        {["All", ...menuCategories].map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              category === activeCategory
                ? "bg-ink text-white"
                : "border border-stone-200 bg-white text-stone-600 hover:bg-stone-50"
            }`}
          >
            {category}
          </button>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.2fr,0.8fr]">
        <div className="space-y-6">
          {visibleItems.length ? (
            <div className="grid gap-5 md:grid-cols-2">
              {visibleItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedItemId(item.id);
                    setSelectedAddOns([]);
                  }}
                  className="rounded-[2rem] border border-white/60 bg-white p-5 text-left shadow-soft transition hover:-translate-y-1"
                >
                  <div className={`h-40 rounded-[1.5rem] bg-gradient-to-br ${item.imageAccent}`} />
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.2em] text-brass">{item.category}</p>
                      <h3 className="mt-2 font-serif text-2xl text-ink">{item.name}</h3>
                    </div>
                    <span className="rounded-full bg-sand px-3 py-1 text-sm font-semibold text-ink">
                      {formatCurrency(item.price)}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-stone-600">{item.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600">
                        {tag}
                      </span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <EmptyState
              title="No dishes match this filter"
              description="Try another category or search phrase to explore what this branch is serving."
              actionLabel="Reset Menu"
              actionHref="/menu"
            />
          )}

          <div className="rounded-[2rem] border border-white/60 bg-white/80 p-6 shadow-soft">
            <h3 className="font-serif text-3xl text-ink">Popular in {selectedBranch.area}</h3>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {popularItems.map((item) => (
                <div key={item.id} className="rounded-[1.5rem] bg-sand p-4">
                  <p className="font-semibold text-ink">{item.name}</p>
                  <p className="mt-1 text-sm text-stone-600">{item.prepTimeMinutes} min prep</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-soft">
          {selectedItem ? (
            <div className="space-y-5">
              <div className={`h-56 rounded-[1.75rem] bg-gradient-to-br ${selectedItem.imageAccent}`} />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-brass">{selectedItem.category}</p>
                  <h3 className="mt-2 font-serif text-3xl text-ink">{selectedItem.name}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => toggleFavorite(selectedItem.id)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    state.favorites.includes(selectedItem.id)
                      ? "bg-rose-100 text-rose-700"
                      : "bg-stone-100 text-stone-600"
                  }`}
                >
                  {state.favorites.includes(selectedItem.id) ? "Favorited" : "Add to favorites"}
                </button>
              </div>
              <p className="text-sm leading-7 text-stone-600">{selectedItem.description}</p>
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-[1.2rem] bg-sand p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-stone-500">Calories</p>
                  <p className="mt-2 font-semibold text-ink">{selectedItem.calories}</p>
                </div>
                <div className="rounded-[1.2rem] bg-sand p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-stone-500">Spice</p>
                  <p className="mt-2 font-semibold text-ink">{selectedItem.spicyLevel}</p>
                </div>
                <div className="rounded-[1.2rem] bg-sand p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-stone-500">Ready</p>
                  <p className="mt-2 font-semibold text-ink">{selectedItem.prepTimeMinutes} min</p>
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brass">Customize</p>
                <div className="mt-3 space-y-3">
                  {selectedItem.addOns.map((addOn) => {
                    const checked = selectedAddOns.includes(addOn.id);
                    return (
                      <label
                        key={addOn.id}
                        className="flex cursor-pointer items-center justify-between rounded-[1.2rem] border border-stone-200 p-4"
                      >
                        <div>
                          <p className="font-medium text-ink">{addOn.label}</p>
                          <p className="text-sm text-stone-500">{formatCurrency(addOn.price)}</p>
                        </div>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setSelectedAddOns((current) =>
                              checked ? current.filter((id) => id !== addOn.id) : [...current, addOn.id],
                            )
                          }
                        />
                      </label>
                    );
                  })}
                </div>
              </div>
              <button
                type="button"
                onClick={() => addToCart(selectedItem.id, selectedAddOns)}
                className="w-full rounded-full bg-ink px-5 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5"
              >
                Add to cart • {formatCurrency(selectedItem.price)}
              </button>
              {recommendedItems.length ? (
                <div className="border-t border-stone-200 pt-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brass">Recommended next</p>
                  <div className="mt-3 space-y-3">
                    {recommendedItems.slice(0, 3).map((item) => (
                      <div key={item.id} className="flex items-center justify-between rounded-[1.2rem] bg-sand p-4">
                        <div>
                          <p className="font-medium text-ink">{item.name}</p>
                          <p className="text-sm text-stone-500">{item.category}</p>
                        </div>
                        <span className="text-sm font-semibold text-ink">{formatCurrency(item.price)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          ) : (
            <EmptyState
              title="Select a dish"
              description="Choose an item from the menu to view details, add-ons, and ordering options."
            />
          )}
        </aside>
      </section>
    </div>
  );
}

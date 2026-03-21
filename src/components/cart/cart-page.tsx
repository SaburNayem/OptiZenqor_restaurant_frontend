"use client";

import { Link } from "react-router-dom";

import { useAppState } from "@/hooks/use-app-state";
import { formatCurrency } from "@/lib/utils";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHero } from "@/components/shared/page-hero";
import { QuantityStepper } from "@/components/shared/quantity-stepper";

export function CartPage() {
  const {
    state,
    cartDetails,
    totals,
    setCartInstructions,
    applyCoupon,
    updateCartQty,
    removeFromCart,
  } = useAppState();

  return (
    <div className="space-y-10">
      <PageHero
        eyebrow="Cart"
        title="Review your order before checkout"
        description="Quantities, customization, coupon savings, and delivery notes all stay visible in one clear ordering flow."
      />

      {cartDetails.length ? (
        <section className="grid gap-6 lg:grid-cols-[1.2fr,0.8fr]">
          <div className="space-y-4">
            {cartDetails.map(({ cartItemId, item, quantity, addOnIds, lineTotal }) => (
              <div key={cartItemId} className="rounded-[2rem] border border-white/70 bg-white/85 p-5 shadow-soft">
                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                  <div className="flex-1">
                    <p className="text-sm uppercase tracking-[0.2em] text-brass">{item.category}</p>
                    <h2 className="mt-2 font-serif text-3xl text-ink">{item.name}</h2>
                    <p className="mt-3 text-sm leading-6 text-stone-600">{item.description}</p>
                    {addOnIds.length ? (
                      <p className="mt-3 text-sm text-stone-500">
                        Add-ons:{" "}
                        {addOnIds
                          .map((id) => item.addOns.find((addOn) => addOn.id === id)?.label)
                          .filter(Boolean)
                          .join(", ")}
                      </p>
                    ) : null}
                  </div>
                  <div className="space-y-4">
                    <p className="text-right text-lg font-semibold text-ink">{formatCurrency(lineTotal)}</p>
                    <QuantityStepper value={quantity} onChange={(next) => updateCartQty(cartItemId, next)} />
                    <button
                      type="button"
                      onClick={() => removeFromCart(cartItemId)}
                      className="text-sm font-medium text-rose-600"
                    >
                      Remove item
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <div className="rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-soft">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brass">Special instruction</p>
              <textarea
                value={state.specialInstructions}
                onChange={(event) => setCartInstructions(event.target.value)}
                rows={4}
                className="mt-4 w-full rounded-[1.5rem] border border-stone-200 px-5 py-4 outline-none transition focus:border-brass"
                placeholder="Add delivery or packaging notes..."
              />
            </div>
          </div>

          <aside className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brass">Summary</p>
            <div className="mt-5 rounded-[1.5rem] bg-sand p-5">
              <label className="text-sm font-medium text-stone-700">Coupon code</label>
              <input
                value={state.appliedCoupon}
                onChange={(event) => applyCoupon(event.target.value)}
                className="mt-3 w-full rounded-full border border-stone-200 bg-white px-4 py-3 outline-none transition focus:border-brass"
                placeholder="Enter coupon"
              />
            </div>
            <div className="mt-6 space-y-4 text-sm text-stone-600">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span>{formatCurrency(totals.subtotal)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Tax</span>
                <span>{formatCurrency(totals.tax)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Delivery</span>
                <span>{totals.delivery === 0 ? "Free" : formatCurrency(totals.delivery)}</span>
              </div>
              <div className="flex items-center justify-between text-emerald-700">
                <span>Discount</span>
                <span>-{formatCurrency(totals.discount)}</span>
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-stone-200 pt-5">
              <span className="text-base font-semibold text-ink">Total</span>
              <span className="text-2xl font-semibold text-ink">{formatCurrency(totals.total)}</span>
            </div>
            <Link
              to="/checkout"
              className="mt-6 inline-flex w-full justify-center rounded-full bg-ink px-5 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            >
              Proceed to checkout
            </Link>
          </aside>
        </section>
      ) : (
        <EmptyState
          title="Your cart is empty"
          description="Browse the menu and add dishes from your selected branch to begin an order."
          actionLabel="Browse Menu"
          actionHref="/menu"
        />
      )}
    </div>
  );
}

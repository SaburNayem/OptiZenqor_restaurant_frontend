"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { useAppState } from "@/hooks/use-app-state";
import { formatCurrency } from "@/lib/utils";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHero } from "@/components/shared/page-hero";

export function CheckoutPage() {
  const router = useRouter();
  const {
    cartDetails,
    totals,
    addresses,
    paymentMethods,
    selectedBranch,
    state,
    setAddress,
    setPaymentMethod,
    placeOrder,
  } = useAppState();
  const [deliveryNote, setDeliveryNote] = useState("Please ring the bell once and call on arrival.");

  if (!cartDetails.length) {
    return (
      <EmptyState
        title="No items to checkout"
        description="Add items to your cart before continuing to checkout."
        actionLabel="Return to menu"
        actionHref="/menu"
      />
    );
  }

  return (
    <div className="space-y-10">
      <PageHero
        eyebrow="Checkout"
        title="Delivery details and payment"
        description="Saved addresses, payment methods, branch details, and order summary are structured for an API-ready checkout flow."
      />

      <section className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="space-y-6">
          <div className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brass">Saved addresses</p>
            <div className="mt-5 grid gap-4">
              {addresses.map((address) => (
                <button
                  key={address.id}
                  type="button"
                  onClick={() => setAddress(address.id)}
                  className={`rounded-[1.5rem] border p-4 text-left transition ${
                    state.selectedAddressId === address.id
                      ? "border-brass bg-sand"
                      : "border-stone-200 hover:bg-stone-50"
                  }`}
                >
                  <p className="font-semibold text-ink">{address.label}</p>
                  <p className="mt-2 text-sm text-stone-600">{address.addressLine}</p>
                  <p className="mt-1 text-sm text-stone-500">{address.area}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brass">Payment methods</p>
            <div className="mt-5 grid gap-4">
              {paymentMethods.map((method) => (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => setPaymentMethod(method.id)}
                  className={`rounded-[1.5rem] border p-4 text-left transition ${
                    state.selectedPaymentMethodId === method.id
                      ? "border-brass bg-sand"
                      : "border-stone-200 hover:bg-stone-50"
                  }`}
                >
                  <p className="font-semibold text-ink">{method.label}</p>
                  <p className="mt-1 text-sm text-stone-500">{method.details}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brass">Delivery note</p>
            <textarea
              value={deliveryNote}
              onChange={(event) => setDeliveryNote(event.target.value)}
              rows={4}
              className="mt-4 w-full rounded-[1.5rem] border border-stone-200 px-5 py-4 outline-none transition focus:border-brass"
            />
          </div>
        </div>

        <aside className="rounded-[2rem] border border-white/70 bg-white/95 p-6 shadow-soft">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brass">Order summary</p>
          <div className="mt-5 rounded-[1.5rem] bg-sand p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-stone-500">Preparing from</p>
            <h2 className="mt-2 font-serif text-3xl text-ink">{selectedBranch.name}</h2>
            <p className="mt-2 text-sm text-stone-600">{selectedBranch.address}</p>
          </div>
          <div className="mt-6 space-y-3">
            {cartDetails.map(({ cartItemId, item, quantity, lineTotal }) => (
              <div key={cartItemId} className="flex items-center justify-between text-sm text-stone-600">
                <span>
                  {item.name} x {quantity}
                </span>
                <span>{formatCurrency(lineTotal)}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 space-y-3 border-t border-stone-200 pt-5 text-sm text-stone-600">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span>{formatCurrency(totals.subtotal)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Total</span>
              <span className="text-lg font-semibold text-ink">{formatCurrency(totals.total)}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              const orderNumber = placeOrder();
              router.push(`/order-success?orderNumber=${orderNumber}`);
            }}
            className="mt-6 w-full rounded-full bg-ink px-5 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5"
          >
            Place order
          </button>
          <Link href="/cart" className="mt-4 inline-flex text-sm font-medium text-stone-500">
            Return to cart
          </Link>
        </aside>
      </section>
    </div>
  );
}

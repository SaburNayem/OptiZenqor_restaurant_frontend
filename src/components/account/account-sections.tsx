"use client";

import { Link } from "react-router-dom";

import { useAppState } from "@/hooks/use-app-state";
import { formatCurrency } from "@/lib/utils";
import { EmptyState } from "@/components/shared/empty-state";

export function AddressesSection() {
  const { addresses } = useAppState();

  return (
    <div className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-soft">
      <h1 className="font-serif text-4xl text-ink">Saved addresses</h1>
      <div className="mt-6 grid gap-4">
        {addresses.map((address) => (
          <div key={address.id} className="rounded-[1.5rem] bg-sand p-5">
            <p className="font-semibold text-ink">{address.label}</p>
            <p className="mt-2 text-sm text-stone-600">{address.addressLine}</p>
            <p className="mt-1 text-sm text-stone-500">{address.area}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PaymentMethodsSection() {
  const { paymentMethods } = useAppState();

  return (
    <div className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-soft">
      <h1 className="font-serif text-4xl text-ink">Payment methods</h1>
      <div className="mt-6 grid gap-4">
        {paymentMethods.map((method) => (
          <div key={method.id} className="rounded-[1.5rem] bg-sand p-5">
            <p className="font-semibold text-ink">{method.label}</p>
            <p className="mt-2 text-sm text-stone-500">{method.details}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FavoritesSection() {
  const { favoriteItems } = useAppState();

  if (!favoriteItems.length) {
    return (
      <EmptyState
        title="No favorites yet"
        description="Save dishes from the menu to build your personal shortlist."
        actionLabel="Browse menu"
        actionHref="/menu"
      />
    );
  }

  return (
    <div className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-soft">
      <h1 className="font-serif text-4xl text-ink">Favorite dishes</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {favoriteItems.map((item) => (
          <div key={item.id} className="rounded-[1.5rem] bg-sand p-5">
            <p className="font-semibold text-ink">{item.name}</p>
            <p className="mt-2 text-sm text-stone-600">{item.description}</p>
            <p className="mt-3 text-sm font-semibold text-ink">{formatCurrency(item.price)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function OrdersSection() {
  const { orderHistory, reorder } = useAppState();

  return (
    <div className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-soft">
      <h1 className="font-serif text-4xl text-ink">Order history</h1>
      <div className="mt-6 space-y-4">
        {orderHistory.map((order) => (
          <div key={order.id} className="rounded-[1.5rem] bg-sand p-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-semibold text-ink">{order.orderNumber}</p>
                <p className="mt-1 text-sm text-stone-500">{order.createdAt} • {order.status}</p>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => reorder(order.id)}
                  className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white"
                >
                  Reorder
                </button>
                <Link to="/track-order" className="rounded-full border border-stone-200 px-4 py-2 text-sm font-semibold text-ink">
                  Track
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function NotificationsSection() {
  const { notifications } = useAppState();

  return (
    <div className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-soft">
      <h1 className="font-serif text-4xl text-ink">Notifications</h1>
      <div className="mt-6 space-y-4">
        {notifications.map((notification) => (
          <div key={notification.id} className="rounded-[1.5rem] bg-sand p-5">
            <div className="flex items-center justify-between gap-4">
              <p className="font-semibold text-ink">{notification.title}</p>
              <span className="text-sm text-stone-500">{notification.time}</span>
            </div>
            <p className="mt-3 text-sm leading-6 text-stone-600">{notification.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SettingsSection() {
  return (
    <div className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-soft">
      <h1 className="font-serif text-4xl text-ink">Settings</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {[
          "Marketing notifications",
          "Order status SMS",
          "Saved card protection",
          "Language preferences",
        ].map((item) => (
          <div key={item} className="flex items-center justify-between rounded-[1.5rem] bg-sand p-5">
            <p className="text-sm font-medium text-ink">{item}</p>
            <div className="h-6 w-11 rounded-full bg-ink" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function HelpSection() {
  return (
    <div className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-soft">
      <h1 className="font-serif text-4xl text-ink">Help & support</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-[1.5rem] bg-sand p-5">
          <p className="font-semibold text-ink">Live chat placeholder</p>
          <p className="mt-3 text-sm leading-6 text-stone-600">
            Connect your preferred support provider or in-app chat service here.
          </p>
        </div>
        <div className="rounded-[1.5rem] bg-sand p-5">
          <p className="font-semibold text-ink">Call support</p>
          <p className="mt-3 text-sm leading-6 text-stone-600">
            Call +880 1700-000111 for branch assistance, delivery issues, or payment help.
          </p>
        </div>
      </div>
    </div>
  );
}

"use client";

import { Link } from "react-router-dom";

import { useAppState } from "@/hooks/use-app-state";
import { getInitials } from "@/lib/utils";

export function AccountOverview() {
  const { profile, favoriteItems, orderHistory, notifications } = useAppState();

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-soft">
        <div className="flex flex-col gap-5 md:flex-row md:items-center">
          <div className="grid h-20 w-20 place-items-center rounded-full bg-ink text-2xl font-semibold text-white">
            {getInitials(profile.name)}
          </div>
          <div>
            <h1 className="font-serif text-4xl text-ink">{profile.name}</h1>
            <p className="mt-2 text-sm text-stone-600">{profile.email} • {profile.phone}</p>
            <p className="mt-2 inline-flex rounded-full bg-sand px-4 py-2 text-sm font-semibold text-ink">
              {profile.membershipTier}
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <div className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-soft">
          <p className="text-sm text-stone-500">Favorites</p>
          <p className="mt-2 font-serif text-4xl text-ink">{favoriteItems.length}</p>
          <Link to="/account/favorites" className="mt-4 inline-flex text-sm font-medium text-stone-500">
            View saved dishes
          </Link>
        </div>
        <div className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-soft">
          <p className="text-sm text-stone-500">Orders</p>
          <p className="mt-2 font-serif text-4xl text-ink">{orderHistory.length}</p>
          <Link to="/account/orders" className="mt-4 inline-flex text-sm font-medium text-stone-500">
            View history
          </Link>
        </div>
        <div className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-soft">
          <p className="text-sm text-stone-500">Notifications</p>
          <p className="mt-2 font-serif text-4xl text-ink">{notifications.length}</p>
          <Link to="/account/notifications" className="mt-4 inline-flex text-sm font-medium text-stone-500">
            Open inbox
          </Link>
        </div>
      </div>
    </div>
  );
}

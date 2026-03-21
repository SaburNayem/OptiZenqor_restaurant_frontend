import Link from "next/link";

const accountLinks = [
  { href: "/account", label: "Profile" },
  { href: "/account/addresses", label: "Saved Addresses" },
  { href: "/account/payment-methods", label: "Payment Methods" },
  { href: "/account/favorites", label: "Favorites" },
  { href: "/account/orders", label: "Order History" },
  { href: "/account/notifications", label: "Notifications" },
  { href: "/account/settings", label: "Settings" },
  { href: "/account/help", label: "Help & Support" },
];

export function AccountNav() {
  return (
    <aside className="rounded-[2rem] border border-white/70 bg-white/85 p-5 shadow-soft">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brass">Account</p>
      <div className="mt-5 space-y-2">
        {accountLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="block rounded-[1.2rem] px-4 py-3 text-sm font-medium text-stone-600 transition hover:bg-sand hover:text-ink"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </aside>
  );
}

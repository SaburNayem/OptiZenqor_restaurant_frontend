import { NavLink } from "react-router-dom";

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
          <NavLink
            key={link.href}
            to={link.href}
            className={({ isActive }) =>
              `block rounded-[1.2rem] px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-sand text-ink"
                  : "text-stone-600 hover:bg-sand hover:text-ink"
              }`
            }
            end={link.href === "/account"}
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    </aside>
  );
}

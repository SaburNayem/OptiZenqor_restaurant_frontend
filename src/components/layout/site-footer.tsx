import { Link } from "react-router-dom";

export function SiteFooter() {
  return (
    <footer className="border-t border-stone-200 bg-[#151917] text-stone-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-[1.5fr,1fr,1fr,1fr] md:px-6">
        <div>
          <p className="font-serif text-3xl text-white">OptiZenqor Restaurant</p>
          <p className="mt-4 max-w-sm text-sm leading-6 text-stone-400">
            A premium branch-based dining and ordering experience with elevated cuisine, polished service, and thoughtful delivery.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brass">Explore</p>
          <div className="mt-4 space-y-3 text-sm text-stone-300">
            <Link to="/menu" className="block hover:text-white">Menu</Link>
            <Link to="/branches" className="block hover:text-white">Branches</Link>
            <Link to="/offers" className="block hover:text-white">Offers</Link>
            <Link to="/track-order" className="block hover:text-white">Track Order</Link>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brass">Account</p>
          <div className="mt-4 space-y-3 text-sm text-stone-300">
            <Link to="/account" className="block hover:text-white">Profile</Link>
            <Link to="/account/orders" className="block hover:text-white">Order History</Link>
            <Link to="/account/help" className="block hover:text-white">Help</Link>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brass">Legal</p>
          <div className="mt-4 space-y-3 text-sm text-stone-300">
            <Link to="/legal/privacy" className="block hover:text-white">Privacy</Link>
            <Link to="/legal/terms" className="block hover:text-white">Terms</Link>
            <Link to="/legal/refund" className="block hover:text-white">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

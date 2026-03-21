import { branches, menuItems, orderHistory } from "@/data/mock-data";
import { formatCurrency } from "@/lib/utils";
import { PageHero } from "@/components/shared/page-hero";

const timeline = ["Confirmed", "Preparing", "Out for delivery", "Delivered"] as const;

export function OrderTrackingPage() {
  const currentOrder = orderHistory[0];
  const activeIndex = timeline.indexOf(currentOrder.status);
  const branch = branches.find((item) => item.id === currentOrder.branchId) ?? branches[0];
  const orderItems = currentOrder.itemIds
    .map((id) => menuItems.find((item) => item.id === id))
    .filter(Boolean);

  return (
    <div className="space-y-10">
      <PageHero
        eyebrow="Track Order"
        title={`Live update for ${currentOrder.orderNumber}`}
        description="Customers can quickly see where the order stands, what branch is handling it, and how to get support if needed."
      />

      <section className="grid gap-6 lg:grid-cols-[1fr,0.9fr]">
        <div className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-soft">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brass">Status timeline</p>
          <div className="mt-6 space-y-5">
            {timeline.map((step, index) => {
              const isActive = index <= activeIndex;
              return (
                <div key={step} className="flex items-center gap-4">
                  <div className={`grid h-10 w-10 place-items-center rounded-full ${isActive ? "bg-ink text-white" : "bg-stone-200 text-stone-500"}`}>
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-semibold text-ink">{step}</p>
                    <p className="text-sm text-stone-500">
                      {isActive ? "Completed or active" : "Pending"}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brass">Order summary</p>
            <div className="mt-5 space-y-3">
              {orderItems.map((item) =>
                item ? (
                  <div key={item.id} className="flex items-center justify-between text-sm text-stone-600">
                    <span>{item.name}</span>
                    <span>{formatCurrency(item.price)}</span>
                  </div>
                ) : null,
              )}
            </div>
            <div className="mt-6 border-t border-stone-200 pt-4">
              <p className="text-lg font-semibold text-ink">{formatCurrency(currentOrder.total)}</p>
              <p className="text-sm text-stone-500">{currentOrder.createdAt}</p>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brass">Branch info</p>
            <h2 className="mt-3 font-serif text-3xl text-ink">{branch.name}</h2>
            <p className="mt-3 text-sm leading-7 text-stone-600">{branch.address}</p>
            <p className="mt-2 text-sm text-stone-500">{branch.phone} • {branch.openHours}</p>
          </div>

          <div className="rounded-[2rem] border border-dashed border-stone-300 bg-stone-100/80 p-6 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brass">Support</p>
            <p className="mt-3 text-sm leading-7 text-stone-600">
              Live chat, call support, and complaint workflows can be plugged into this placeholder section later.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

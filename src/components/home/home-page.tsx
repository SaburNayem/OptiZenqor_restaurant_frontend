"use client";

import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

import { branches, menuItems, promoSlides, testimonials, whyChooseUs } from "@/data/mock-data";
import { useAppState } from "@/hooks/use-app-state";
import { formatCurrency } from "@/lib/utils";
import { SectionHeading } from "@/components/shared/section-heading";
import { StatusPill } from "@/components/shared/status-pill";

export function HomePage() {
  const { selectedBranch, setBranch } = useAppState();
  const featuredFoods = menuItems.filter((item) => item.featured).slice(0, 3);
  const popularFoods = menuItems.filter((item) => item.popular).slice(0, 4);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % promoSlides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = promoSlides[activeSlide];

  return (
    <div className="space-y-16">
      <section className="grid gap-8 overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 p-8 shadow-glow backdrop-blur md:grid-cols-[1.15fr,0.85fr] md:p-12">
        <div className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brass">Branch-Based Fine Casual Dining</p>
          <h1 className="max-w-3xl font-serif text-5xl leading-tight text-ink md:text-7xl">
            One restaurant brand, multiple exceptional branches.
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-stone-600">
            OptiZenqor Restaurant blends premium dining aesthetics with a polished ordering flow. Pick your nearest branch, discover chef-led dishes, and order with confidence.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/menu"
              className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            >
              Order From {selectedBranch.area}
            </Link>
            <Link
              to="/branches"
              className="rounded-full border border-stone-200 px-6 py-3 text-sm font-semibold text-ink transition hover:bg-stone-100"
            >
              Explore Branches
            </Link>
          </div>
          <div className="grid gap-4 pt-4 sm:grid-cols-3">
            <div className="rounded-[1.5rem] bg-sand p-5">
              <p className="text-3xl font-semibold text-ink">3</p>
              <p className="mt-1 text-sm text-stone-600">Distinct branches</p>
            </div>
            <div className="rounded-[1.5rem] bg-sand p-5">
              <p className="text-3xl font-semibold text-ink">25m</p>
              <p className="mt-1 text-sm text-stone-600">Average delivery ETA</p>
            </div>
            <div className="rounded-[1.5rem] bg-sand p-5">
              <p className="text-3xl font-semibold text-ink">4.9</p>
              <p className="mt-1 text-sm text-stone-600">Guest satisfaction</p>
            </div>
          </div>
        </div>

        <div className="relative rounded-[2rem] bg-gradient-to-br from-[#1f2622] via-[#293d35] to-[#b98a49] p-8 text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.24),transparent_35%)]" />
          <div className="relative space-y-6">
            <div className="rounded-[1.5rem] border border-white/20 bg-white/10 p-5 backdrop-blur">
              <p className="text-sm uppercase tracking-[0.24em] text-white/70">Selected Branch</p>
              <h2 className="mt-2 font-serif text-3xl">{selectedBranch.name}</h2>
              <p className="mt-3 text-sm leading-6 text-white/80">
                {selectedBranch.address} • {selectedBranch.openHours}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {selectedBranch.features.map((feature) => (
                  <span
                    key={feature}
                    className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/85"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
            <div className="grid gap-3">
              {branches.map((branch) => (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => setBranch(branch.id)}
                  className={`rounded-[1.5rem] border p-4 text-left transition ${
                    branch.id === selectedBranch.id
                      ? "border-white/40 bg-white/15"
                      : "border-white/10 bg-black/10 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{branch.area}</p>
                      <p className="text-sm text-white/70">{branch.bannerLabel}</p>
                    </div>
                    <StatusPill label={branch.isOpen ? "Open now" : "Closed"} tone={branch.isOpen ? "success" : "warning"} />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-8 md:grid-cols-[1.1fr,0.9fr]">
        <div className="rounded-[2rem] bg-[#181b1b] p-8 text-white shadow-soft md:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brass">{currentSlide.eyebrow}</p>
          <h2 className="mt-4 max-w-xl font-serif text-4xl md:text-5xl">{currentSlide.title}</h2>
          <p className="mt-4 max-w-lg leading-7 text-stone-300">{currentSlide.description}</p>
          <Link
            to={currentSlide.ctaHref}
            className="mt-8 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5"
          >
            {currentSlide.ctaLabel}
          </Link>
          <div className="mt-8 flex gap-2">
            {promoSlides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveSlide(index)}
                className={`h-2 rounded-full transition ${index === activeSlide ? "w-10 bg-brass" : "w-2 bg-white/30"}`}
              />
            ))}
          </div>
        </div>
        <div className="grid gap-4">
          {featuredFoods.map((item, index) => (
            <div
              key={item.id}
              className={`rounded-[2rem] border border-white/70 bg-gradient-to-br ${item.imageAccent} p-6 shadow-soft animate-fadeUp`}
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-600">{item.category}</p>
                  <h3 className="mt-2 font-serif text-3xl text-ink">{item.name}</h3>
                  <p className="mt-3 max-w-md text-sm leading-6 text-stone-700">{item.description}</p>
                </div>
                <span className="rounded-full bg-white/80 px-3 py-1 text-sm font-semibold text-ink">
                  {formatCurrency(item.price)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Curated Menu"
          title="Featured foods and popular signatures"
          description="The menu blends plated signature dishes, comfort bowls, and stylish desserts designed for both dine-in and delivery."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {popularFoods.map((item) => (
            <div key={item.id} className="rounded-[2rem] border border-white/60 bg-white/80 p-6 shadow-soft transition hover:-translate-y-1">
              <div className={`h-44 rounded-[1.5rem] bg-gradient-to-br ${item.imageAccent}`} />
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl text-ink">{item.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-stone-600">{item.description}</p>
                </div>
                <span className="rounded-full bg-sand px-3 py-1 text-sm font-semibold text-ink">
                  {formatCurrency(item.price)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {whyChooseUs.map((item) => (
          <div key={item.title} className="rounded-[2rem] border border-white/60 bg-white/75 p-6 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brass">Why us</p>
            <h3 className="mt-4 font-serif text-2xl text-ink">{item.title}</h3>
            <p className="mt-3 text-sm leading-7 text-stone-600">{item.description}</p>
          </div>
        ))}
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Top Branches"
          title="Every branch has its own rhythm"
          description="Choose the branch that matches your location, dining mood, or menu preference."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {branches.map((branch) => (
            <div key={branch.id} className="rounded-[2rem] border border-white/60 bg-white p-6 shadow-soft">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-brass">{branch.area}</p>
                  <h3 className="mt-2 font-serif text-2xl text-ink">{branch.name}</h3>
                </div>
                {branch.isFlagship ? <StatusPill label="Flagship" tone="neutral" /> : null}
              </div>
              <p className="mt-4 text-sm leading-6 text-stone-600">{branch.address}</p>
              <p className="mt-2 text-sm text-stone-500">{branch.distanceKm} km away • {branch.averageDeliveryMinutes} min</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {branch.features.map((feature) => (
                  <span key={feature} className="rounded-full bg-sand px-3 py-1 text-xs font-medium text-stone-700">
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <div key={testimonial.id} className="rounded-[2rem] border border-white/60 bg-white/80 p-6 shadow-soft">
            <p className="font-serif text-2xl text-ink">“</p>
            <p className="mt-2 text-sm leading-7 text-stone-600">{testimonial.quote}</p>
            <div className="mt-6">
              <p className="font-semibold text-ink">{testimonial.name}</p>
              <p className="text-sm text-stone-500">{testimonial.role}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="rounded-[2rem] bg-gradient-to-r from-ink via-[#20352f] to-moss p-8 text-white shadow-glow md:flex md:items-center md:justify-between md:p-10">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brass">App-Store Quality Experience</p>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl">Save branches, reorder favorites, and keep every meal one tap away.</h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-stone-300">
            Designed for repeat customers with saved addresses, favorites, notifications, order history, and polished checkout.
          </p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3 md:mt-0">
          <Link to="/signup" className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5">
            Create Account
          </Link>
          <Link to="/menu" className="rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
            Start Ordering
          </Link>
        </div>
      </section>
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="rounded-[2rem] border border-white/60 bg-white/75 p-8 shadow-soft backdrop-blur md:p-12">
      <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brass">{eyebrow}</p>
      <h1 className="mt-4 max-w-3xl font-serif text-4xl text-ink md:text-5xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-stone-600">{description}</p>
    </section>
  );
}

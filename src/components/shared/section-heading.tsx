export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brass">{eyebrow}</p>
      <h2 className="max-w-2xl font-serif text-3xl text-ink md:text-4xl">{title}</h2>
      {description ? <p className="max-w-2xl text-base leading-7 text-stone-600">{description}</p> : null}
    </div>
  );
}

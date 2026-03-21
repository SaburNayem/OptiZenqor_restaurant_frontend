import { Link } from "react-router-dom";

export function AuthPage({
  title,
  description,
  submitLabel,
  secondaryHref,
  secondaryLabel,
  showOtp,
}: {
  title: string;
  description: string;
  submitLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  showOtp?: boolean;
}) {
  return (
    <div className="mx-auto w-full max-w-lg rounded-[2rem] border border-white/70 bg-white/90 p-8 shadow-soft md:p-10">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brass">Account access</p>
      <h1 className="mt-4 font-serif text-4xl text-ink">{title}</h1>
      <p className="mt-4 text-sm leading-7 text-stone-600">{description}</p>

      <form className="mt-8 space-y-4">
        <input className="w-full rounded-full border border-stone-200 px-5 py-3 outline-none transition focus:border-brass" placeholder="Email or phone" />
        {!showOtp ? <input className="w-full rounded-full border border-stone-200 px-5 py-3 outline-none transition focus:border-brass" placeholder="Password" type="password" /> : null}
        {showOtp ? (
          <div className="grid grid-cols-4 gap-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <input
                key={index}
                className="rounded-2xl border border-stone-200 px-4 py-5 text-center text-xl outline-none transition focus:border-brass"
                maxLength={1}
              />
            ))}
          </div>
        ) : null}
        <button type="button" className="w-full rounded-full bg-ink px-5 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5">
          {submitLabel}
        </button>
      </form>

      {secondaryHref && secondaryLabel ? (
        <Link to={secondaryHref} className="mt-6 inline-flex text-sm font-medium text-stone-500">
          {secondaryLabel}
        </Link>
      ) : null}
    </div>
  );
}

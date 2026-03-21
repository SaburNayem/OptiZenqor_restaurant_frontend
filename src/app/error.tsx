"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="rounded-[2rem] border border-white/70 bg-white/90 p-8 text-center shadow-soft">
      <h2 className="font-serif text-4xl text-ink">Something went wrong</h2>
      <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-stone-600">
        This screen includes an API-ready error state so failures can be handled gracefully later.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white"
      >
        Try again
      </button>
    </div>
  );
}

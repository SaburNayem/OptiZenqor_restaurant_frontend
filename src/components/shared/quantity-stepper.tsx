"use client";

export function QuantityStepper({
  value,
  onChange,
}: {
  value: number;
  onChange: (next: number) => void;
}) {
  return (
    <div className="inline-flex items-center rounded-full border border-stone-200 bg-white p-1">
      <button
        className="h-8 w-8 rounded-full text-lg text-stone-700 transition hover:bg-stone-100"
        onClick={() => onChange(Math.max(0, value - 1))}
        type="button"
      >
        -
      </button>
      <span className="min-w-10 text-center text-sm font-semibold">{value}</span>
      <button
        className="h-8 w-8 rounded-full text-lg text-stone-700 transition hover:bg-stone-100"
        onClick={() => onChange(value + 1)}
        type="button"
      >
        +
      </button>
    </div>
  );
}

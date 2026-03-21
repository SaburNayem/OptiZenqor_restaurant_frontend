export function StatusPill({
  label,
  tone = "neutral",
}: {
  label: string;
  tone?: "success" | "warning" | "neutral";
}) {
  const toneMap = {
    success: "bg-emerald-100 text-emerald-700",
    warning: "bg-rose-100 text-rose-700",
    neutral: "bg-stone-100 text-stone-700",
  };

  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${toneMap[tone]}`}>
      {label}
    </span>
  );
}

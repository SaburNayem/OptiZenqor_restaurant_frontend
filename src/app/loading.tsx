export default function Loading() {
  return (
    <div className="space-y-6">
      <div className="h-52 animate-pulse rounded-[2rem] bg-white/70" />
      <div className="grid gap-6 md:grid-cols-3">
        <div className="h-64 animate-pulse rounded-[2rem] bg-white/70" />
        <div className="h-64 animate-pulse rounded-[2rem] bg-white/70" />
        <div className="h-64 animate-pulse rounded-[2rem] bg-white/70" />
      </div>
    </div>
  );
}

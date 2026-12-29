export function CardSkeleton() {
  return (
    <div className="rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-xs">
      <div className="flex items-center justify-between">
        <div className="h-10 w-10 rounded-xl skeleton-shimmer" />
        <div className="h-6 w-20 rounded-full skeleton-shimmer" />
      </div>
      <div className="mt-5 h-5 w-2/3 rounded-lg skeleton-shimmer" />
      <div className="mt-2 h-4 w-full rounded-lg skeleton-shimmer" />
      <div className="mt-1.5 h-4 w-4/5 rounded-lg skeleton-shimmer" />
      <div className="mt-6 flex gap-2">
        <div className="h-8 w-24 rounded-lg skeleton-shimmer" />
        <div className="h-8 w-24 rounded-lg skeleton-shimmer" />
      </div>
    </div>
  );
}

export function QuizSkeleton() {
  return (
    <div className="rounded-2xl border border-[#e5e7eb] bg-white p-6 sm:p-8 shadow-xs space-y-5">
      <div className="h-4 w-32 rounded-md skeleton-shimmer" />
      <div className="h-7 w-5/6 rounded-lg skeleton-shimmer" />
      <div className="space-y-3 pt-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-14 w-full rounded-xl skeleton-shimmer" />
        ))}
      </div>
    </div>
  );
}

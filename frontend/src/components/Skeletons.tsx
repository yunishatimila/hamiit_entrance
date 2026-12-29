export function CardSkeleton() {
  return (
    <div className="rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <div className="flex items-center justify-between gap-3">
        <div className="h-7 w-16 rounded-lg skeleton-shimmer" />
        <div className="h-6 w-20 rounded-full skeleton-shimmer" />
      </div>
      <div className="mt-4 h-5 w-3/4 rounded-md skeleton-shimmer" />
      <div className="mt-2 h-4 w-full rounded-md skeleton-shimmer" />
      <div className="mt-1.5 h-4 w-4/5 rounded-md skeleton-shimmer" />
      <div className="mt-6 pt-4 border-t border-[#f3f4f6] flex items-center justify-between">
        <div className="flex gap-3">
          <div className="h-4 w-16 rounded-md skeleton-shimmer" />
          <div className="h-4 w-12 rounded-md skeleton-shimmer" />
        </div>
        <div className="h-4 w-14 rounded-md skeleton-shimmer" />
      </div>
    </div>
  );
}

export function QuizSkeleton() {
  return (
    <div className="rounded-2xl border border-[#e5e7eb] bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(0,0,0,0.03)] space-y-5">
      <div className="flex items-center justify-between">
        <div className="h-5 w-28 rounded-full skeleton-shimmer" />
        <div className="h-4 w-20 rounded-md skeleton-shimmer" />
      </div>
      <div className="h-6 w-5/6 rounded-md skeleton-shimmer" />
      <div className="space-y-3 pt-2">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-12 w-full rounded-xl border border-[#f3f4f6] skeleton-shimmer"
          />
        ))}
      </div>
    </div>
  );
}

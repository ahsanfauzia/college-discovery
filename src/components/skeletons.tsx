export function CollegeCardSkeleton() {
  return (
    <div className="animate-pulse rounded-xl border border-ink-100 bg-white p-5">
      <div className="flex items-start gap-4">
        <div className="h-12 w-12 rounded-lg bg-ink-100" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-3/4 rounded bg-ink-100" />
          <div className="h-3 w-1/2 rounded bg-ink-100" />
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        <div className="h-5 w-16 rounded-full bg-ink-100" />
        <div className="h-5 w-20 rounded-full bg-ink-100" />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="h-8 rounded bg-ink-100" />
        <div className="h-8 rounded bg-ink-100" />
      </div>
    </div>
  );
}

export function CollegeGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <CollegeCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function DetailPageSkeleton() {
  return (
    <div className="mx-auto max-w-5xl animate-pulse px-4 py-8 sm:px-6 lg:px-8">
      <div className="h-8 w-2/3 rounded bg-ink-100" />
      <div className="mt-3 h-4 w-1/3 rounded bg-ink-100" />
      <div className="mt-8 h-40 rounded-xl bg-ink-100" />
      <div className="mt-6 h-60 rounded-xl bg-ink-100" />
    </div>
  );
}

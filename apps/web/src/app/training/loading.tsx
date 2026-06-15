export default function Loading() {
  return (
    <div>
      <div className="mb-6">
        <div className="h-7 w-28 animate-pulse rounded bg-surface" />
        <div className="mt-2 h-4 w-56 animate-pulse rounded bg-surface" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="rounded-lg border border-surface p-5">
            <div className="h-4 w-3/4 animate-pulse rounded bg-surface" />
            <div className="mt-3 h-3 w-full animate-pulse rounded bg-surface" />
            <div className="mt-1 h-3 w-2/3 animate-pulse rounded bg-surface" />
            <div className="mt-4 h-3 w-16 animate-pulse rounded bg-surface" />
          </div>
        ))}
      </div>
    </div>
  );
}

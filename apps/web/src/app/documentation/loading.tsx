export default function Loading() {
  return (
    <div>
      <div className="mb-6">
        <div className="h-7 w-40 animate-pulse rounded bg-surface" />
        <div className="mt-2 h-4 w-64 animate-pulse rounded bg-surface" />
      </div>
      <div className="space-y-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center justify-between rounded-lg border border-surface px-4 py-3">
            <div className="space-y-1.5">
              <div className="h-4 w-40 animate-pulse rounded bg-surface" />
              <div className="h-3 w-20 animate-pulse rounded bg-surface" />
            </div>
            <div className="h-4 w-20 animate-pulse rounded bg-surface" />
          </div>
        ))}
      </div>
    </div>
  );
}

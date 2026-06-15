export default function Loading() {
  return (
    <div>
      <div className="mb-1 h-3 w-48 animate-pulse rounded bg-surface" />
      <div className="mb-6 mt-2">
        <div className="h-7 w-64 animate-pulse rounded bg-surface" />
        <div className="mt-2 h-4 w-80 animate-pulse rounded bg-surface" />
      </div>
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="rounded-lg border border-surface p-5">
            <div className="flex items-center justify-between">
              <div className="h-5 w-48 animate-pulse rounded bg-surface" />
              <div className="h-4 w-16 animate-pulse rounded bg-surface" />
            </div>
            <div className="mt-3 h-3 w-full animate-pulse rounded bg-surface" />
            <div className="mt-2 h-1.5 w-full animate-pulse rounded-full bg-surface" />
          </div>
        ))}
      </div>
    </div>
  );
}

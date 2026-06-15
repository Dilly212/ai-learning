export default function Loading() {
  return (
    <div>
      <div className="mb-1 h-3 w-64 animate-pulse rounded bg-surface" />
      <div className="mb-6 mt-2 flex items-start justify-between gap-4">
        <div>
          <div className="h-7 w-56 animate-pulse rounded bg-surface" />
          <div className="mt-2 h-4 w-80 animate-pulse rounded bg-surface" />
        </div>
        <div className="h-9 w-24 shrink-0 animate-pulse rounded-md bg-surface" />
      </div>
      <div className="divide-y divide-surface rounded-lg border border-surface">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 px-5 py-4">
            <div className="h-6 w-6 shrink-0 animate-pulse rounded-full bg-surface" />
            <div className="h-4 flex-1 animate-pulse rounded bg-surface" />
            <div className="h-4 w-14 animate-pulse rounded bg-surface" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Loading() {
  return (
    <div>
      <div className="mb-8">
        <div className="h-7 w-48 animate-pulse rounded bg-surface" />
        <div className="mt-2 h-4 w-72 animate-pulse rounded bg-surface" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {[0, 1].map((i) => (
          <div key={i} className="flex gap-4 rounded-lg border border-surface p-5">
            <div className="h-6 w-6 shrink-0 animate-pulse rounded bg-surface" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-32 animate-pulse rounded bg-surface" />
              <div className="h-3 w-full animate-pulse rounded bg-surface" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

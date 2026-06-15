export default function Loading() {
  return (
    <div>
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <div className="mb-2 h-4 w-16 animate-pulse rounded bg-surface" />
          <div className="h-7 w-72 animate-pulse rounded bg-surface" />
        </div>
        <div className="h-6 w-24 shrink-0 animate-pulse rounded-full bg-surface" />
      </div>
      <div className="space-y-3 rounded-lg border border-surface p-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="h-3 animate-pulse rounded bg-surface"
            style={{ width: `${75 + (i % 3) * 10}%` }}
          />
        ))}
      </div>
      <div className="mt-6 h-9 w-36 animate-pulse rounded-md bg-surface" />
      <div className="mt-8 flex justify-between border-t border-surface pt-6">
        <div className="h-4 w-20 animate-pulse rounded bg-surface" />
        <div className="h-9 w-20 animate-pulse rounded-md bg-surface" />
      </div>
    </div>
  );
}

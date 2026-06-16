import LoadingSpinner from "@/components/LoadingSpinner";

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4">
      <LoadingSpinner size="lg" />
      <p className="text-sm text-foreground/40">Loading…</p>
    </div>
  );
}

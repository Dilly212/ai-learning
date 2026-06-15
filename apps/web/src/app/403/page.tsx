import Link from "next/link";

export const metadata = { title: "Access Denied | Learn" };

export default function ForbiddenPage() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <p className="text-6xl font-bold text-accent">403</p>
      <h1 className="mt-4 text-2xl font-semibold text-foreground">Access Denied</h1>
      <p className="mt-2 text-foreground/60">
        You don&apos;t have permission to view this page.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-md bg-accent px-5 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
      >
        Back to Home
      </Link>
    </div>
  );
}

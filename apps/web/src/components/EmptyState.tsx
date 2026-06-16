import Link from "next/link";
import { ReactNode } from "react";

interface EmptyStateProps {
  icon: ReactNode;
  heading: string;
  body: string;
  action?: { label: string; href: string };
}

export default function EmptyState({ icon, heading, body, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-surface bg-background px-8 py-16 text-center">
      <div className="mb-4 text-accent opacity-60" style={{ fontSize: "3rem" }}>
        {icon}
      </div>
      <h2 className="text-lg font-semibold text-foreground">{heading}</h2>
      <p className="mt-1 max-w-sm text-sm text-foreground/60">{body}</p>
      {action && (
        <Link
          href={action.href}
          className="mt-6 rounded-md bg-accent px-5 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          {action.label}
        </Link>
      )}
    </div>
  );
}

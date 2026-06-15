import { ReactNode } from "react";

type Variant = "default" | "accent" | "success" | "warning" | "muted";

interface BadgeProps {
  variant?: Variant;
  children: ReactNode;
  className?: string;
}

const variantClasses: Record<Variant, string> = {
  default: "bg-surface text-foreground",
  accent:  "bg-accent/15 text-accent",
  success: "bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400",
  warning: "bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400",
  muted:   "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400",
};

export default function Badge({ variant = "default", children, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-medium ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  hover?: boolean;
  className?: string;
}

export default function Card({ children, hover = false, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-lg border border-surface bg-background p-5 shadow-sm ${
        hover ? "transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

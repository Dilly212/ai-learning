"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/documentation", label: "Documentation" },
  { href: "/training", label: "Training" },
];

export default function NavLinks() {
  const pathname = usePathname();
  return (
    <nav className="hidden gap-1 md:flex">
      {links.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className={`rounded px-3 py-1.5 text-sm transition-colors ${
            pathname === href
              ? "bg-accent/15 font-medium text-accent"
              : "text-foreground/60 hover:bg-surface hover:text-foreground"
          }`}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}

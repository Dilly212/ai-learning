"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HiBars3, HiXMark } from "@/lib/icons";

const links = [
  { href: "/", label: "Home" },
  { href: "/documentation", label: "Documentation" },
  { href: "/training", label: "Training" },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        className="rounded p-1.5 text-foreground/70 transition-colors hover:bg-surface hover:text-foreground"
      >
        {open
          ? <HiXMark className="h-5 w-5" aria-hidden="true" />
          : <HiBars3 className="h-5 w-5" aria-hidden="true" />
        }
      </button>

      {open && (
        <div className="absolute inset-x-0 top-14 z-50 border-b border-surface bg-background px-4 py-3 shadow-md">
          <nav className="flex flex-col gap-1">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={`rounded px-3 py-2 text-sm transition-colors duration-150 ${
                  pathname === href
                    ? "bg-accent/15 font-medium text-accent"
                    : "text-foreground/70 hover:bg-surface hover:text-foreground"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}

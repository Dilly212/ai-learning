"use client";

import { useEffect, useState } from "react";
import { HiSun, HiMoon } from "@/lib/icons";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setIsDark(stored ? stored === "dark" : prefersDark);
  }, []);

  function toggle() {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  return (
    <button
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="rounded p-1.5 text-sm text-foreground transition-colors hover:bg-surface"
    >
      {isDark
        ? <HiSun className="h-4 w-4" aria-hidden="true" />
        : <HiMoon className="h-4 w-4" aria-hidden="true" />
      }
    </button>
  );
}

"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = !root.classList.contains("dark");
    // Toggle only the theme class: <html> also carries the font variables.
    root.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  };

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-faint transition-colors duration-150 ease-out hover:bg-raised hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:outline-none"
    >
      <Sun className="hidden h-4 w-4 dark:block" strokeWidth={1.5} />
      <Moon className="block h-4 w-4 dark:hidden" strokeWidth={1.5} />
    </button>
  );
}

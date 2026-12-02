"use client";

import { Moon, Sun } from "lucide-react";

import { THEME_COLORS } from "@/config/theme";

export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = !root.classList.contains("dark");

    const apply = () => {
      // Flip every colour in one frame. Without this, elements with colour transitions tween
      // from the old palette while the rest of the page has already switched.
      const freeze = document.createElement("style");
      freeze.textContent =
        "*,*::before,*::after{transition:none!important}" +
        // Keep the autofill background hold from globals.css running (keep both values in sync),
        // or it gets cancelled and the browser's autofill tint shows through.
        "input:-webkit-autofill{transition:background-color 5000s ease-in-out 0s!important}";
      document.head.appendChild(freeze);

      // Toggle only the theme class: <html> also carries the font variables.
      root.classList.toggle("dark", next);
      // The meta comes from the inline script in layout.tsx; keep the browser chrome in step.
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute("content", next ? THEME_COLORS.dark : THEME_COLORS.light);

      // Reading a computed value applies the new colours now, while transitions are off.
      window.getComputedStyle(document.body).getPropertyValue("opacity");
      requestAnimationFrame(() => freeze.remove());
    };

    // Crossfade the whole page between the two palettes (timing in globals.css). The frozen
    // flip above still happens underneath, so the new snapshot is already fully switched.
    // Browsers without View Transitions, and reduced motion, keep the instant flip.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (typeof document.startViewTransition === "function" && !reduce) {
      document.startViewTransition(apply);
    } else {
      apply();
    }

    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  };

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-faint transition-[color,background-color,scale] duration-150 ease-out hover:bg-raised hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:outline-none active:bg-raised active:text-foreground motion-safe:active:scale-[0.95]"
    >
      <Sun className="hidden h-4 w-4 dark:block" strokeWidth={1.5} />
      <Moon className="block h-4 w-4 dark:hidden" strokeWidth={1.5} />
    </button>
  );
}

import { HEADER_HEIGHT } from "@/config/sections";

/**
 * Smooth unless the visitor asked for reduced motion. An explicit "smooth" overrides the
 * scroll-behavior that globals.css switches off for them, so scripted scrolls must check too.
 */
export const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

export const scrollToTop = () => window.scrollTo({ top: 0, behavior: scrollBehavior() });

export const scrollToSection = (id: string) => {
  if (typeof window === "undefined") return;

  const section = document.getElementById(id);
  if (!section) return;

  const sectionTop = section.getBoundingClientRect().top + window.scrollY;

  window.scrollTo({
    top: sectionTop - HEADER_HEIGHT,
    behavior: scrollBehavior(),
  });
};

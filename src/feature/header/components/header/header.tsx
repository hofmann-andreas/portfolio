"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { ThemeToggle } from "@/components/theme-toggle/theme-toggle";
import { SECTION_IDS } from "@/config/sections";
import { scrollToTop } from "@/utils/scroll-to-section/scroll-to-section";

import { useActiveSection } from "../../hooks/use-active-section";
import { NavItem } from "../../types/header";
import { DesktopNav } from "../desktop-nav/desktop-nav";
import { MOBILE_NAV_ID, MobileNav } from "../mobile-nav/mobile-nav";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const activeSection = useActiveSection(SECTION_IDS);

  // Escape closes the menu and hands focus back to the button that opened it.
  useEffect(() => {
    if (!isMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsMenuOpen(false);
      toggleRef.current?.focus();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const handler = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  const navItems: Array<NavItem> = [
    { label: "About", id: "about" },
    { label: "Experience", id: "experience" },
    { label: "Stack", id: "stack" },
    { label: "Projects", id: "projects" },
    { label: "Contact", id: "contact" },
    {
      label: "Resume",
      id: "resume",
      options: {
        href: "/next-assets/pdf/resume-hofmann-andreas.pdf",
        isDownload: true,
        fileName: "resume-hofmann-andreas.pdf",
      },
    },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-app/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-8">
          <button
            onClick={scrollToTop}
            className="cursor-pointer rounded-md text-[15px] font-medium tracking-[-0.01em] text-foreground focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:outline-none"
          >
            Andreas Hofmann
          </button>

          <div className="flex items-center gap-2">
            <DesktopNav navItems={navItems} activeSection={activeSection} />
            <span className="hidden md:flex">
              <ThemeToggle />
            </span>
            <button
              ref={toggleRef}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-[color,background-color,scale] duration-150 ease-out hover:bg-raised hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:outline-none active:bg-raised active:text-foreground motion-safe:active:scale-[0.95] md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-expanded={isMenuOpen}
              aria-controls={MOBILE_NAV_ID}
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.5} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </header>

      {isMenuOpen && (
        <MobileNav
          navItems={navItems}
          activeSection={activeSection}
          onNavigate={() => setIsMenuOpen(false)}
          toggleRef={toggleRef}
        />
      )}
    </>
  );
}

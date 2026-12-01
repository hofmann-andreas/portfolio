"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { ThemeToggle } from "@/components/theme-toggle/theme-toggle";

import { useActiveSection } from "../../hooks/use-active-section";
import { NavItem } from "../../types/header";
import { DesktopNav } from "../desktop-nav/desktop-nav";
import { MobileNav } from "../mobile-nav/mobile-nav";

const SECTION_IDS = ["about", "experience", "stack", "projects", "contact"];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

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
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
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
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors duration-150 hover:bg-raised hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:outline-none md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-expanded={isMenuOpen}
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
        />
      )}
    </>
  );
}

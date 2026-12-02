"use client";

import { FocusEvent, RefObject, useEffect, useRef } from "react";

import { ThemeToggle } from "@/components/theme-toggle/theme-toggle";
import { scrollToSection } from "@/utils/scroll-to-section/scroll-to-section";

import { NavItem } from "../../types/header";
import { NavItemList } from "../nav-item-list/nav-item-list";

export const MOBILE_NAV_ID = "mobile-nav";

interface MobileNavProps {
  onNavigate: () => void;
  navItems: Array<NavItem>;
  activeSection: string;
  /** The menu button, which keeps the menu open when it takes focus. */
  toggleRef: RefObject<HTMLButtonElement | null>;
}

export const MobileNav = (props: MobileNavProps) => {
  const { navItems, onNavigate, activeSection, toggleRef } = props;
  const navRef = useRef<HTMLElement>(null);

  // Start keyboard users inside the menu that just covered the page.
  useEffect(() => {
    navRef.current?.querySelector<HTMLElement>("button, a")?.focus();
  }, []);

  const handleClick = (sectionId: string) => {
    onNavigate();

    requestAnimationFrame(() => {
      scrollToSection(sectionId);
    });
  };

  // The menu hides the page, so close it once focus moves on to the content behind it.
  const handleBlur = (event: FocusEvent<HTMLElement>) => {
    const next = event.relatedTarget;
    if (!next || event.currentTarget.contains(next) || next === toggleRef.current) return;
    onNavigate();
  };

  return (
    <nav
      ref={navRef}
      id={MOBILE_NAV_ID}
      aria-label="Main"
      onBlur={handleBlur}
      className="fixed inset-x-0 top-16 bottom-0 z-40 flex animate-menu-in flex-col items-stretch gap-1 bg-app px-6 pt-6 md:hidden"
    >
      <NavItemList
        navItems={navItems}
        isMobile
        activeSection={activeSection}
        onClick={handleClick}
      />
      <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-sm text-muted-foreground">
        Theme
        <ThemeToggle />
      </div>
    </nav>
  );
};

"use client";

import { ThemeToggle } from "@/components/theme-toggle/theme-toggle";
import { scrollToSection } from "@/utils/scroll-to-section/scroll-to-section";

import { NavItem } from "../../types/header";
import { NavItemList } from "../nav-item-list/nav-item-list";

interface MobileNavProps {
  onNavigate: () => void;
  navItems: Array<NavItem>;
  activeSection: string;
}

export const MobileNav = (props: MobileNavProps) => {
  const { navItems, onNavigate, activeSection } = props;

  const handleClick = (sectionId: string) => {
    onNavigate();

    requestAnimationFrame(() => {
      scrollToSection(sectionId);
    });
  };

  return (
    <nav className="fixed inset-x-0 top-16 bottom-0 z-40 flex animate-menu-in flex-col items-stretch gap-1 bg-app px-6 pt-6 md:hidden">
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

import clsx from "clsx";

import { getButtonBaseClassnames, getButtonVariantClasses } from "@/components/button/utils";
import { scrollToSection } from "@/utils/scroll-to-section/scroll-to-section";

import { NavItem } from "../../types/header";

interface NavItemListProps {
  navItems: Array<NavItem>;
  isMobile?: boolean;
  activeSection?: string;
  onClick?: (sectionId: string) => void;
}

export function NavItemList({
  navItems,
  isMobile = false,
  activeSection = "",
  onClick,
}: NavItemListProps) {
  const handleClick = (sectionId: string) => {
    if (onClick) {
      onClick(sectionId);
    } else {
      scrollToSection(sectionId);
    }
  };

  return (
    <>
      {navItems.map((navItem) => {
        if (navItem.href) {
          // Not ButtonLink: next/link is for routes and would try to prefetch the file.
          return (
            <a
              key={navItem.id}
              href={navItem.href}
              target="_blank"
              rel="noopener"
              className={clsx(
                getButtonBaseClassnames({ isFullWidth: isMobile }),
                getButtonVariantClasses({ variant: "secondary" }),
                isMobile ? "mt-4" : "ml-2 h-8! px-3! text-[13px]!"
              )}
            >
              {navItem.label}
            </a>
          );
        }

        const isActive = activeSection === navItem.id;

        return (
          <button
            key={navItem.id}
            onClick={() => handleClick(navItem.id)}
            aria-current={isActive ? "true" : undefined}
            className={clsx(
              "cursor-pointer rounded-lg transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:outline-none",
              isMobile
                ? "flex h-12 w-full items-center text-xl"
                : "flex h-8 items-center px-3 text-sm",
              isActive
                ? "text-foreground md:bg-raised"
                : "text-muted-foreground hover:text-foreground active:text-foreground"
            )}
          >
            {navItem.label}
          </button>
        );
      })}
    </>
  );
}

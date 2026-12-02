import clsx from "clsx";

import { Button } from "@/components/button/button/button";
import { scrollToSection } from "@/utils/scroll-to-section/scroll-to-section";

import { NavItem } from "../../types/header";
import { downloadFile } from "../../util/download-file/download-file";
import { isDownloadItem } from "../../util/is-download-item/is-download-item";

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
        if (isDownloadItem(navItem)) {
          const { href, fileName } = navItem.options!;

          return (
            <Button
              key={navItem.id}
              variant="secondary"
              className={clsx(isMobile ? "mt-4 w-full" : "ml-2 h-8! px-3! text-[13px]!")}
              onClick={() => downloadFile({ href, fileName })}
            >
              {navItem.label}
            </Button>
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

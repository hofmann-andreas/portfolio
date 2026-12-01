"use client";

import { NavItem } from "../../types/header";
import { NavItemList } from "../nav-item-list/nav-item-list";

interface DesktopNavProps {
  navItems: Array<NavItem>;
  activeSection: string;
}

export function DesktopNav({ navItems, activeSection }: DesktopNavProps) {
  return (
    <nav className="hidden items-center gap-1 md:flex">
      <NavItemList navItems={navItems} activeSection={activeSection} />
    </nav>
  );
}

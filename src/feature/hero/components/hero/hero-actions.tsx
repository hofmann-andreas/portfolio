"use client";

import { Button } from "@/components/button/button/button";
import { scrollToSection } from "@/utils/scroll-to-section/scroll-to-section";

export function HeroActions() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button onClick={() => scrollToSection("contact")}>Get in touch</Button>
      <Button variant="secondary" onClick={() => scrollToSection("experience")}>
        View work
      </Button>
    </div>
  );
}

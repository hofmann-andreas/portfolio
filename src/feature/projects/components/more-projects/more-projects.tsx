"use client";

import { ChevronDown } from "lucide-react";
import { ReactNode, useId, useState } from "react";

import { Button } from "@/components/button/button/button";

interface MoreProjectsProps {
  count: number;
  children: ReactNode;
}

/** Keeps the less central projects one click away instead of on the page by default. */
export function MoreProjects({ count, children }: MoreProjectsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const id = useId();

  return (
    <>
      <div id={id} hidden={!isOpen} className="animate-rise-in">
        {children}
      </div>
      <div>
        <Button
          variant="secondary"
          aria-expanded={isOpen}
          aria-controls={id}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? "Show fewer projects" : `Show ${count} more projects`}
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-150 ease-out ${isOpen ? "rotate-180" : ""}`}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </Button>
      </div>
    </>
  );
}

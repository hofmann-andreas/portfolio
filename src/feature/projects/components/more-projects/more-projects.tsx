"use client";

import clsx from "clsx";
import { ChevronDown } from "lucide-react";
import { ReactNode, useId, useState } from "react";

import { Button } from "@/components/button/button/button";
import { FadeIn } from "@/components/fade-in/fade-in";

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
      {/*
        Always laid out so the height can animate: a one-row grid that goes 0fr ↔ 1fr.
        -mt-8 cancels the parent's gap-8 while this is 0px tall; pt-8 inside restores it.
      */}
      <div
        id={id}
        inert={!isOpen}
        className={clsx(
          "-mt-8 grid transition-[grid-template-rows,opacity,visibility] duration-250 ease-out motion-reduce:transition-[opacity,visibility]",
          isOpen ? "grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
        )}
      >
        {/* clip, not hidden: hidden would make this the scroller the cards' 3D motion follows. */}
        <div className="min-h-0 overflow-clip">
          <div className="pt-8">{children}</div>
        </div>
      </div>
      {/* Fades in with the cards above it (the Projects section reveals per item). */}
      <FadeIn>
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
      </FadeIn>
    </>
  );
}

"use client";

import clsx from "clsx";
import { ChevronDown } from "lucide-react";
import { ReactNode, useId, useRef, useState } from "react";
import { flushSync } from "react-dom";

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
  const buttonRef = useRef<HTMLDivElement>(null);

  // Closing removes the cards above the button. Without scrolling along, the page would
  // move up underneath and leave the visitor in the next section.
  const toggle = () => {
    const before = buttonRef.current?.getBoundingClientRect().top ?? 0;
    flushSync(() => setIsOpen(!isOpen));
    if (!isOpen) return;
    const after = buttonRef.current?.getBoundingClientRect().top ?? 0;
    window.scrollBy({ top: after - before, behavior: "instant" });
  };

  return (
    <>
      {/*
        Always laid out so the height can animate: a one-row grid that goes from 0fr to 1fr.
        Only opening animates, closing has to be done at once for the scroll correction.
        -mt-8 cancels the parent's gap-8 while this is 0px tall; pt-8 inside restores it.
      */}
      <div
        id={id}
        inert={!isOpen}
        className={clsx(
          "-mt-8 grid",
          isOpen
            ? "grid-rows-[1fr] opacity-100 transition-[grid-template-rows,opacity,visibility] duration-250 ease-out motion-reduce:transition-[opacity,visibility]"
            : "invisible grid-rows-[0fr] opacity-0"
        )}
      >
        {/* clip, not hidden: hidden would make this the scroller the cards' 3D motion follows. */}
        <div className="min-h-0 overflow-clip">
          <div className="pt-8">{children}</div>
        </div>
      </div>
      {/* Fades in with the cards above it (the Projects section reveals per item). */}
      <FadeIn>
        <div ref={buttonRef} className="w-fit">
          <Button variant="secondary" aria-expanded={isOpen} aria-controls={id} onClick={toggle}>
            {isOpen ? "Show fewer projects" : `Show ${count} more projects`}
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-150 ease-out ${isOpen ? "rotate-180" : ""}`}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </Button>
        </div>
      </FadeIn>
    </>
  );
}

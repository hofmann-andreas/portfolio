"use client";

import clsx from "clsx";
import { LayoutList, Share2 } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";

import { Section } from "@/components/section/section";

import { techStack } from "../../data/tech-stack-data";
import { Constellation } from "../constellation/constellation";
import { SkillRail } from "../skill-rail/skill-rail";

type View = "rail" | "constellation";

const views = [
  { id: "rail", label: "List", icon: LayoutList },
  { id: "constellation", label: "Graph", icon: Share2 },
] as const;

function ViewToggle({ view, onChange }: { view: View; onChange: (v: View) => void }) {
  return (
    <div className="flex rounded-[10px] border border-border bg-card p-0.5">
      {views.map(({ id, label, icon: ViewIcon }) => (
        <button
          key={id}
          onClick={() => onChange(id)}
          aria-pressed={view === id}
          className={clsx(
            "flex h-8 cursor-pointer items-center gap-2 rounded-lg px-3 text-[13px] transition-[color,background-color,scale] duration-150 ease-out focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:outline-none motion-safe:active:scale-[0.97]",
            view === id
              ? "bg-raised text-foreground"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <ViewIcon className="h-4 w-4" strokeWidth={1.5} />
          {label}
        </button>
      ))}
    </div>
  );
}

const total = techStack.reduce((sum, { technologies }) => sum + technologies.length, 0);

/** The shown view sets the height; the other leaves the flow and fades out on top of it. */
function viewClasses(isActive: boolean) {
  return clsx(
    "transition-[opacity,visibility] ease-out",
    isActive
      ? "opacity-100 duration-200"
      : "pointer-events-none invisible absolute inset-x-0 top-0 opacity-0 duration-150"
  );
}

export function TechStackSection() {
  const [view, setView] = useState<View>("rail");
  const boxRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const graphRef = useRef<HTMLDivElement>(null);

  // The box is height: auto except during a swap. A swap pins the current height (mid-way
  // on a quick re-toggle, so it retargets) and animates to the shown view's height, then
  // hands back to auto, so window resizes never lag.
  const changeView = (next: View) => {
    const box = boxRef.current;
    if (next === view) return;
    if (box && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      box.style.height = `${box.offsetHeight}px`;
    }
    setView(next);
  };

  useLayoutEffect(() => {
    const box = boxRef.current;
    const shown = (view === "rail" ? railRef : graphRef).current;
    if (!box || !shown || !box.style.height) return;
    // Reading offsetHeight also commits the pinned height, so the change below transitions.
    const target = shown.offsetHeight;
    box.style.height = Math.abs(target - box.offsetHeight) < 1 ? "" : `${target}px`;
  }, [view]);

  return (
    <Section
      id="stack"
      title="Tech stack"
      meta={`${total} technologies`}
      adornment={
        <span className="hidden md:block">
          <ViewToggle view={view} onChange={changeView} />
        </span>
      }
    >
      {/* Mobile: always show list */}
      <div className="md:hidden">
        <SkillRail />
      </div>
      {/* Desktop: list and graph stay mounted and crossfade in place while the box resizes */}
      <div
        ref={boxRef}
        onTransitionEnd={(e) => {
          if (e.target === e.currentTarget && e.propertyName === "height") {
            e.currentTarget.style.height = "";
          }
        }}
        className="relative hidden overflow-clip transition-[height] duration-200 ease-out motion-reduce:transition-none md:block"
      >
        <div ref={railRef} inert={view !== "rail"} className={viewClasses(view === "rail")}>
          <SkillRail />
        </div>
        <div
          ref={graphRef}
          inert={view !== "constellation"}
          className={viewClasses(view === "constellation")}
        >
          <Constellation />
        </div>
      </div>
    </Section>
  );
}

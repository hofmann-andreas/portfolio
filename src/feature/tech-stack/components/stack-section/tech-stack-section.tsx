"use client";

import clsx from "clsx";
import { LayoutList, Share2 } from "lucide-react";
import { useState } from "react";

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
            "flex h-8 cursor-pointer items-center gap-2 rounded-lg px-3 text-[13px] transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:outline-none",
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

export function TechStackSection() {
  const [view, setView] = useState<View>("rail");

  return (
    <Section
      id="stack"
      title="Tech stack"
      meta={`${total} technologies`}
      adornment={
        <span className="hidden md:block">
          <ViewToggle view={view} onChange={setView} />
        </span>
      }
    >
      {/* Mobile: always show list */}
      <div className="md:hidden">
        <SkillRail />
      </div>
      {/* Desktop: toggle between list and graph */}
      <div key={view} className="hidden animate-rise-in md:block">
        {view === "rail" ? <SkillRail /> : <Constellation />}
      </div>
    </Section>
  );
}

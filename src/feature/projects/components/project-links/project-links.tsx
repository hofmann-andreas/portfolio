import { ArrowUpRight } from "lucide-react";

import { Icon } from "@/components/icon/icon";

import { Project } from "../../types/project";

export function ProjectLinks({ item }: { item: Project }) {
  if (!item.demo && !item.github) return null;

  const linkClass =
    "inline-flex h-8 items-center gap-2 rounded-md text-sm text-muted-foreground underline decoration-border-strong underline-offset-4 transition-colors duration-150 hover:text-foreground hover:decoration-foreground focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:outline-none";

  return (
    <div className="mt-6 flex flex-wrap gap-x-6">
      {item.demo && (
        <a href={item.demo} target="_blank" rel="noopener noreferrer" className={linkClass}>
          Open the live app
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </a>
      )}
      {item.github && (
        <a href={item.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <Icon icon="github" size={16} aria-hidden="true" />
          View on GitHub
        </a>
      )}
    </div>
  );
}

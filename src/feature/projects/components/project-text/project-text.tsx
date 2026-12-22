import clsx from "clsx";

import { Project } from "../../types/project";
import { ProjectLinks } from "../project-links/project-links";
import { ProjectStatus } from "../project-status/project-status";

interface ProjectTextProps {
  item: Project;
  isLarge?: boolean;
  className?: string;
}

export function ProjectText({ item, isLarge, className }: ProjectTextProps) {
  return (
    <div className={clsx("flex flex-col", className)}>
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-faint">{item.label}</p>
        <ProjectStatus status={item.status} />
      </div>
      <h3
        className={clsx(
          "mt-2 leading-tight font-medium tracking-[-0.01em]",
          isLarge ? "text-2xl md:text-[28px]" : "text-xl"
        )}
      >
        {item.title}
      </h3>
      <p
        className={clsx(
          "text-sm leading-relaxed text-muted-foreground",
          isLarge ? "mt-3 md:text-base md:leading-relaxed" : "mt-2"
        )}
      >
        {item.description}
      </p>
      <p className="mt-4 font-mono text-xs leading-6 text-faint">{item.stack.join(" · ")}</p>
      <ProjectLinks item={item} />
    </div>
  );
}

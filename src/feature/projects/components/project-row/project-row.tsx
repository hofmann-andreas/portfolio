import { Project } from "../../types/project";
import { ProjectLinks } from "../project-links/project-links";
import { ProjectMedia } from "../project-media/project-media";
import { ProjectStatus } from "../project-status/project-status";

export function ProjectRow({ item }: { item: Project }) {
  return (
    <article className="grid overflow-hidden rounded-2xl border border-border bg-card md:grid-cols-12">
      <div className="flex flex-col p-6 md:col-span-5 md:p-8">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-faint">{item.label}</p>
          <ProjectStatus status={item.status} />
        </div>
        <h3 className="mt-3 text-2xl leading-tight font-medium tracking-[-0.01em]">{item.title}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{item.description}</p>
        <p className="mt-6 font-mono text-xs leading-6 text-faint">{item.stack.join(" · ")}</p>
        <ProjectLinks item={item} />
      </div>
      <ProjectMedia
        item={item}
        sizes="(min-width: 1152px) 640px, (min-width: 768px) 58vw, 100vw"
        className="aspect-16/10 border-t border-border md:col-span-7 md:aspect-auto md:min-h-90 md:border-t-0 md:border-l"
      />
    </article>
  );
}

import { Project } from "../../types/project";
import { ProjectScreen } from "../project-screen/project-screen";
import { ProjectText } from "../project-text/project-text";

export function ProjectCard({ item }: { item: Project }) {
  return (
    <article className="flex h-full flex-col overflow-clip rounded-2xl border border-border bg-card">
      {item.screen && <ProjectScreen screen={item.screen} note={item.mediaNote} />}
      <ProjectText item={item} className="p-5 md:p-6" />
    </article>
  );
}

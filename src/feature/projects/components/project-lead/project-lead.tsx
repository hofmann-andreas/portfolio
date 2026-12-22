import { Project } from "../../types/project";
import { GrowthDemo } from "../growth-demo/growth-demo";
import { ProjectText } from "../project-text/project-text";

/** The project that opens the section: full width, and usable right on the page. */
export function ProjectLead({ item }: { item: Project }) {
  return (
    <article className="growth-ink panel-ink-light grid overflow-clip rounded-2xl text-foreground lg:grid-cols-12">
      <ProjectText item={item} isLarge className="p-5 md:p-8 lg:col-span-4 lg:pr-0" />
      <div className="p-5 pt-0 md:p-8 md:pt-0 lg:col-span-8 lg:pt-8 lg:pl-12">
        <GrowthDemo />
      </div>
    </article>
  );
}

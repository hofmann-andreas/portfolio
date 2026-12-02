import { Section } from "@/components/section/section";

import { projects } from "../../data/projects";
import { MoreProjects } from "../more-projects/more-projects";
import { ProjectRow } from "../project-row/project-row";

function ProjectGrid() {
  const highlighted = projects.filter((item) => item.isHighlighted);
  const more = projects.filter((item) => !item.isHighlighted);

  return (
    <div className="flex flex-col gap-8">
      {highlighted.map((item) => (
        <ProjectRow key={item.title} item={item} />
      ))}
      {more.length > 0 && (
        <MoreProjects count={more.length}>
          <div className="flex flex-col gap-8">
            {more.map((item) => (
              <ProjectRow key={item.title} item={item} />
            ))}
          </div>
        </MoreProjects>
      )}
    </div>
  );
}

export function ProjectsSection() {
  return (
    <Section id="projects" title="Projects" meta={`${projects.length} projects`}>
      <ProjectGrid />
    </Section>
  );
}

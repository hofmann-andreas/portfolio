import { FadeIn } from "@/components/fade-in/fade-in";
import { Section } from "@/components/section/section";

import { projects } from "../../data/projects";
import { MoreProjects } from "../more-projects/more-projects";
import { ProjectRow } from "../project-row/project-row";

function ProjectGrid() {
  const highlighted = projects.filter((item) => item.isHighlighted);
  const more = projects.filter((item) => !item.isHighlighted);

  return (
    <div className="flex flex-col gap-8">
      {/* Each card fades in as it scrolls into view. The cards inside MoreProjects don't:
          opening the disclosure is their entrance. */}
      {highlighted.map((item) => (
        <FadeIn key={item.title}>
          <ProjectRow item={item} />
        </FadeIn>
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
    <Section id="projects" title="Projects" meta={`${projects.length} projects`} revealItems>
      <ProjectGrid />
    </Section>
  );
}

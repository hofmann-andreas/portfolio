import { FadeIn } from "@/components/fade-in/fade-in";
import { Section } from "@/components/section/section";

import { projects } from "../../data/projects";
import { MoreProjects } from "../more-projects/more-projects";
import { ProjectCard } from "../project-card/project-card";
import { ProjectFeature } from "../project-feature/project-feature";
import { ProjectLead } from "../project-lead/project-lead";

function ProjectGrid() {
  const lead = projects.find((item) => item.isLead);
  const highlighted = projects.filter((item) => item.isHighlighted);
  const more = projects.filter((item) => !item.isLead && !item.isHighlighted);

  return (
    <div className="flex flex-col gap-8">
      {/* Each card fades in as it scrolls into view. The cards inside MoreProjects don't:
          opening the disclosure is their entrance. */}
      {lead && (
        <FadeIn>
          <ProjectLead item={lead} />
        </FadeIn>
      )}
      {highlighted.map((item, index) => (
        <FadeIn key={item.title}>
          <ProjectFeature item={item} isFlipped={index % 2 === 0} />
        </FadeIn>
      ))}
      {more.length > 0 && (
        <MoreProjects count={more.length}>
          <div className="grid gap-8 md:grid-cols-2">
            {more.map((item) => (
              <ProjectCard key={item.title} item={item} />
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

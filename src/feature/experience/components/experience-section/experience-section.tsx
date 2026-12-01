import { Section } from "@/components/section/section";

import { experiences } from "../../data/experiences";
import { formatYearMonth } from "../../util/period";
import { Experience } from "../experience/experience";

const earliest = experiences.reduce(
  (min, e) => (e.start < min ? e.start : min),
  experiences[0].start
);

export function ExperienceSection() {
  return (
    <Section id="experience" title="Experience" meta={`${formatYearMonth(earliest)} – present`}>
      <div className="border-b border-border">
        {experiences.map((experience) => (
          <Experience key={experience.id} experience={experience} />
        ))}
      </div>
    </Section>
  );
}

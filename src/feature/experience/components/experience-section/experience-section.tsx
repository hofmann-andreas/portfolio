import { FadeIn } from "@/components/fade-in/fade-in";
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
    <Section
      id="experience"
      title="Experience"
      meta={`${formatYearMonth(earliest)} – present`}
      revealItems
    >
      {/* Each entry fades in as it scrolls into view; the closing rule fades with the last one. */}
      {experiences.map((experience, index) => (
        <FadeIn
          key={experience.id}
          className={index === experiences.length - 1 ? "border-b border-border" : undefined}
        >
          <Experience experience={experience} />
        </FadeIn>
      ))}
    </Section>
  );
}

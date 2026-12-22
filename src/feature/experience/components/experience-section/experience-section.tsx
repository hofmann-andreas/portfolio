import { type CSSProperties, Fragment } from "react";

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
      <div className="role-stack">
        {experiences.map((experience, index) => (
          <Fragment key={experience.id}>
            {/* A stuck card can't tell how far the next one has come, so this marks its place. */}
            {index > 0 && (
              <div
                aria-hidden="true"
                className="h-6"
                style={{ viewTimeline: `--role-${index} block` } as CSSProperties}
              />
            )}
            <div
              className="role"
              style={{ "--index": index, "--covered-by": `--role-${index + 1}` } as CSSProperties}
            >
              <Experience experience={experience} isCovered={index < experiences.length - 1} />
            </div>
          </Fragment>
        ))}
      </div>
    </Section>
  );
}

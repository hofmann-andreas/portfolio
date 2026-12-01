import clsx from "clsx";

import { ExperienceData } from "../../types/experience";
import { formatPeriod } from "../../util/period";

interface ExperienceProps {
  experience: ExperienceData;
}

export function Experience({ experience }: ExperienceProps) {
  const company = experience.companyUrl ? (
    <a
      href={experience.companyUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-border-strong underline-offset-4 transition-colors duration-150 hover:text-foreground hover:decoration-foreground"
    >
      {experience.company}
    </a>
  ) : (
    experience.company
  );

  return (
    <article className="relative grid gap-2 border-t border-border py-8 md:grid-cols-[176px_1fr] md:gap-8">
      {/* Short mark on the row's top rule; the current role carries the accent */}
      <span
        className={clsx(
          "absolute -top-px left-0 h-0.5 w-6",
          experience.isCurrent ? "bg-primary-ink" : "bg-faint"
        )}
        aria-hidden="true"
      />

      <p className="font-mono text-xs leading-6 whitespace-nowrap text-faint tabular-nums">
        {formatPeriod(experience)}
      </p>

      <div className="max-w-[68ch]">
        <h3 className="leading-6 font-medium text-foreground">
          {experience.role} <span className="font-normal text-muted-foreground">· {company}</span>
        </h3>

        <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
          {experience.description}
        </p>

        <p className="mt-4 font-mono text-xs leading-5 text-faint">
          <span className="sr-only">Stack: </span>
          {experience.stack.join(" · ")}
        </p>
      </div>
    </article>
  );
}

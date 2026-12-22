import clsx from "clsx";

import { SecurityPrint } from "@/components/pass/security-print";
import { technologies } from "@/feature/tech-stack/data/tech-stack-data";

import { ExperienceData } from "../../types/experience";
import { formatPeriod } from "../../util/period";
import { RoleScene } from "../role-scene/role-scene";

const shownInTechStack = new Set(technologies.map(({ label }) => label));

interface ExperienceProps {
  experience: ExperienceData;
  /** Whether another card slides over this one. */
  isCovered: boolean;
}

/** A role on a card. The current one is made like the hero's pass. */
export function Experience({ experience, isCovered }: ExperienceProps) {
  const { role, company, companyUrl, description, highlights, stack, isCurrent } = experience;
  // The Tech stack section covers the rest, so only what neither it nor the text mentions.
  const text = [description, ...(highlights ?? [])].join(" ");
  const others = stack.filter((tech) => !shownInTechStack.has(tech) && !text.includes(tech));

  return (
    <article
      className={clsx(
        "role-card role-face relative rounded-2xl p-6 text-foreground md:p-10",
        isCurrent && "role-face-current pass-ink",
        isCovered && "role-card-covered"
      )}
    >
      <SecurityPrint
        className={clsx("h-3/4", isCurrent ? "text-white/7" : "text-border-strong opacity-35")}
      />

      <div className="relative grid gap-6 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col lg:col-span-5">
          <p className="font-mono text-xs leading-6 text-faint tabular-nums">
            {formatPeriod(experience)}
          </p>
          <h3 className="mt-2 text-2xl leading-[1.15] font-medium tracking-[-0.02em] text-balance md:text-[32px] md:max-lg:pr-56">
            {role}
          </h3>
          <p className="mt-3 text-muted-foreground">
            {companyUrl ? (
              <a
                href={companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-border-strong underline-offset-4 transition-colors duration-150 hover:text-foreground hover:decoration-foreground"
              >
                {company}
              </a>
            ) : (
              company
            )}
          </p>
          <RoleScene
            id={experience.id}
            className="mt-6 h-32 w-full md:max-lg:absolute md:max-lg:top-0 md:max-lg:right-0 md:max-lg:mt-0 md:max-lg:w-auto lg:mt-auto lg:h-48"
          />
        </div>

        <div className="lg:col-span-7 lg:pt-8">
          <p className="max-w-[60ch] leading-relaxed text-muted-foreground">{description}</p>

          {highlights && (
            <ul className="mt-5 max-w-[60ch] border-b border-border-strong">
              {highlights.map((highlight) => (
                <li key={highlight} className="border-t border-border-strong py-3 leading-normal">
                  {highlight}
                </li>
              ))}
            </ul>
          )}

          {others.length > 0 && (
            <p className="mt-4 text-sm text-faint">Also worked with {others.join(", ")}</p>
          )}
        </div>
      </div>
    </article>
  );
}

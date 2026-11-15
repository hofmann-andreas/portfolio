import clsx from "clsx";

import { seriesClasses, techStack } from "../../data/tech-stack-data";

export function SkillRail() {
  return (
    <div className="border-b border-border">
      {techStack.map(({ category, series, technologies }) => {
        const tone = seriesClasses[series];
        return (
          <div
            key={category}
            className="grid gap-4 border-t border-border py-8 md:grid-cols-12 md:gap-8"
          >
            <div className="flex items-baseline justify-between gap-4 md:col-span-3 md:flex-col md:justify-start md:gap-1">
              <h3 className="flex items-center gap-2 text-lg leading-7 font-medium text-foreground">
                <span className={clsx("h-2 w-2 rounded-full", tone.dot)} aria-hidden="true" />
                {category}
              </h3>
              <p className="font-mono text-xs text-faint tabular-nums md:pl-4">
                {technologies.length} technologies
              </p>
            </div>

            <ul className="flex flex-wrap gap-2 md:col-span-9">
              {technologies.map((tech) => (
                <li
                  key={tech}
                  className="inline-flex h-8 items-center rounded-md border border-border bg-card px-3 text-sm text-muted-foreground"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

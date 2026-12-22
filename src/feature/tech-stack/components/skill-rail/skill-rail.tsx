import { type CSSProperties, useRef } from "react";

import { SecurityPrint } from "@/components/pass/security-print";
import { usePassTilt } from "@/components/pass/use-pass-tilt";
import { PlayOnView } from "@/components/play-on-view/play-on-view";

import { techStack } from "../../data/tech-stack-data";

const ICONS_URL = "/next-assets/icons/tech.svg";

/** "Next.js" is the symbol "nextjs" in the icon file, "Tailwind CSS" is "tailwind-css". */
const iconId = (label: string) => label.toLowerCase().replaceAll(".", "").replaceAll(" ", "-");

/**
 * The list as three panels made like the pass: fine print, a light that follows the cursor,
 * and the same lean toward it. Each one is tinted in its category's colour.
 */
export function SkillRail({ isShown }: { isShown: boolean }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<HTMLDivElement>(null);
  usePassTilt(stageRef, panelsRef, isShown);

  return (
    <div ref={stageRef} className="skill-stage pt-6 pb-14">
      <div ref={panelsRef} className="skill-panels grid gap-6 md:grid-cols-3 md:gap-5">
        {techStack.map(({ category, series, technologies }) => (
          <PlayOnView
            key={category}
            style={{ "--panel-color": `var(--color-series-${series})` } as CSSProperties}
            className="skill-panel relative"
          >
            <div aria-hidden="true" className="skill-panel-back absolute inset-0 rounded-2xl" />
            <div aria-hidden="true" className="skill-panel-face absolute inset-0 rounded-2xl">
              <SecurityPrint className="skill-panel-print h-3/5" />
              <div className="skill-panel-light absolute -inset-1/4" />
            </div>
            <div className="relative p-6 lg:p-8">
              <h3 className="text-sm text-(--panel-color)">{category}</h3>
              <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-2.5 md:grid-cols-1">
                {technologies.map((tech) => (
                  <li
                    key={tech}
                    className="flex items-center gap-2.5 text-base leading-8 font-medium tracking-[-0.01em] whitespace-nowrap md:gap-3 lg:text-lg"
                  >
                    <svg aria-hidden="true" className="h-5 w-5 shrink-0 fill-(--panel-color)">
                      <use href={`${ICONS_URL}#${iconId(tech)}`} />
                    </svg>
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </PlayOnView>
        ))}
      </div>
    </div>
  );
}

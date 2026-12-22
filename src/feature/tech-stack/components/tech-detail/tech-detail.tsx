import clsx from "clsx";

import { seriesClasses, technologies, techStack } from "../../data/tech-stack-data";
import { carriedBy, foundationsOf } from "../../util/tree-layout";
import { usageOf } from "../../util/usage";

/** The facts about the technology picked in the tree. Rows without an answer are left out. */
export function TechDetail({ label }: { label: string }) {
  const technology = technologies.find((item) => item.label === label);
  if (!technology) return null;

  const { series } = technology;
  const { companies, isCurrent, projects } = usageOf(label);

  const rows = [
    { term: "Builds on", value: foundationsOf(label).join(", ") },
    { term: "Carries", value: carriedBy(label).join(", ") },
    {
      term: "At work",
      value: companies.join(", "),
      detail: isCurrent ? "In use today" : "During my apprenticeship",
    },
    { term: "Projects", value: projects.join(", ") },
  ].filter(({ value }) => value);

  return (
    <div aria-live="polite">
      <p className="flex items-center gap-2 text-sm text-faint">
        <span className={clsx("h-2 w-2 rounded-full", seriesClasses[series].dot)} />
        {techStack.find((group) => group.series === series)?.category}
      </p>
      <h3 className="mt-2 text-2xl leading-tight font-medium tracking-[-0.01em]">{label}</h3>
      <dl className="mt-5 space-y-3">
        {rows.map(({ term, value, detail }) => (
          <div key={term} className="grid grid-cols-[72px_1fr] gap-4">
            <dt className="text-sm leading-6 text-faint">{term}</dt>
            <dd className="text-[15px] leading-6">
              {value}
              {detail && <span className="block text-sm text-faint">{detail}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

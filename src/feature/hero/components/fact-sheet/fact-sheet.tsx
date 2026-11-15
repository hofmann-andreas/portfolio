import { ReactNode } from "react";

import { experiences } from "@/feature/experience/data/experiences";
import { formatYearMonth } from "@/feature/experience/util/period";

const current = experiences.find((experience) => experience.isCurrent) ?? experiences[0];

const facts: Array<{ label: string; value: ReactNode; detail?: ReactNode }> = [
  {
    label: "Now",
    value: `${current.role}, ${current.company}`,
    detail: <span className="tabular-nums">Since {formatYearMonth(current.start)}</span>,
  },
  { label: "Focus", value: "Authentication and security" },
  { label: "Stack", value: "Next.js, React, TypeScript" },
  {
    label: "Status",
    value: (
      <span className="flex items-start gap-2">
        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-positive" aria-hidden="true" />
        Open to new opportunities
      </span>
    ),
    detail: "Remote, hybrid or on-site",
  },
];

/** The facts printed on the access pass, label left, value right. */
export function FactSheet() {
  return (
    <dl className="space-y-4">
      {facts.map(({ label, value, detail }) => (
        <div key={label} className="grid grid-cols-[72px_1fr] gap-4 sm:grid-cols-[88px_1fr]">
          <dt className="text-sm leading-6 text-faint">{label}</dt>
          <dd className="leading-6 text-foreground">
            {value}
            {detail && <span className="mt-1 block text-sm text-faint">{detail}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

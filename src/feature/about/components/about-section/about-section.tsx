import { Section } from "@/components/section/section";
import { techStack } from "@/feature/tech-stack/data/tech-stack-data";

/** Counted from the list the Stack section renders, so the two always agree. */
const technologyCount = techStack.reduce((sum, group) => sum + group.technologies.length, 0);

/** Figures only this CV has, each with a caption that says what it counts. */
const facts: Array<{ value: string; caption: string }> = [
  { value: "6 years", caption: "At Interdiscount, from apprentice to developer" },
  { value: "3 frontends", caption: "interdiscount.ch, Supercard and Telesales" },
  {
    value: `${technologyCount} technologies`,
    caption: "Across frontend, backend and tooling",
  },
];

export function AboutSection() {
  return (
    <Section id="about">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <p className="text-sm text-muted-foreground lg:col-span-3 lg:pt-2">About</p>

        <div className="lg:col-span-9">
          <h2 className="max-w-[24ch] text-[28px] leading-[1.15] font-medium tracking-[-0.02em] md:text-[40px]">
            I build web apps that tens of thousands of people use every day
          </h2>

          {/* The path behind the hero: what the hero and card do not already say. */}
          <div className="mt-10 grid max-w-3xl gap-6 leading-relaxed text-muted-foreground sm:grid-cols-2">
            <p>
              I started at Interdiscount as an apprentice in 2020 and rotated through frontend,
              backend, SAP and integration, including the move of interdiscount.ch from React to
              Next.js. Since 2024 I have been a developer on the team.
            </p>
            <p>
              Frontend is where I am strongest. I also work with Node.js, Express, REST APIs and
              MySQL, so I can meet backend teams halfway, and I led the frontend side of the SAP
              Commerce JDK 21 upgrade.
            </p>
          </div>

          <dl className="mt-16 grid gap-6 border-t border-border pt-8 xl:grid-cols-3 xl:gap-8">
            {facts.map((fact) => (
              // The caption is the term and the figure its value; the figure is shown first.
              <div key={fact.value} className="flex flex-col-reverse justify-end gap-2">
                <dt className="text-sm leading-relaxed text-muted-foreground">{fact.caption}</dt>
                <dd className="text-[32px] leading-none font-medium tracking-[-0.02em] whitespace-nowrap text-foreground tabular-nums">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}

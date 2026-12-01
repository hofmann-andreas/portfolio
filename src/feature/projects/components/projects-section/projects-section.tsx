import clsx from "clsx";
import { ArrowUpRight, Check, Lock } from "lucide-react";
import Image from "next/image";

import { Icon } from "@/components/icon/icon";
import { Section } from "@/components/section/section";

import { projects } from "../../data/projects";
import { MoreProjects } from "../more-projects/more-projects";
import { ProjectListV1 } from "../project-list-v1/project-list-v1";

interface ProjectImage {
  src: string;
  alt: string;
  /** "cover" fills the frame (screenshots); "contain" keeps the whole picture (photos, drawings). */
  fit: "cover" | "contain";
}

interface RealProject {
  /** Shown by default. The rest sit behind "Show more". */
  isHighlighted?: boolean;
  /** Screenshots or photos, shown next to the text. Two images sit side by side. */
  media?: Array<ProjectImage>;
  /** Small note on the image, like "Demo data". */
  mediaNote?: string;
  label: string;
  title: string;
  description: string;
  stack: string[];
  status: "Live" | "Finished" | "In progress" | "NDA";
  github: string | null;
  demo: string | null;
}

const realProjects: Array<RealProject> = [
  {
    media: [
      {
        src: "/next-assets/images/projects/investment-calculator.png",
        alt: "Investment Calculator showing CHF 10'000 plus CHF 500 a month at 7% over 30 years, with the balance chart split into contributions and interest",
        fit: "cover",
      },
    ],
    label: "Personal project",
    title: "Investment Calculator",
    isHighlighted: true,
    description:
      "Projects what regular contributions compound into, then looks backwards to value a lump sum you never bought. Pure simulation engine, cross-checked against closed-form maths and running entirely in the browser.",
    stack: ["React", "TypeScript", "Vite", "Vitest"],
    status: "Live",
    github: null,
    demo: "https://invest.hofmannandreas.com",
  },
  {
    media: [
      {
        src: "/next-assets/images/projects/grade-tracker.png",
        alt: "Grade Tracker module overview: each module's average on a 1 to 6 scale against the 4.0 pass line, with two modules flagged at risk",
        fit: "cover",
      },
    ],
    mediaNote: "Demo data",
    label: "Personal project",
    title: "Grade Tracker",
    isHighlighted: true,
    description:
      "Tracks a Swiss HF student's modules and weighted assessments, computing pass/at-risk status against the real promotion rules through a custom measuring-instrument UI.",
    stack: ["Next.js", "TypeScript", "Drizzle ORM", "PostgreSQL", "Tailwind CSS"],
    status: "Finished",
    github: null,
    demo: null,
  },
  {
    media: [
      {
        src: "/next-assets/images/projects/air-quality-sensor.png",
        alt: "The air quality sensor: an Oxocard Connect in a black enclosure with a small display and a USB cable",
        fit: "contain",
      },
      {
        src: "/next-assets/images/projects/air-quality-sensor-drawing.png",
        alt: "Technical drawing of the sensor enclosure with an exploded view and a parts list",
        fit: "contain",
      },
    ],
    label: "School project",
    title: "Air Quality Sensor",
    description:
      "Measures air quality on an Oxocard Connect and pushes real-time alerts when thresholds are exceeded.",
    stack: ["NanoPy", "Oxocard Connect", "Push Notifications"],
    status: "Finished",
    github: null,
    demo: null,
  },
  {
    media: [
      {
        src: "/next-assets/images/projects/portfolio.png",
        alt: "This portfolio's hero: the name, a short tagline and a fact sheet with role, focus, stack and status",
        fit: "cover",
      },
    ],
    label: "This site",
    title: "Portfolio",
    description:
      "You're looking at it. Built with a focus on clean architecture, accessibility and deliberate design.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    status: "Live",
    github: "https://github.com/hofmann-andreas",
    demo: null,
  },
  {
    media: [
      {
        src: "/next-assets/images/projects/interdiscount.png",
        alt: "The interdiscount.ch homepage with search, the category row and current promotions",
        fit: "cover",
      },
    ],
    label: "Professional work",
    title: "Interdiscount Platform",
    isHighlighted: true,
    description:
      "Frontend work on a high-traffic e-commerce platform: features, migrations and production stability. Under NDA.",
    stack: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
    status: "NDA",
    github: null,
    demo: null,
  },
];

function Status({ status }: { status: RealProject["status"] }) {
  return (
    <span className="flex items-center gap-2 font-mono text-xs text-faint">
      {status === "Live" && (
        <span className="h-1.5 w-1.5 rounded-full bg-positive" aria-hidden="true" />
      )}
      {status === "NDA" && <Lock className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />}
      {status === "Finished" && (
        <Check className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
      )}
      {status}
    </span>
  );
}

function ProjectLinks({ item }: { item: RealProject }) {
  if (!item.demo && !item.github) return null;

  const linkClass =
    "inline-flex h-8 items-center gap-2 rounded-md text-sm text-muted-foreground underline decoration-border-strong underline-offset-4 transition-colors duration-150 hover:text-foreground hover:decoration-foreground focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:outline-none";

  return (
    <div className="mt-6 flex flex-wrap gap-x-6">
      {item.demo && (
        <a href={item.demo} target="_blank" rel="noopener noreferrer" className={linkClass}>
          Open the live app
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </a>
      )}
      {item.github && (
        <a href={item.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <Icon icon="github" size={16} aria-hidden="true" />
          View on GitHub
        </a>
      )}
    </div>
  );
}

function ProjectMedia({
  item,
  sizes,
  className,
}: {
  item: RealProject;
  sizes: string;
  className?: string;
}) {
  if (!item.media?.length) return null;

  return (
    <div
      className={clsx(
        "relative grid overflow-hidden bg-[#f4f3f0]",
        item.media.length > 1 && "grid-cols-[2fr_3fr] gap-px",
        className
      )}
    >
      {item.media.map((image) => (
        <div key={image.src} className="relative h-full min-h-0">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={sizes}
            quality={90}
            className={
              image.fit === "cover" ? "object-cover object-top-left" : "object-contain p-3"
            }
          />
        </div>
      ))}
      {item.mediaNote && (
        <span className="absolute top-3 right-3 rounded-md border border-black/10 bg-white/90 px-2 py-1 font-mono text-xs text-neutral-600">
          {item.mediaNote}
        </span>
      )}
    </div>
  );
}

function ProjectBody({ item, titleSize }: { item: RealProject; titleSize: "lg" | "xl" }) {
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-faint">{item.label}</p>
        <Status status={item.status} />
      </div>
      <h3
        className={
          titleSize === "xl"
            ? "mt-3 text-2xl leading-tight font-medium tracking-[-0.01em]"
            : "mt-3 text-lg leading-7 font-medium"
        }
      >
        {item.title}
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{item.description}</p>
      <p className="mt-6 font-mono text-xs leading-6 text-faint">{item.stack.join(" · ")}</p>
      <ProjectLinks item={item} />
    </>
  );
}

function ProjectRow({ item }: { item: RealProject }) {
  return (
    <article className="grid overflow-hidden rounded-2xl border border-border bg-card md:grid-cols-12">
      <div className="flex flex-col p-6 md:col-span-5 md:p-8">
        <ProjectBody item={item} titleSize="xl" />
      </div>
      <ProjectMedia
        item={item}
        sizes="(min-width: 1152px) 640px, (min-width: 768px) 58vw, 100vw"
        className="aspect-16/10 border-t border-border md:col-span-7 md:aspect-auto md:min-h-90 md:border-t-0 md:border-l"
      />
    </article>
  );
}

function ProjectGrid() {
  const highlighted = realProjects.filter((item) => item.isHighlighted);
  const more = realProjects.filter((item) => !item.isHighlighted);

  return (
    <div className="flex flex-col gap-8">
      {highlighted.map((item) => (
        <ProjectRow key={item.title} item={item} />
      ))}
      {more.length > 0 && (
        <MoreProjects count={more.length}>
          <div className="flex flex-col gap-8">
            {more.map((item) => (
              <ProjectRow key={item.title} item={item} />
            ))}
          </div>
        </MoreProjects>
      )}
    </div>
  );
}

export function ProjectsSection() {
  const hasProjects = projects.length > 0;

  return (
    <Section id="projects" title="Projects" meta={`${realProjects.length} projects`}>
      {hasProjects ? <ProjectListV1 /> : <ProjectGrid />}
    </Section>
  );
}

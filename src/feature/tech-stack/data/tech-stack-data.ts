export type Series = "frontend" | "backend" | "tooling";

export interface Technology {
  label: string;
  series: Series;
  /** What it builds on. The first one carries it in the tree, others get an extra branch. */
  buildsOn: string[];
}

/**
 * Siblings keep this order around the tree, so technologies that share a branch sit together.
 * Vercel and Firebase stand alone: both are platforms that work without any of the others.
 */
export const technologies: Technology[] = [
  { label: "HTML", series: "frontend", buildsOn: [] },
  { label: "CSS", series: "frontend", buildsOn: ["HTML"] },
  { label: "Tailwind CSS", series: "frontend", buildsOn: ["CSS"] },
  { label: "JavaScript", series: "frontend", buildsOn: [] },
  { label: "TypeScript", series: "frontend", buildsOn: ["JavaScript"] },
  { label: "React", series: "frontend", buildsOn: ["JavaScript"] },
  { label: "SWR", series: "frontend", buildsOn: ["React"] },
  { label: "Next.js", series: "frontend", buildsOn: ["React", "Node.js"] },
  { label: "Node.js", series: "backend", buildsOn: ["JavaScript"] },
  { label: "Jest", series: "tooling", buildsOn: ["Node.js"] },
  { label: "Playwright", series: "tooling", buildsOn: ["Node.js"] },
  { label: "Express.js", series: "backend", buildsOn: ["Node.js"] },
  { label: "Sequelize", series: "backend", buildsOn: ["Node.js", "MySQL"] },
  { label: "MySQL", series: "backend", buildsOn: [] },
  { label: "Firebase", series: "tooling", buildsOn: [] },
  { label: "Git", series: "tooling", buildsOn: [] },
  { label: "ArgoCD", series: "tooling", buildsOn: ["Git"] },
  { label: "Vercel", series: "tooling", buildsOn: [] },
];

/** The list view, with the most used technologies first. */
export const techStack: Array<{ category: string; series: Series; technologies: string[] }> = [
  {
    category: "Frontend",
    series: "frontend",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "SWR",
      "HTML",
      "CSS",
    ],
  },
  {
    category: "Backend",
    series: "backend",
    technologies: ["Node.js", "Express.js", "Sequelize", "MySQL"],
  },
  {
    category: "Tooling",
    series: "tooling",
    technologies: ["Git", "ArgoCD", "Vercel", "Playwright", "Jest", "Firebase"],
  },
];

/** One colour per category. Frontend leads with the page accent, the others are quieter. */
export const seriesClasses: Record<Series, { dot: string; stroke: string; border: string }> = {
  frontend: {
    dot: "bg-series-frontend",
    stroke: "stroke-series-frontend",
    border: "border-series-frontend",
  },
  backend: {
    dot: "bg-series-backend",
    stroke: "stroke-series-backend",
    border: "border-series-backend",
  },
  tooling: {
    dot: "bg-series-tooling",
    stroke: "stroke-series-tooling",
    border: "border-series-tooling",
  },
};

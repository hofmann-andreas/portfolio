export const techStack = [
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
] as const;

export const NODE_W = 72;
export const NODE_H = 22;
export const NODE_R = 5;
export const HUB_R = 30;

export const hubs = [
  {
    label: "Frontend",
    series: "frontend",
    x: 200,
    y: 178,
    nodes: [
      { x: 78, y: 62, label: "Next.js" },
      { x: 178, y: 40, label: "React" },
      { x: 272, y: 50, label: "TypeScript" },
      { x: 320, y: 134, label: "JavaScript" },
      { x: 302, y: 222, label: "Tailwind CSS" },
      { x: 50, y: 158, label: "SWR" },
      { x: 44, y: 262, label: "HTML" },
      { x: 132, y: 304, label: "CSS" },
    ],
  },
  {
    label: "Backend",
    series: "backend",
    x: 510,
    y: 362,
    nodes: [
      { x: 366, y: 430, label: "Node.js" },
      { x: 472, y: 450, label: "Express.js" },
      { x: 582, y: 432, label: "Sequelize" },
      { x: 628, y: 362, label: "MySQL" },
    ],
  },
  {
    label: "Tooling",
    series: "tooling",
    x: 680,
    y: 168,
    nodes: [
      { x: 762, y: 66, label: "Git" },
      { x: 772, y: 150, label: "ArgoCD" },
      { x: 772, y: 238, label: "Vercel" },
      { x: 650, y: 36, label: "Playwright" },
      { x: 546, y: 44, label: "Jest" },
      { x: 526, y: 118, label: "Firebase" },
    ],
  },
] as const;

export type Series = (typeof techStack)[number]["series"];

/**
 * One colour per category, used where colour is what tells the groups apart: the
 * graph view, plus a small dot on each list heading so both views match. Frontend
 * leads with the page accent; backend and tooling are quieter.
 */
export const seriesClasses: Record<
  Series,
  { text: string; dot: string; stroke: string; fill: string }
> = {
  frontend: {
    text: "text-series-frontend",
    dot: "bg-series-frontend",
    stroke: "stroke-series-frontend",
    fill: "fill-series-frontend",
  },
  backend: {
    text: "text-series-backend",
    dot: "bg-series-backend",
    stroke: "stroke-series-backend",
    fill: "fill-series-backend",
  },
  tooling: {
    text: "text-series-tooling",
    dot: "bg-series-tooling",
    stroke: "stroke-series-tooling",
    fill: "fill-series-tooling",
  },
};

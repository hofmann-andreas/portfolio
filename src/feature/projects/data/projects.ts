import { GITHUB_URL } from "@/config/site";

import { Project } from "../types/project";

export const projects: Array<Project> = [
  {
    label: "Personal project",
    title: "Investment Calculator",
    isLead: true,
    description:
      "Projects what regular contributions compound into, then looks backwards to value a lump sum you never bought. Pure simulation engine, cross-checked against closed-form maths and running entirely in the browser.",
    stack: ["React", "TypeScript", "Vite", "Vitest"],
    status: "Live",
    github: null,
    demo: "https://invest.hofmannandreas.com",
  },
  {
    screen: {
      image: {
        src: "/next-assets/images/projects/grade-tracker.png",
        alt: "Grade Tracker module overview: each module's average on a 1 to 6 scale against the 4.0 pass line, with two modules flagged at risk",
        width: 2160,
        height: 1240,
      },
      background: "#cfdcd5",
      ink: "dark",
      turn: "right",
      // The module the app flags as at risk.
      lift: { top: 52.2, left: 0, width: 100, height: 26.1 },
    },
    mediaNote: "Demo data",
    label: "Personal project",
    title: "Grade Tracker",
    isHighlighted: true,
    description:
      "Tracks a Swiss HF student's modules and weighted assessments, computing pass/at-risk status against the real promotion rules through a custom measuring-instrument UI.",
    stack: ["Next.js", "React", "TypeScript", "Drizzle ORM", "PostgreSQL", "Tailwind CSS"],
    status: "Finished",
    github: null,
    demo: null,
  },
  {
    model: { background: "#e2a33c" },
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
    screen: {
      image: {
        src: "/next-assets/images/projects/portfolio-home.webp",
        alt: "This portfolio's hero: the name, a short tagline, two buttons and the blue access pass",
        width: 2560,
        height: 1600,
      },
      background: "#bccbea",
      turn: "left",
    },
    label: "This site",
    title: "Portfolio",
    description:
      "You're looking at it. Built with a focus on clean architecture, accessibility and deliberate design.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    status: "Live",
    github: GITHUB_URL,
    demo: null,
  },
  {
    screen: {
      image: {
        src: "/next-assets/images/projects/interdiscount.png",
        alt: "The interdiscount.ch homepage with search, the category row and current promotions",
        width: 1600,
        height: 1000,
      },
      background: "#8f1019",
      turn: "left",
      // The promotion at the edge: lifted, any other would cover its neighbour.
      lift: { top: 54.3, left: 67.3, width: 32.2, height: 42, radius: "2.4%" },
    },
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

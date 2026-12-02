import { GITHUB_URL } from "@/config/site";

import { Project } from "../types/project";

export const projects: Array<Project> = [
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
    github: GITHUB_URL,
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

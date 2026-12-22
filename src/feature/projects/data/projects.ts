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
    screen: {
      image: {
        src: "/next-assets/images/projects/air-quality-sensor-drawing.png",
        alt: "Technical drawing of the sensor enclosure with an exploded view and a parts list",
        width: 322,
        height: 232,
      },
      background: "#e2a33c",
      turn: "right",
      slabWidth: 58,
      // The finished device stands in front of its drawing.
      lift: {
        top: -8,
        left: -7,
        width: 50,
        height: 113,
        image: {
          src: "/next-assets/images/projects/air-quality-sensor.png",
          alt: "The air quality sensor: an Oxocard Connect in a black enclosure with a small display and a USB cable",
        },
      },
    },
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
        src: "/next-assets/images/projects/portfolio-hero.png",
        alt: "This portfolio's hero: the name, a short tagline and two buttons",
        width: 2400,
        height: 1500,
      },
      background: "#bccbea",
      turn: "left",
      // The access pass is its own picture: the hero was captured without it.
      lift: {
        top: 25.73,
        left: 60.33,
        width: 35,
        height: 56.93,
        radius: "3.8%",
        image: {
          src: "/next-assets/images/projects/portfolio-pass.png",
          alt: "The hero's blue access pass with role, focus, stack, status and a 2FA code",
        },
      },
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
      background: "#a5121c",
      turn: "left",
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

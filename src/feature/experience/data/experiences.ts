import { ExperienceData } from "../types/experience";

export const experiences: Array<ExperienceData> = [
  {
    id: "interdiscount-dev",
    role: "Software Developer",
    company: "Interdiscount",
    companyUrl: "https://www.interdiscount.ch",
    start: "2024-08",
    isCurrent: true,
    description:
      "I build the frontends of interdiscount.ch, Supercard and the Telesales app with Next.js and TypeScript. Most of my work is around login and security: two-factor authentication, the move to OAuth2 and httpOnly session cookies. I also led the frontend side of the SAP Commerce JDK 21 upgrade.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "SWR",
      "JavaScript",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "Git",
      "ArgoCD",
      "Firebase",
      "Playwright",
      "Jest",
    ],
  },
  {
    id: "interdiscount-apprentice",
    role: "Software Developer Apprentice",
    company: "Interdiscount",
    start: "2020-08",
    end: "2024-07",
    description:
      "Four years on interdiscount.ch, including the React to Next.js migration. My final project (IPA, graded 5.5) was the product comparison feature, built alone with its own tracking backend.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Express.js",
      "Node.js",
      "MySQL",
      "Hybris",
      "Spring Boot",
      "Java",
      "Git",
    ],
  },
  {
    id: "noser-young-foundation",
    role: "Software Developer Apprentice (Foundation Year)",
    company: "Noser Young",
    start: "2020-08",
    end: "2021-07",
    description:
      "Real client projects in AngularJS, PHP, C# and React Native, the base for my later focus on web development.",
    stack: ["AngularJS", "React Native", "JavaScript", "PHP", "C#", "MySQL", "HTML", "CSS"],
  },
];

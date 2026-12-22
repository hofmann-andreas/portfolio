import { experiences } from "@/feature/experience/data/experiences";
import { projects } from "@/feature/projects/data/projects";

/** Where a technology shows up elsewhere on this page, so the tree never claims more than that. */
export function usageOf(label: string) {
  const jobs = experiences.filter(({ stack }) => stack.includes(label));

  return {
    companies: [...new Set(jobs.map(({ company }) => company))],
    isCurrent: jobs.some(({ isCurrent }) => isCurrent),
    projects: projects.filter(({ stack }) => stack.includes(label)).map(({ title }) => title),
  };
}

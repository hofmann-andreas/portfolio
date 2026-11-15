import { projects } from "../../data/projects";
import { ProjectCardV1 } from "../project-card-v1/project-card-v1";

export function ProjectListV1() {
  return (
    <div className="flex flex-col gap-4">
      {projects.map((project) => (
        <ProjectCardV1 key={project.title} project={project} />
      ))}
    </div>
  );
}

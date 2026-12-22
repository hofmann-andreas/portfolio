import { Project } from "../../types/project";
import { ProjectScreen } from "../project-screen/project-screen";
import { ProjectText } from "../project-text/project-text";
import { SensorModel } from "../sensor-model/sensor-model";

export function ProjectCard({ item }: { item: Project }) {
  return (
    <article className="flex h-full flex-col overflow-clip rounded-2xl border border-border bg-card">
      {item.screen && <ProjectScreen screen={item.screen} note={item.mediaNote} />}
      {item.model && <SensorModel background={item.model.background} />}
      <ProjectText item={item} className="p-5 md:p-6" />
    </article>
  );
}

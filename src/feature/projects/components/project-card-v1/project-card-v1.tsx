import { ExternalLink } from "lucide-react";
import Image from "next/image";

import { Icon } from "@/components/icon/icon";

import { ProjectData } from "../../types/project";

interface ProjectCardV1Props {
  project: ProjectData;
}

export function ProjectCardV1({ project }: ProjectCardV1Props) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card">
      <div className="flex flex-col md:flex-row">
        {/* Image */}
        <div className="relative h-56 shrink-0 overflow-hidden md:h-auto md:w-2/5">
          <Image src={project.imageSrc} alt={project.title} fill className="object-cover" />
        </div>

        {/* Content */}
        <div className="flex flex-col justify-between gap-6 p-6 md:w-3/5 md:p-8">
          <div className="flex flex-col gap-3">
            {/* Title + links row */}
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-lg leading-7 font-medium text-foreground">{project.title}</h3>
              <div className="flex shrink-0 items-center gap-1">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View code of ${project.title} on GitHub`}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-faint transition-colors duration-150 hover:bg-raised hover:text-foreground"
                >
                  <Icon icon="github" className="h-4 w-4" />
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View demo of ${project.title}`}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-faint transition-colors duration-150 hover:bg-raised hover:text-foreground"
                >
                  <ExternalLink className="h-4 w-4" strokeWidth={1.5} />
                </a>
              </div>
            </div>

            <p className="text-[15px] leading-relaxed text-muted-foreground">
              {project.description}
            </p>
          </div>

          {/* Stack chips */}
          <p className="font-mono text-xs leading-6 text-faint">{project.stack.join(" · ")}</p>
        </div>
      </div>
    </div>
  );
}

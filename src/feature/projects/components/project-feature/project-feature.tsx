import clsx from "clsx";

import { Project } from "../../types/project";
import { ProjectScreen } from "../project-screen/project-screen";
import { ProjectText } from "../project-text/project-text";

/** A featured project: as wide as the lead, on its own colour, with a large 3D screen. */
export function ProjectFeature({ item, isFlipped }: { item: Project; isFlipped: boolean }) {
  const { screen, mediaNote } = item;
  if (!screen) return null;

  return (
    <article
      className={clsx(
        "grid overflow-clip rounded-2xl text-foreground lg:grid-cols-12",
        screen.ink === "dark" ? "panel-ink-dark" : "panel-ink-light"
      )}
      style={{ background: screen.background }}
    >
      <ProjectText
        item={item}
        isLarge
        className={clsx(
          "p-5 md:p-8 lg:col-span-4 lg:self-center",
          isFlipped ? "lg:order-last lg:pl-0" : "lg:pr-0"
        )}
      />
      <ProjectScreen screen={screen} note={mediaNote} isLarge className="lg:col-span-8" />
    </article>
  );
}

import clsx from "clsx";
import Image from "next/image";

import { Project } from "../../types/project";

export function ProjectMedia({
  item,
  sizes,
  className,
}: {
  item: Project;
  sizes: string;
  className?: string;
}) {
  if (!item.media?.length) return null;

  return (
    <div
      className={clsx(
        "relative grid overflow-hidden bg-[#f4f3f0]",
        item.media.length > 1 && "grid-cols-[2fr_3fr] gap-px",
        className
      )}
    >
      {item.media.map((image) => (
        <div key={image.src} className="relative h-full min-h-0">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={sizes}
            quality={90}
            className={
              image.fit === "cover" ? "object-cover object-top-left" : "object-contain p-3"
            }
          />
        </div>
      ))}
      {item.mediaNote && (
        <span className="absolute top-3 right-3 rounded-md border border-black/10 bg-white/90 px-2 py-1 font-mono text-xs text-neutral-600">
          {item.mediaNote}
        </span>
      )}
    </div>
  );
}

import clsx from "clsx";
import Image from "next/image";

import { ProjectScreenStage } from "../../types/project";

const SIZES = "(min-width: 1152px) 400px, (min-width: 768px) 40vw, 75vw";

/** A screenshot as a slab in 3D space. It turns toward the viewer as it scrolls in. */
export function ProjectScreen({ screen, note }: { screen: ProjectScreenStage; note?: string }) {
  const { image, lift, slabWidth = 70 } = screen;

  return (
    <div className="screen-stage relative aspect-16/9" style={{ background: screen.background }}>
      <div
        className={clsx("screen-slab", screen.turn === "right" && "screen-slab-right")}
        style={{ width: `${slabWidth}%`, aspectRatio: `${image.width} / ${image.height}` }}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={SIZES}
          quality={90}
          className="screen-face"
        />
        {lift && (
          <div
            className="screen-lift"
            style={{
              top: `${lift.top}%`,
              left: `${lift.left}%`,
              width: `${lift.width}%`,
              height: `${lift.height}%`,
              borderRadius: lift.radius,
            }}
          >
            {lift.image ? (
              <Image
                src={lift.image.src}
                alt={lift.image.alt}
                fill
                sizes={SIZES}
                quality={90}
                className="object-cover"
              />
            ) : (
              // The same picture again, scaled and shifted so only the covered area shows.
              <div
                className="absolute"
                style={{
                  width: `${10000 / lift.width}%`,
                  height: `${10000 / lift.height}%`,
                  top: `${(-lift.top / lift.height) * 100}%`,
                  left: `${(-lift.left / lift.width) * 100}%`,
                }}
              >
                <Image src={image.src} alt="" fill sizes={SIZES} quality={90} />
              </div>
            )}
          </div>
        )}
      </div>
      {note && (
        <span className="absolute right-3 bottom-3 rounded-md border border-black/10 bg-white/90 px-2 py-1 font-mono text-xs text-neutral-600">
          {note}
        </span>
      )}
    </div>
  );
}

import clsx from "clsx";
import Image from "next/image";

import { PlayOnView } from "@/components/play-on-view/play-on-view";

import { ProjectScreenStage } from "../../types/project";

const CARD_SIZES = "(min-width: 1152px) 400px, (min-width: 768px) 40vw, 75vw";
const LARGE_SIZES = "(min-width: 1152px) 620px, (min-width: 1024px) 54vw, 82vw";

interface ProjectScreenProps {
  screen: ProjectScreenStage;
  note?: string;
  isLarge?: boolean;
  className?: string;
}

/** A screenshot as a slab in 3D space. It turns toward the viewer as it scrolls in. */
export function ProjectScreen({ screen, note, isLarge, className }: ProjectScreenProps) {
  const { image, lift, slabWidth = isLarge ? 80 : 70 } = screen;
  const sizes = isLarge ? LARGE_SIZES : CARD_SIZES;
  const liftArea = lift && {
    top: `${lift.top}%`,
    left: `${lift.left}%`,
    width: `${lift.width}%`,
    height: `${lift.height}%`,
    borderRadius: lift.radius,
  };

  return (
    <PlayOnView
      className={clsx(
        "screen-stage relative",
        isLarge ? "aspect-3/2 sm:aspect-16/9 lg:aspect-auto lg:min-h-120" : "aspect-16/9",
        className
      )}
      style={{ background: screen.background }}
    >
      <div
        className={clsx("screen-slab", screen.turn === "right" && "screen-slab-right")}
        style={{ width: `${slabWidth}%`, aspectRatio: `${image.width} / ${image.height}` }}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          quality={90}
          className="screen-face"
        />
        {/* Covers the original of a lifted part, which would show twice otherwise. */}
        {lift && <div className="screen-slot" style={liftArea} />}
        {lift && (
          <div className="screen-lift" style={liftArea}>
            {/* The same picture again, scaled and shifted so only the covered area shows. */}
            <div
              className="absolute"
              style={{
                width: `${10000 / lift.width}%`,
                height: `${10000 / lift.height}%`,
                top: `${(-lift.top / lift.height) * 100}%`,
                left: `${(-lift.left / lift.width) * 100}%`,
              }}
            >
              <Image src={image.src} alt="" fill sizes={sizes} quality={90} />
            </div>
          </div>
        )}
      </div>
      {note && (
        <span className="absolute right-3 bottom-3 rounded-md border border-black/10 bg-white/90 px-2 py-1 font-mono text-xs text-neutral-600">
          {note}
        </span>
      )}
    </PlayOnView>
  );
}

"use client";

import { type CSSProperties, ReactNode, useEffect, useRef } from "react";

interface PlayOnViewProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/**
 * Visible share at which the motion plays, and the lower one at which it goes back. The gap
 * keeps a resting finger from flipping it to and fro.
 */
const PLAY_AT = 0.5;
const REVERT_AT = 0.25;

/**
 * Marks a block as `playing` once it has scrolled into view, and as `waiting` while it is
 * still below, also after scrolling back up. Touch screens use this for 3D motion that would
 * shake there if it followed the finger (globals.css). Without scripts the block has no mark
 * and shows its resting pose.
 */
export function PlayOnView({ children, className, style }: PlayOnViewProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([{ intersectionRatio, boundingClientRect }]) => {
        if (intersectionRatio >= PLAY_AT) el.dataset.view = "playing";
        else if (intersectionRatio <= REVERT_AT && boundingClientRect.top > 0)
          el.dataset.view = "waiting";
      },
      { threshold: [0, REVERT_AT, PLAY_AT] }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}

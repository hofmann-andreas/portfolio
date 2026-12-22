import clsx from "clsx";
import { CSSProperties, ReactNode } from "react";

import { type Box, faces } from "./iso";

interface BlockProps {
  box: Box;
  /** Place in the order in which the parts drop into the scene. */
  order: number;
  isLit?: boolean;
  children?: ReactNode;
}

/** One solid part of an `iso-scene`. Children are painted onto its faces. */
export function Block({ box, order, isLit, children }: BlockProps) {
  const { top, left, right } = faces(box);

  return (
    <g
      className={clsx("iso-part", isLit && "iso-lit")}
      style={{ "--order": order } as CSSProperties}
    >
      <polygon points={left} className="iso-left" />
      <polygon points={right} className="iso-right" />
      <polygon points={top} className="iso-top" />
      <g className="iso-ink">{children}</g>
    </g>
  );
}

type Point = [x: number, y: number, z: number];

/** Flat 2:1 projection, the same angle as the plates in the About section. */
function project([x, y, z]: Point) {
  return `${(x - y).toFixed(1)},${((x + y) / 2 - z).toFixed(1)}`;
}

export const polygon = (...points: Point[]) => points.map(project).join(" ");

export interface Box {
  /** Back corner on the ground. */
  at: Point;
  /** Extent to the lower right, to the lower left, and up. */
  size: Point;
}

/** The three visible faces of a box. */
export function faces({ at: [x, y, z], size: [w, d, h] }: Box) {
  const [right, front, top] = [x + w, y + d, z + h];
  return {
    top: polygon([x, y, top], [right, y, top], [right, front, top], [x, front, top]),
    left: polygon([x, front, top], [right, front, top], [right, front, z], [x, front, z]),
    right: polygon([right, y, top], [right, front, top], [right, front, z], [right, y, z]),
  };
}

/** A rectangle painted on the top of a box, measured from its back corner. */
export function onTop(
  { at: [x, y, z], size: [, , h] }: Box,
  u: number,
  v: number,
  w: number,
  d: number
) {
  const top = z + h;
  return polygon(
    [x + u, y + v, top],
    [x + u + w, y + v, top],
    [x + u + w, y + v + d, top],
    [x + u, y + v + d, top]
  );
}

/** A rectangle painted on the left-facing side of a box, measured from its upper left corner. */
export function onLeft(
  { at: [x, y, z], size: [, d, h] }: Box,
  u: number,
  v: number,
  w: number,
  t: number
) {
  const front = y + d;
  const top = z + h - v;
  return polygon(
    [x + u, front, top],
    [x + u + w, front, top],
    [x + u + w, front, top - t],
    [x + u, front, top - t]
  );
}

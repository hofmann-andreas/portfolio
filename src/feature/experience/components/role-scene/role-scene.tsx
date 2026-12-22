import clsx from "clsx";
import { ReactNode } from "react";

import { Block } from "@/components/iso/block";
import { type Box, onLeft, onTop } from "@/components/iso/iso";

const screen = (x: number, y: number): Box => ({ at: [x, y, 8], size: [92, 7, 66] });

/** The three frontends, with the login in front. */
function FrontendsScene() {
  const [back, middle, front] = [screen(14, 14), screen(14, 58), screen(14, 102)];

  return (
    <>
      <Block box={{ at: [0, 0, 0], size: [120, 124, 8] }} order={0} />
      {[back, middle].map((box, index) => (
        <Block key={index} box={box} order={index + 1}>
          <polygon points={onLeft(box, 7, 8, 78, 7)} opacity="0.35" />
          {[7, 34, 61].map((u) => (
            <polygon key={u} points={onLeft(box, u, 22, 24, 34)} opacity="0.25" />
          ))}
        </Block>
      ))}
      <Block box={front} order={3} isLit>
        <polygon points={onLeft(front, 10, 11, 40, 6)} />
        {[0, 1, 2, 3, 4, 5].map((index) => (
          <polygon
            key={index}
            points={onLeft(front, 10 + index * 12 + (index > 2 ? 2 : 0), 24, 9, 14)}
            opacity="0.45"
          />
        ))}
        <polygon points={onLeft(front, 10, 47, 74, 10)} opacity="0.85" />
      </Block>
    </>
  );
}

/** The four rotations on one route, ending in the frontend. */
function RotationsScene() {
  const sap: Box = { at: [12, 12, 8], size: [44, 44, 16] };
  const backend: Box = { at: [80, 12, 8], size: [44, 44, 28] };
  const integration: Box = { at: [12, 80, 8], size: [44, 44, 22] };
  const frontend: Box = { at: [80, 80, 8], size: [44, 44, 46] };
  const base: Box = { at: [0, 0, 0], size: [136, 136, 8] };

  return (
    <>
      <Block box={base} order={0}>
        <polygon points={onTop(base, 56, 31, 24, 6)} opacity="0.4" />
        <polygon points={onTop(base, 31, 56, 6, 24)} opacity="0.4" />
        <polygon points={onTop(base, 99, 56, 6, 24)} opacity="0.4" />
        <polygon points={onTop(base, 56, 99, 24, 6)} opacity="0.4" />
      </Block>
      <Block box={sap} order={1}>
        {[7, 18, 29].map((v) => (
          <polygon key={v} points={onTop(sap, 7, v, 30, 7)} opacity="0.4" />
        ))}
      </Block>
      <Block box={backend} order={2}>
        {[7, 16].map((v) => (
          <polygon key={v} points={onLeft(backend, 0, v, 44, 2)} opacity="0.5" />
        ))}
      </Block>
      <Block box={integration} order={3}>
        <polygon points={onTop(integration, 7, 9, 12, 26)} opacity="0.4" />
        <polygon points={onTop(integration, 25, 9, 12, 26)} opacity="0.4" />
        <polygon points={onTop(integration, 19, 20, 6, 4)} opacity="0.7" />
      </Block>
      <Block box={frontend} order={4} isLit>
        <polygon points={onTop(frontend, 6, 6, 32, 6)} opacity="0.9" />
        <polygon points={onTop(frontend, 6, 16, 14, 22)} opacity="0.5" />
        <polygon points={onTop(frontend, 24, 16, 14, 22)} opacity="0.5" />
      </Block>
    </>
  );
}

/** The base everything later stands on, with the first blocks going in. */
function FoundationScene() {
  return (
    <>
      <Block box={{ at: [0, 0, 0], size: [132, 132, 20] }} order={0} />
      <Block box={{ at: [14, 14, 20], size: [48, 48, 26] }} order={1} />
      <Block box={{ at: [70, 14, 20], size: [48, 48, 26] }} order={2} />
      <Block box={{ at: [14, 70, 20], size: [48, 48, 26] }} order={3} />
      <Block box={{ at: [14, 14, 62], size: [48, 48, 26] }} order={5} isLit />
    </>
  );
}

const scenes: Record<string, { Scene: () => ReactNode; viewBox: string }> = {
  "interdiscount-dev": { Scene: FrontendsScene, viewBox: "-126 -74 248 204" },
  "interdiscount-apprentice": { Scene: RotationsScene, viewBox: "-138 -32 276 176" },
  "noser-young-foundation": { Scene: FoundationScene, viewBox: "-134 -80 268 220" },
};

/** A small model of what the role was about. Decoration: the text next to it says the same. */
export function RoleScene({ id, className }: { id: string; className?: string }) {
  const entry = scenes[id];
  if (!entry) return null;
  const { Scene, viewBox } = entry;

  return (
    <svg
      aria-hidden="true"
      viewBox={viewBox}
      preserveAspectRatio="xMinYMid"
      className={clsx("iso-scene", className)}
    >
      <Scene />
    </svg>
  );
}

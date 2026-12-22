import clsx from "clsx";

import { Block } from "@/components/iso/block";
import { type Box, onLeft, onTop, polygon } from "@/components/iso/iso";

const base: Box = { at: [0, 0, 0], size: [150, 124, 8] };
const mailbox: Box = { at: [16, 22, 8], size: [118, 80, 66] };
const letter: Box = { at: [33, 59, 74], size: [84, 3, 54] };

const [letterX, letterY, slotZ] = letter.at;
const letterFront = letterY + letter.size[1];
const letterTop = slotZ + letter.size[2];
const slotFront = letterFront + 2;

/** Everything above the slot's front edge, so the letter vanishes into the mailbox. */
const aboveSlot = polygon(
  [letterX - 6, slotFront, slotZ],
  [letterX + 90, slotFront, slotZ],
  [letterX + 90, slotFront, 500],
  [letterX - 6, slotFront, 500]
);

/** A letter over a mailbox. It drops in once the form next to it has sent a message. */
export function LetterScene({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="-126 -98 278 238"
      className={clsx("iso-scene letter-scene", className)}
    >
      <clipPath id="above-slot">
        <polygon points={aboveSlot} />
      </clipPath>

      <Block box={base} order={0} />
      <Block box={mailbox} order={1}>
        <polygon points={onTop(mailbox, 12, 34, 94, 8)} className="letter-slot" />
        <polygon points={onLeft(mailbox, 14, 14, 90, 38)} opacity="0.18" />
        <polyline
          points={polygon([62, 102, 42], [71, 102, 32], [90, 102, 52])}
          className="letter-check"
        />
      </Block>
      <g clipPath="url(#above-slot)">
        <g className="letter">
          <Block box={letter} order={3} isLit>
            <polygon
              points={polygon(
                [letterX, letterFront, letterTop],
                [letterX + 42, letterFront, letterTop - 30],
                [letterX + 84, letterFront, letterTop]
              )}
              opacity="0.3"
            />
          </Block>
        </g>
      </g>
    </svg>
  );
}

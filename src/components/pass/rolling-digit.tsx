"use client";

import clsx from "clsx";
import { useState } from "react";

/** One digit that rolls up to its new value. Digits that did not change stay put. */
export function RollingDigit({ value, delay }: { value: string; delay: number }) {
  const [shown, setShown] = useState(value);
  const [previous, setPrevious] = useState(value);

  // Adjusting state while rendering when the prop changes, as the React docs describe.
  if (value !== shown) {
    setPrevious(shown);
    setShown(value);
  }

  const rolling = previous !== shown;

  return (
    <span className="inline-block h-[1.25em] overflow-hidden">
      <span
        key={shown}
        className={clsx("flex flex-col", rolling && "animate-digit-roll")}
        style={rolling ? { animationDelay: `${delay}ms` } : undefined}
      >
        {rolling && <span>{previous}</span>}
        <span>{shown}</span>
      </span>
    </span>
  );
}

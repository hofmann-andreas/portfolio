"use client";

import clsx from "clsx";
import { Fragment, useState } from "react";

/**
 * Six digits per step from a small integer hash. Step 0 is the same on server and
 * client, so hydration matches, and later steps look random without being stored.
 */
function codeFor(step: number) {
  let x = (step + 0x9e3779b9) | 0;
  x = Math.imul(x ^ (x >>> 16), 0x21f0aaad);
  x = Math.imul(x ^ (x >>> 15), 0x735a2d97);
  x ^= x >>> 15;
  return String((x >>> 0) % 1_000_000).padStart(6, "0");
}

/** One digit that rolls up to its new value. Digits that did not change stay put. */
function Digit({ value, index }: { value: string; index: number }) {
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
        style={rolling ? { animationDelay: `${index * 40}ms` } : undefined}
      >
        {rolling && <span>{previous}</span>}
        <span>{shown}</span>
      </span>
    </span>
  );
}

/**
 * The pass's signature: a code that renews every 30 seconds, like a two-factor
 * prompt. The draining line drives the timer, so the code changes exactly when the
 * line runs out. Purely visual, so it is hidden from assistive tech.
 */
export function VerificationCode() {
  const [step, setStep] = useState(0);
  const code = codeFor(step);

  return (
    <div aria-hidden="true">
      <p className="flex justify-between text-sm text-faint">
        <span>2FA code</span>
        <span>Renews every 30s</span>
      </p>
      <p className="mt-2 flex font-mono text-[32px] leading-[1.25] text-foreground tabular-nums">
        {code.split("").map((digit, index) => (
          <Fragment key={index}>
            {index === 3 && <span className="w-4" />}
            <Digit value={digit} index={index} />
          </Fragment>
        ))}
      </p>
      <div className="mt-4 h-0.5 overflow-hidden rounded-full bg-border">
        <div
          key={step}
          className="h-full origin-left animate-countdown bg-primary-ink"
          onAnimationEnd={() => setStep((current) => current + 1)}
        />
      </div>
    </div>
  );
}

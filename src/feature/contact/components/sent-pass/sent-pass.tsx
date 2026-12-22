"use client";

import { useEffect, useRef } from "react";

import { Chip } from "@/components/pass/chip";
import { RollingDigit } from "@/components/pass/rolling-digit";
import { SecurityPrint } from "@/components/pass/security-print";

export interface SentMessage {
  name: string;
  email: string;
  message: string;
  /** Local time of sending, like "10:58". */
  time: string;
}

interface SentPassProps {
  sent: SentMessage;
  isShown: boolean;
  cooldownRemaining: number;
  onWriteAnother: () => void;
}

/** The digits start rolling when the turn has mostly settled. */
const ROLL_DELAY_MS = 450;

/** The back of the contact form: a receipt issued as a sibling of the hero's access pass. */
export function SentPass({ sent, isShown, cooldownRemaining, onWriteAnother }: SentPassProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Moves focus off the form, which is now hidden, and gets the result announced.
  useEffect(() => {
    if (isShown) headingRef.current?.focus();
  }, [isShown]);

  const rows = [
    { label: "From", value: sent.name },
    { label: "Reply to", value: sent.email },
    { label: "Message", value: sent.message },
  ];

  return (
    <div
      inert={!isShown}
      className="turn-card-back pass-face pass-ink absolute inset-0 rounded-2xl"
    >
      <SecurityPrint />
      <div aria-hidden="true" className="pass-light absolute -inset-1/2" />

      <div className="relative flex h-full flex-col p-6 text-foreground lg:p-8">
        <div className="flex items-center justify-between gap-4">
          <h3
            ref={headingRef}
            tabIndex={-1}
            className="text-2xl leading-8 font-medium tracking-[-0.01em] outline-none"
          >
            Message sent
          </h3>
          <Chip />
        </div>

        <dl className="mt-6 space-y-3">
          {rows.map(({ label, value }) => (
            <div
              key={label}
              className="grid grid-cols-[64px_1fr] gap-3 sm:grid-cols-[88px_1fr] sm:gap-4"
            >
              <dt className="text-sm leading-6 text-faint">{label}</dt>
              <dd className="line-clamp-2 text-sm leading-6 wrap-anywhere sm:text-base sm:leading-6">
                {value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto border-t border-border pt-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm text-faint">Sent at</p>
              <p className="sr-only">{sent.time}</p>
              <p
                aria-hidden="true"
                className="mt-1 flex font-mono text-[32px] leading-tight tabular-nums"
              >
                {sent.time
                  .split("")
                  .map((character, index) =>
                    character === ":" ? (
                      <span key={index}>:</span>
                    ) : (
                      <RollingDigit
                        key={index}
                        value={isShown ? character : "0"}
                        delay={ROLL_DELAY_MS + index * 80}
                      />
                    )
                  )}
              </p>
            </div>
            <button
              type="button"
              onClick={onWriteAnother}
              className="h-10 cursor-pointer rounded-lg border border-white/30 px-4 text-sm font-medium whitespace-nowrap transition-[background-color,scale] duration-150 ease-out hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:outline-none motion-safe:active:scale-[0.98]"
            >
              Write another
            </button>
          </div>
          {/* The wait before the next message, drained like the code's line on the hero pass. */}
          <div aria-hidden="true" className="mt-4 h-0.5 overflow-hidden rounded-full bg-border">
            <div
              className="h-full origin-left bg-primary-ink transition-transform duration-1000 ease-linear"
              style={{ transform: `scaleX(${cooldownRemaining / 60})` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

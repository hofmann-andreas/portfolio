import clsx from "clsx";
import { ReactNode } from "react";

import { FadeIn } from "@/components/fade-in/fade-in";
import { Heading } from "@/components/heading/heading";

interface SectionProps {
  children: ReactNode;
  id: string;
  title?: string;
  /** Quiet mono meta next to the title, like a date range or a count. */
  meta?: ReactNode;
  adornment?: ReactNode;
  /**
   * Fade only the header and let the children wrap their own items in FadeIn. For tall
   * sections: a single section fade fires while the items below are still off screen and
   * is finished by the time they scroll in.
   */
  revealItems?: boolean;
}

export function Section(props: SectionProps) {
  const { children, id, title, meta, adornment, revealItems = false } = props;

  const header = (title || adornment) && (
    <div
      className={clsx("mb-12 flex gap-4", {
        "items-end justify-between": adornment || meta,
      })}
    >
      <div className="flex items-baseline gap-4">
        {title && <Heading type="h2">{title}</Heading>}
        {meta && (
          <span className="hidden font-mono text-xs text-faint tabular-nums sm:inline">{meta}</span>
        )}
      </div>
      {adornment}
    </div>
  );

  const inner = "mx-auto flex max-w-6xl flex-col px-6 py-20 md:px-8 md:py-28";

  return (
    <section id={id} className="scroll-mt-16 border-t border-border">
      {revealItems ? (
        <div className={inner}>
          {header && <FadeIn>{header}</FadeIn>}
          {children}
        </div>
      ) : (
        <FadeIn>
          <div className={inner}>
            {header}
            {children}
          </div>
        </FadeIn>
      )}
    </section>
  );
}

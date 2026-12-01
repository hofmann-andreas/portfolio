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
  align?: "left" | "center" | "right";
  adornment?: ReactNode;
  hasMargin?: boolean;
}

export function Section(props: SectionProps) {
  const { children, id, title, meta, align = "left", adornment, hasMargin = true } = props;

  return (
    <section id={id} className="scroll-mt-16 border-t border-border">
      <FadeIn>
        <div
          className={clsx("mx-auto flex max-w-6xl flex-col px-6 md:px-8", {
            "py-20 md:py-28": hasMargin,
          })}
        >
          {(title || adornment) && (
            <div
              className={clsx("mb-12 flex gap-4", {
                "items-end justify-between": adornment || meta,
                "flex-col items-center text-center": !adornment && !meta && align === "center",
              })}
            >
              <div className="flex items-baseline gap-4">
                {title && <Heading type="h2">{title}</Heading>}
                {meta && (
                  <span className="hidden font-mono text-xs text-faint tabular-nums sm:inline">
                    {meta}
                  </span>
                )}
              </div>
              {adornment}
            </div>
          )}
          {children}
        </div>
      </FadeIn>
    </section>
  );
}

import clsx from "clsx";
import { ReactNode } from "react";

type HeadingLevel = "h2" | "h3";

interface HeadingProps {
  /** The look, and the element unless `as` says otherwise. */
  type: HeadingLevel;
  /** Renders a different element, so the outline stays in order whatever the look. */
  as?: HeadingLevel;
  children: ReactNode;
  marginBottom?: "xs" | "sm" | "md" | "lg" | "xl";
  className?: string;
}

export function Heading(props: HeadingProps) {
  const { children, type, as, marginBottom, className } = props;

  const Component = as ?? type;

  const margin = clsx({
    "mb-1": marginBottom === "xs",
    "mb-2": marginBottom === "sm",
    "mb-4": marginBottom === "md",
    "mb-6": marginBottom === "lg",
    "mb-8": marginBottom === "xl",
  });

  const font = clsx({
    "text-[28px] leading-tight font-medium tracking-[-0.01em] md:text-[32px]": type === "h2",
    "text-lg leading-snug font-medium": type === "h3",
  });

  return <Component className={clsx(font, margin, className)}>{children}</Component>;
}

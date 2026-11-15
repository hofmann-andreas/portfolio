import clsx from "clsx";
import { ReactNode } from "react";

interface HeadingProps {
  type: "h1" | "h2" | "h3" | "h4";
  children: ReactNode;
  marginBottom?: "xs" | "sm" | "md" | "lg" | "xl";
  className?: string;
}

export function Heading(props: HeadingProps) {
  const { children, type, marginBottom, className } = props;

  const Component = type;

  const margin = clsx({
    "mb-1": marginBottom === "xs",
    "mb-2": marginBottom === "sm",
    "mb-4": marginBottom === "md",
    "mb-6": marginBottom === "lg",
    "mb-8": marginBottom === "xl",
  });

  const font = clsx({
    "text-4xl leading-tight font-medium tracking-[-0.02em]": type === "h1",
    "text-[28px] leading-tight font-medium tracking-[-0.01em] md:text-[32px]": type === "h2",
    "text-lg leading-snug font-medium": type === "h3",
    "text-sm font-medium text-muted-foreground": type === "h4",
  });

  return <Component className={clsx(font, margin, className)}>{children}</Component>;
}

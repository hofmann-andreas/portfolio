import clsx from "clsx";
import { ReactNode } from "react";

interface FadeInProps {
  children: ReactNode;
  className?: string;
}

/**
 * Fades a block in as it enters the viewport. CSS only, so the content never depends on
 * a script to become visible.
 */
export function FadeIn({ children, className }: FadeInProps) {
  return <div className={clsx("fade-in", className)}>{children}</div>;
}

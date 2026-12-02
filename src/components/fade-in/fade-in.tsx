"use client";

import clsx from "clsx";
import { ReactNode, useEffect, useRef, useState } from "react";

interface FadeInProps {
  children: ReactNode;
  className?: string;
}

/**
 * Fades a block in once it enters the viewport.
 *
 * Starts hidden on both server and client so hydration matches. Reduced motion is
 * handled in CSS (`motion-reduce:`), so those users see the content right away. An
 * earlier version read the media query in the initial state, which mismatched the
 * server HTML and left every section stuck at opacity 0.
 */
export function FadeIn({ children, className }: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      // Start as soon as the block touches the viewport edge, so the fade begins as it
      // appears instead of popping in a little way up the screen.
      { threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={clsx(
        "transition-opacity duration-700 ease-out motion-reduce:opacity-100 motion-reduce:transition-none",
        visible ? "opacity-100" : "opacity-0",
        className
      )}
    >
      {children}
    </div>
  );
}

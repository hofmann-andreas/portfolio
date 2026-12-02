"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { HEADER_HEIGHT, SECTION_IDS } from "@/config/sections";
import { scrollToTop } from "@/utils/scroll-to-section/scroll-to-section";

const SIZE = 44;
const STROKE = 1.5;
const RADIUS = SIZE / 2 - STROKE / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [completedSections, setCompletedSections] = useState(0);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(!entry.isIntersecting);
    });
    if (sentinelRef.current) observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const els = SECTION_IDS.map((id) => document.getElementById(id));

    const onScroll = () => {
      const count = els.filter(
        (el) => el && el.getBoundingClientRect().top <= HEADER_HEIGHT
      ).length;
      setCompletedSections(count);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    // Sections also move without a scroll when content above them changes height.
    const resize = new ResizeObserver(onScroll);
    resize.observe(document.body);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      resize.disconnect();
    };
  }, []);

  const progress = completedSections / SECTION_IDS.length;
  const offset = CIRCUMFERENCE * (1 - progress);

  return (
    <>
      <div ref={sentinelRef} className="absolute top-[100vh]" />
      <button
        onClick={scrollToTop}
        inert={!visible}
        aria-label="Back to top"
        className={`group fixed right-6 bottom-6 z-50 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border bg-card transition-[opacity,translate,scale,background-color] duration-[300ms,300ms,150ms,150ms] ease-out hover:bg-raised focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:outline-none active:bg-raised motion-safe:active:scale-[0.95] motion-reduce:translate-y-0 md:right-8 md:bottom-8 ${
          visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
        }`}
      >
        {/* Progress ring */}
        <svg
          width={SIZE}
          height={SIZE}
          className="absolute inset-0 -rotate-90 overflow-visible"
          aria-hidden="true"
        >
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke="currentColor"
            strokeWidth={STROKE}
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="text-faint transition-[stroke-dashoffset] duration-500 ease-out"
          />
        </svg>

        <ArrowUp
          className="relative h-4 w-4 text-muted-foreground transition-colors duration-150 group-hover:text-foreground group-active:text-foreground"
          strokeWidth={1.5}
        />
      </button>
    </>
  );
}

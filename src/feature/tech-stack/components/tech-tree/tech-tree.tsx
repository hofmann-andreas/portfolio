"use client";

import clsx from "clsx";
import { type CSSProperties, useEffect, useRef, useState } from "react";

import { seriesClasses } from "../../data/tech-stack-data";
import { foundationsOf, treeEdges, treeNodes } from "../../util/tree-layout";
import { TechDetail } from "../tech-detail/tech-detail";
import { useTreeScene } from "./use-tree-scene";

const INITIAL_LABEL = "Next.js";
const nodeByLabel = new Map(treeNodes.map((node) => [node.label, node]));

/**
 * The stack as a 3D tree of what builds on what. It grows from the ground when it scrolls
 * into view; picking a technology lights its branch from the root up.
 */
export function TechTree({ isShown }: { isShown: boolean }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(INITIAL_LABEL);
  const [isGrown, setIsGrown] = useState(false);
  const { bringToFrontRef, wasDraggedRef, canHoverRef } = useTreeScene(stageRef, INITIAL_LABEL);

  useEffect(() => {
    const stage = stageRef.current;
    // Hidden behind the list it would grow unseen.
    if (!stage || !isShown) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsGrown(true);
        observer.disconnect();
      },
      { threshold: 0.35 }
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, [isShown]);

  const lit = new Set([selected, ...foundationsOf(selected)]);

  return (
    <div className="grid overflow-clip rounded-2xl border border-border bg-card lg:grid-cols-[1fr_300px]">
      <div
        ref={stageRef}
        role="group"
        aria-label="Technologies as a tree, each one growing out of what it builds on"
        className={clsx(
          "tech-tree relative isolate h-105 cursor-grab touch-pan-y overflow-clip select-none active:cursor-grabbing md:h-125",
          isGrown && "tech-tree-grown"
        )}
      >
        <svg aria-hidden="true" className="absolute inset-0 h-full w-full" fill="none">
          <path data-ring="" className="stroke-border-strong" />
          {treeEdges.map(({ id, to }) => {
            const { level, series } = nodeByLabel.get(to)!;
            const { stroke } = seriesClasses[series];
            const style = { "--level": level } as CSSProperties;
            return (
              <g key={id} style={style}>
                <path
                  data-edge={id}
                  pathLength={1}
                  strokeWidth={1.25}
                  className={clsx(stroke, "tech-branch opacity-35")}
                />
                <path
                  data-edge={id}
                  pathLength={1}
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  className={clsx(stroke, "tech-branch-lit", lit.has(to) && "tech-branch-on")}
                />
              </g>
            );
          })}
        </svg>

        {treeNodes.map(({ label, level, series }) => (
          <button
            key={label}
            type="button"
            data-node={label}
            aria-pressed={selected === label}
            onPointerEnter={(event) => {
              if (event.pointerType !== "mouse" || event.buttons !== 0) return;
              if (canHoverRef.current) setSelected(label);
            }}
            onClick={() => {
              if (wasDraggedRef.current) return;
              setSelected(label);
              bringToFrontRef.current(label);
            }}
            className="group absolute top-0 left-0 cursor-pointer rounded-md focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:outline-none"
          >
            <span
              style={{ "--level": level } as CSSProperties}
              className={clsx(
                "tech-label flex h-8 items-center gap-2 rounded-md border bg-app px-2.5 text-[13px] whitespace-nowrap group-data-far:h-6 group-data-far:border-transparent group-data-far:bg-transparent group-data-far:px-2.25",
                lit.has(label)
                  ? [seriesClasses[series].border, "text-foreground"]
                  : "border-border-strong text-muted-foreground"
              )}
            >
              <span
                aria-hidden="true"
                className={clsx("h-1.5 w-1.5 rounded-full", seriesClasses[series].dot)}
              />
              <span className="group-data-far:sr-only">{label}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="min-h-74 border-t border-border p-5 md:p-8 lg:border-t-0 lg:border-l">
        <TechDetail label={selected} />
      </div>
    </div>
  );
}

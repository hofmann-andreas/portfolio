"use client";

import clsx from "clsx";
import { useState } from "react";

import { HUB_R, hubs, NODE_H, NODE_R, NODE_W, seriesClasses } from "../../data/tech-stack-data";

/** Point on the hub circle edge facing toward (tx, ty). */
function hubEdge(hx: number, hy: number, tx: number, ty: number) {
  const dx = tx - hx;
  const dy = ty - hy;
  const d = Math.sqrt(dx * dx + dy * dy) || 1;
  return { x: hx + (dx / d) * HUB_R, y: hy + (dy / d) * HUB_R };
}

/** Point on the nearest edge of a rect, on the line from (hx,hy) to rect center (cx,cy). */
function rectEdge(hx: number, hy: number, cx: number, cy: number) {
  const dx = hx - cx;
  const dy = hy - cy;
  if (dx === 0 && dy === 0) return { x: cx, y: cy };
  const hw = NODE_W / 2;
  const hh = NODE_H / 2;
  const tx = Math.abs(dx) > 0 ? hw / Math.abs(dx) : Infinity;
  const ty = Math.abs(dy) > 0 ? hh / Math.abs(dy) : Infinity;
  const t = Math.min(tx, ty);
  return { x: cx + dx * t, y: cy + dy * t };
}

export function Constellation() {
  const [hovered, setHovered] = useState<{ label: string; hub: string } | null>(null);

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-border bg-card">
      <svg
        viewBox="0 0 860 490"
        className="w-full font-sans"
        aria-label="Technologies grouped into frontend, backend and tooling"
        role="img"
      >
        {hubs.map(({ label: hubLabel, series, x: hx, y: hy, nodes }) => {
          const tone = seriesClasses[series];
          return (
            <g key={hubLabel}>
              {nodes.map((n) => {
                const cx = n.x + NODE_W / 2;
                const cy = n.y + NODE_H / 2;
                const from = hubEdge(hx, hy, cx, cy);
                const to = rectEdge(hx, hy, cx, cy);
                const isActive = hovered?.label === n.label;
                return (
                  <line
                    key={n.label}
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    strokeWidth={isActive ? 1.5 : 1}
                    className={clsx(
                      tone.stroke,
                      "transition-opacity duration-150",
                      isActive ? "opacity-100" : "opacity-35"
                    )}
                  />
                );
              })}

              <circle cx={hx} cy={hy} r={HUB_R} className={clsx(tone.fill, "opacity-12")} />
              <circle
                cx={hx}
                cy={hy}
                r={HUB_R}
                fill="none"
                strokeWidth={1}
                className={tone.stroke}
              />
              <text
                x={hx}
                y={hy + 4}
                textAnchor="middle"
                fontSize={11}
                fontWeight={500}
                className={tone.fill}
              >
                {hubLabel}
              </text>

              {nodes.map((n) => {
                const isActive = hovered?.label === n.label;
                return (
                  <g
                    key={n.label}
                    onMouseEnter={() => setHovered({ label: n.label, hub: hubLabel })}
                    onMouseLeave={() => setHovered(null)}
                  >
                    <rect
                      x={n.x}
                      y={n.y}
                      width={NODE_W}
                      height={NODE_H}
                      rx={NODE_R}
                      className="fill-card"
                    />
                    <rect
                      x={n.x}
                      y={n.y}
                      width={NODE_W}
                      height={NODE_H}
                      rx={NODE_R}
                      strokeWidth={1}
                      className={clsx(
                        tone.fill,
                        tone.stroke,
                        "transition-[fill-opacity,stroke-opacity] duration-150",
                        isActive
                          ? "[fill-opacity:0.18] [stroke-opacity:1]"
                          : "[fill-opacity:0.08] [stroke-opacity:0.45]"
                      )}
                    />
                    <text
                      x={n.x + NODE_W / 2}
                      y={n.y + 14.5}
                      textAnchor="middle"
                      fontSize={9}
                      className={clsx(
                        "transition-colors duration-150",
                        isActive ? "fill-foreground" : "fill-muted-foreground"
                      )}
                    >
                      {n.label}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>

      <p className="pb-4 text-center font-mono text-xs text-faint" aria-live="polite">
        {hovered ? `${hovered.label} · ${hovered.hub}` : "Hover a technology"}
      </p>
    </div>
  );
}

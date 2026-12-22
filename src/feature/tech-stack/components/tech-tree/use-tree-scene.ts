import { type RefObject, useEffect, useRef } from "react";

import { Point, treeEdges, treeNodes } from "../../util/tree-layout";

const DEG = Math.PI / 180;
/** Camera height: how far it looks down on the tree. */
const PITCH = 16 * DEG;
/** Camera distance, relative to the larger of the tree's radius and height. */
const DISTANCE = 4.2;
/** How far the tree turns while its stage crosses the screen, and how far it leans to the cursor. */
const SCROLL_TURN = 70 * DEG;
const POINTER_TURN = 8 * DEG;
const POINTER_PITCH = 4 * DEG;
const DRAG_THRESHOLD_PX = 5;
const COMPACT_WIDTH = 560;
/** Labels further back than this shrink to dots, from -1 (back) to 1 (front). */
const FAR_DEPTH = { compact: 0.1, wide: -0.3 };
/** After a click the tree turns, so the cursor has to travel this far before hovering picks again. */
const HOVER_RESUME_PX = 40;
const FRAME_MS = 1000 / 60;

const positions = new Map(treeNodes.map(({ label, position }) => [label, position]));
const BASE: Point = { x: 0, y: 0, z: 0 };
const TICKS = Array.from({ length: 48 }, (_, index) => (index / 48) * 2 * Math.PI);

/** The turn that brings a node to the front, taking the short way round from `from`. */
function turnTo(angle: number, from: number) {
  const turn = 2 * Math.PI;
  const delta = (((-angle - from) % turn) + turn) % turn;
  return from + (delta > Math.PI ? delta - turn : delta);
}

/**
 * Draws the tree in 3D. React renders the labels and branches once; this projects them and
 * writes positions straight to the DOM, only while something moves. Labels are placed, not
 * rotated, so their text stays level and sharp at every angle.
 *
 * Reduced motion keeps dragging and picking, but nothing turns on its own.
 */
export function useTreeScene(stageRef: RefObject<HTMLDivElement | null>, initialLabel: string) {
  const bringToFrontRef = useRef<(label: string) => void>(() => {});
  const wasDraggedRef = useRef(false);
  const canHoverRef = useRef(true);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const labels = new Map(
      [...stage.querySelectorAll<HTMLElement>("[data-node]")].map((el) => [el.dataset.node, el])
    );
    const branches = treeEdges.map(({ id, from, to }) => ({
      paths: stage.querySelectorAll<SVGPathElement>(`[data-edge="${id}"]`),
      from: from ? positions.get(from)! : BASE,
      to: positions.get(to)!,
    }));
    const ring = stage.querySelector<SVGPathElement>("[data-ring]");

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const initialAngle = treeNodes.find(({ label }) => label === initialLabel)?.angle ?? 0;

    // `turn` is what the visitor set; scroll and cursor add to it without overwriting it.
    const target = { turn: -initialAngle, scroll: 0, x: 0, y: 0 };
    const current = { ...target };
    let size = { width: stage.clientWidth, height: stage.clientHeight };
    let frame = 0;
    let last = 0;

    const draw = () => {
      const { width, height } = size;
      const isCompact = width < COMPACT_WIDTH;
      const radius = Math.min(width * (isCompact ? 0.31 : 0.38), 340);
      const treeHeight = height * 0.72;
      const distance = DISTANCE * Math.max(radius, treeHeight);
      const yaw = current.turn + current.scroll + current.x * POINTER_TURN;
      const pitch = PITCH + current.y * POINTER_PITCH;
      const [sinYaw, cosYaw] = [Math.sin(yaw), Math.cos(yaw)];
      const [sinPitch, cosPitch] = [Math.sin(pitch), Math.cos(pitch)];

      const project = (x: number, y: number, z: number) => {
        const turnedX = (x * cosYaw + z * sinYaw) * radius;
        const turnedZ = (z * cosYaw - x * sinYaw) * radius;
        const up = y * treeHeight;
        const near = turnedZ * cosPitch + up * sinPitch;
        const scale = distance / (distance - near);
        return {
          x: width / 2 + turnedX * scale,
          y: height * 0.84 - (up * cosPitch - turnedZ * sinPitch) * scale,
          depth: turnedZ / radius,
          scale,
        };
      };
      const at = (x: number, y: number, z: number) => {
        const point = project(x, y, z);
        return `${point.x.toFixed(1)} ${point.y.toFixed(1)}`;
      };

      for (const { label, position } of treeNodes) {
        const el = labels.get(label);
        if (!el) continue;
        const { x, y, depth, scale } = project(position.x, position.y, position.z);
        el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%) scale(${(isCompact ? Math.min(scale, 1) : scale).toFixed(3)})`;
        el.style.opacity = (0.8 + 0.2 * depth).toFixed(2);
        el.style.zIndex = String(Math.round((depth + 1) * 50));
        el.toggleAttribute("data-far", depth < (isCompact ? FAR_DEPTH.compact : FAR_DEPTH.wide));
      }

      for (const { paths, from, to } of branches) {
        const rise = to.y - from.y;
        // Leaves the parent upwards and bends out toward the child, like a branch.
        const d = `M${at(from.x, from.y, from.z)} C${at(from.x, from.y + rise * 0.6, from.z)} ${at(to.x, to.y - rise * 0.4, to.z)} ${at(to.x, to.y, to.z)}`;
        paths.forEach((path) => path.setAttribute("d", d));
      }

      ring?.setAttribute(
        "d",
        TICKS.map((angle, index) => {
          const inner = index % 4 ? 0.97 : 0.9;
          const [x, z] = [Math.sin(angle), Math.cos(angle)];
          return `M${at(x * inner, 0, z * inner)} L${at(x, 0, z)}`;
        }).join("")
      );
    };

    const tick = (now: number) => {
      // Same easing as the access pass: 10% of the gap per 60 Hz frame at any refresh rate.
      const dt = last ? Math.min(now - last, 64) : FRAME_MS;
      last = now;
      const k = reducedMotion ? 1 : 1 - 0.9 ** (dt / FRAME_MS);
      let isMoving = false;
      for (const key of ["turn", "scroll", "x", "y"] as const) {
        const gap = target[key] - current[key];
        current[key] += gap * k;
        if (Math.abs(gap) > 0.0005) isMoving = true;
      }
      draw();
      frame = isMoving ? requestAnimationFrame(tick) : 0;
      if (!isMoving) last = 0;
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    bringToFrontRef.current = (label) => {
      const node = treeNodes.find((item) => item.label === label);
      if (!node) return;
      target.turn = turnTo(node.angle, target.turn + target.scroll) - target.scroll;
      request();
    };

    const onScroll = () => {
      const rect = stage.getBoundingClientRect();
      const progress = (rect.top + rect.height / 2) / window.innerHeight - 0.5;
      target.scroll = Math.max(-1, Math.min(1, progress)) * SCROLL_TURN;
      request();
    };

    let clickedAt: { x: number; y: number } | null = null;
    const onClick = (event: MouseEvent) => {
      clickedAt = { x: event.clientX, y: event.clientY };
      canHoverRef.current = false;
    };

    let drag: { id: number; x: number; turn: number } | null = null;
    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      wasDraggedRef.current = false;
      drag = { id: event.pointerId, x: event.clientX, turn: target.turn };
    };
    const onPointerMove = (event: PointerEvent) => {
      if (
        clickedAt &&
        Math.hypot(event.clientX - clickedAt.x, event.clientY - clickedAt.y) > HOVER_RESUME_PX
      ) {
        clickedAt = null;
        canHoverRef.current = true;
      }
      if (drag?.id === event.pointerId) {
        const distance = event.clientX - drag.x;
        if (!wasDraggedRef.current && Math.abs(distance) < DRAG_THRESHOLD_PX) return;
        // Captured only once it is a drag, so a plain click still reaches its label.
        if (!wasDraggedRef.current) stage.setPointerCapture(event.pointerId);
        wasDraggedRef.current = true;
        target.turn = drag.turn + (distance / size.width) * Math.PI;
        request();
      } else if (finePointer && !reducedMotion) {
        const rect = stage.getBoundingClientRect();
        target.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        target.y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
        request();
      }
    };
    const onPointerEnd = () => {
      drag = null;
    };
    const onPointerLeave = () => {
      target.x = 0;
      target.y = 0;
      request();
    };

    stage.addEventListener("click", onClick);
    stage.addEventListener("pointerdown", onPointerDown);
    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerup", onPointerEnd);
    stage.addEventListener("pointercancel", onPointerEnd);
    stage.addEventListener("pointerleave", onPointerLeave);

    const resizeObserver = new ResizeObserver(() => {
      size = { width: stage.clientWidth, height: stage.clientHeight };
      draw();
    });
    resizeObserver.observe(stage);

    const visibility = new IntersectionObserver(([entry]) => {
      window.removeEventListener("scroll", onScroll);
      if (entry.isIntersecting && !reducedMotion) {
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
      }
    });
    visibility.observe(stage);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      window.removeEventListener("scroll", onScroll);
      stage.removeEventListener("click", onClick);
      stage.removeEventListener("pointerdown", onPointerDown);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerup", onPointerEnd);
      stage.removeEventListener("pointercancel", onPointerEnd);
      stage.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [stageRef, initialLabel]);

  return { bringToFrontRef, wasDraggedRef, canHoverRef };
}

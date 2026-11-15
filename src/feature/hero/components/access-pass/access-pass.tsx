"use client";

import { useEffect, useRef } from "react";

import { FactSheet } from "../fact-sheet/fact-sheet";
import { VerificationCode } from "./verification-code";

const clamp = (value: number) => Math.max(-1, Math.min(1, value));

/** A steel contact chip drawn in code, so the card reads as a pass at a glance. */
function Chip() {
  return (
    <span aria-hidden="true" className="pass-chip relative block h-8 w-10 rounded-md">
      <span className="absolute inset-x-0 top-1/3" />
      <span className="absolute inset-x-0 top-2/3" />
      <span className="absolute inset-y-0 left-1/2" />
    </span>
  );
}

/** Fine interlaced waves, like the security print on a real pass. Computed once. */
const guilloche = Array.from({ length: 18 }, (_, line) => {
  const points = Array.from({ length: 41 }, (_, step) => {
    const x = step * 12;
    const y = 40 + line * 14 + Math.sin(x / 38 + line * 0.42) * 22;
    return `${x},${y.toFixed(1)}`;
  });
  return `M${points.join(" L")}`;
});

function SecurityPrint() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 480 320"
      preserveAspectRatio="none"
      className="absolute inset-x-0 bottom-0 h-3/4 w-full"
    >
      {guilloche.map((d, index) => (
        <path
          key={index}
          d={d}
          fill="none"
          stroke="white"
          strokeOpacity={0.07}
          strokeWidth={0.75}
        />
      ))}
    </svg>
  );
}

/**
 * The hero's one moment: the fact sheet set on a cobalt access pass in 3D space.
 *
 * It turns in once on load and rests at a slight angle toward the text. With a fine
 * pointer it leans up to 6° toward the cursor and a soft light slides across the
 * face. JS only writes two numbers (`--pass-x`, `--pass-y`, each -1 to 1); the
 * transforms live in globals.css. All content sits on one plane just above the
 * face, so its edges stay aligned at any angle.
 *
 * Touch screens and reduced motion get the resting pose with no tracking.
 */
export function AccessPass() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const tilt = tiltRef.current;
    if (!stage || !tilt) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;

    const tick = () => {
      current.x += (target.x - current.x) * 0.1;
      current.y += (target.y - current.y) * 0.1;
      tilt.style.setProperty("--pass-x", current.x.toFixed(4));
      tilt.style.setProperty("--pass-y", current.y.toFixed(4));

      const settled =
        Math.abs(target.x - current.x) < 0.001 && Math.abs(target.y - current.y) < 0.001;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };

    const request = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      target.x = clamp((event.clientX - (rect.left + rect.width / 2)) / (window.innerWidth / 2));
      target.y = clamp((event.clientY - (rect.top + rect.height / 2)) / (window.innerHeight / 2));
      request();
    };

    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      request();
    };

    // Only track while the hero is on screen.
    let listening = false;
    const listen = (on: boolean) => {
      if (on === listening) return;
      listening = on;
      const method = on ? "addEventListener" : "removeEventListener";
      window[method]("pointermove", onMove as EventListener);
      document.documentElement[method]("pointerleave", onLeave);
      if (!on) onLeave();
    };

    const observer = new IntersectionObserver(([entry]) => listen(entry.isIntersecting));
    observer.observe(stage);

    return () => {
      observer.disconnect();
      listen(false);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    // Opacity lives outside the 3D chain: an element below 1 opacity flattens its children.
    <div className="animate-pass-fade">
      <div ref={stageRef} className="mx-auto w-full max-w-[420px] [perspective:1200px]">
        <div className="animate-pass-turn transform-3d">
          <div ref={tiltRef} className="pass-tilt relative transform-3d">
            <div aria-hidden="true" className="pass-face absolute inset-0 rounded-2xl">
              <SecurityPrint />
              <div className="pass-light absolute -inset-1/2" />
            </div>

            <div className="pass-ink relative [transform:translateZ(12px)] p-6">
              <div className="flex items-center justify-between">
                <Chip />
                <span className="font-mono text-xs text-faint">hofmannandreas.com</span>
              </div>

              <div className="mt-6">
                <FactSheet />
              </div>

              <div className="mt-6 border-t border-border pt-5">
                <VerificationCode />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

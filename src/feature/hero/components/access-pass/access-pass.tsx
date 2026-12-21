"use client";

import clsx from "clsx";
import { type RefObject, useEffect, useRef, useState } from "react";

import { FactSheet } from "../fact-sheet/fact-sheet";
import { VerificationCode } from "./verification-code";

const clamp = (value: number) => Math.max(-1, Math.min(1, value));

/** One 60 Hz frame. The tilt is tuned per 60 Hz frame and scaled to the real frame time. */
const FRAME_MS = 1000 / 60;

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
 * True on 1x screens, where the pass is supersampled (see `.pass-supersample` in
 * globals.css). While it is, the pass's height is mirrored into `--pass-h` on the
 * stage, because the pass itself sits out of flow. Follows the window between screens.
 */
function useSupersample(
  stageRef: RefObject<HTMLDivElement | null>,
  turnRef: RefObject<HTMLDivElement | null>
) {
  const [supersample, setSupersample] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(max-resolution: 1.49dppx)");
    const update = () => setSupersample(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    const turn = turnRef.current;
    if (!supersample || !stage || !turn) return;

    // Sizes come in the pass's own zoomed pixels, which match its on-screen size.
    const observer = new ResizeObserver(([entry]) => {
      stage.style.setProperty("--pass-h", `${entry.borderBoxSize[0].blockSize}px`);
    });
    observer.observe(turn);
    return () => observer.disconnect();
  }, [supersample, stageRef, turnRef]);

  return supersample;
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
  const turnRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const supersample = useSupersample(stageRef, turnRef);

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
    let last = 0;

    const tick = (now: number) => {
      // Close 10% of the gap per 60 Hz frame, whatever the display's refresh rate.
      // A stall (tab switch) counts as at most ~4 frames, so the pass never jumps.
      const dt = last ? Math.min(now - last, 64) : FRAME_MS;
      last = now;
      const k = 1 - 0.9 ** (dt / FRAME_MS);

      current.x += (target.x - current.x) * k;
      current.y += (target.y - current.y) * k;
      tilt.style.setProperty("--pass-x", current.x.toFixed(4));
      tilt.style.setProperty("--pass-y", current.y.toFixed(4));

      const settled =
        Math.abs(target.x - current.x) < 0.001 && Math.abs(target.y - current.y) < 0.001;
      if (settled) {
        frame = 0;
        last = 0;
      } else {
        frame = requestAnimationFrame(tick);
      }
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
      <div
        ref={stageRef}
        className={clsx(
          "mx-auto w-full max-w-105 perspective-distant",
          supersample && "pass-supersample"
        )}
      >
        <div ref={turnRef} className="pass-turn animate-pass-turn transform-3d">
          <div ref={tiltRef} className="pass-tilt relative transform-3d">
            <div aria-hidden="true" className="pass-face absolute inset-0 rounded-2xl">
              <SecurityPrint />
              <div className="pass-light absolute -inset-1/2" />
            </div>

            <div className="pass-ink relative transform-[translateZ(12px)] p-6">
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

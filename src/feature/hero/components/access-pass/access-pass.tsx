"use client";

import clsx from "clsx";
import { type RefObject, useEffect, useRef, useState } from "react";

import { Chip } from "@/components/pass/chip";
import { SecurityPrint } from "@/components/pass/security-print";
import { usePassTilt } from "@/components/pass/use-pass-tilt";

import { FactSheet } from "../fact-sheet/fact-sheet";
import { VerificationCode } from "./verification-code";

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
 * Scrolling on lays it down at the angle of the About section's plates, so it reads as
 * the top of that stack.
 *
 * Touch screens and reduced motion get the resting pose with no tracking.
 */
export function AccessPass() {
  const stageRef = useRef<HTMLDivElement>(null);
  const turnRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const supersample = useSupersample(stageRef, turnRef);

  usePassTilt(stageRef, tiltRef);

  return (
    // Opacity lives outside the 3D chain: an element below 1 opacity flattens its children.
    <div className="animate-pass-fade">
      <div
        ref={stageRef}
        className={clsx(
          "pass-stage mx-auto w-full max-w-105 perspective-distant",
          supersample && "pass-supersample"
        )}
      >
        <div ref={turnRef} className="pass-turn animate-pass-turn transform-3d">
          <div className="pass-lay transform-3d">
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
    </div>
  );
}

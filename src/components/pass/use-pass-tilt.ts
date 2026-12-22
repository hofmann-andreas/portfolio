import { type RefObject, useEffect } from "react";

const clamp = (value: number) => Math.max(-1, Math.min(1, value));

/** One 60 Hz frame. The tilt is tuned per 60 Hz frame and scaled to the real frame time. */
const FRAME_MS = 1000 / 60;

/**
 * Leans a pass up to 6° toward the cursor while `stageRef` is on screen. Writes only
 * `--pass-x` and `--pass-y` (-1 to 1) on `tiltRef`; the transforms live in globals.css.
 * Touch screens and reduced motion get no tracking.
 */
export function usePassTilt(
  stageRef: RefObject<HTMLElement | null>,
  tiltRef: RefObject<HTMLElement | null>,
  isActive = true
) {
  useEffect(() => {
    const stage = stageRef.current;
    const tilt = tiltRef.current;
    if (!isActive || !stage || !tilt) return;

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

    // Only track while the pass is on screen.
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
      // Eases back to rest on its own; the loop stops once settled.
      listen(false);
    };
  }, [stageRef, tiltRef, isActive]);
}

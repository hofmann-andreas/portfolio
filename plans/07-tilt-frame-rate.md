# 07 — Make the access-pass tilt smoothing frame-rate independent

- **Status**: TODO
- **Commit**: 07be076 (plus the uncommitted mobile-native working-tree changes present when this plan was written; the excerpts below are the working-tree code)
- **Severity**: LOW (user-requested)
- **Category**: Physicality / Performance (per-frame lerp on a variable refresh rate)
- **Estimated scope**: 1 file, about 10 lines
- **Skill for the implementer**: `apple-design` (pointer-following motion that stays
  continuous and display-synced). Load it before editing.

## Problem

```tsx
// src/feature/hero/components/access-pass/access-pass.tsx:77-94 (current)
const target = { x: 0, y: 0 };
const current = { x: 0, y: 0 };
let frame = 0;

const tick = () => {
  current.x += (target.x - current.x) * 0.1;
  current.y += (target.y - current.y) * 0.1;
  tilt.style.setProperty("--pass-x", current.x.toFixed(4));
  tilt.style.setProperty("--pass-y", current.y.toFixed(4));

  const settled = Math.abs(target.x - current.x) < 0.001 && Math.abs(target.y - current.y) < 0.001;
  frame = settled ? 0 : requestAnimationFrame(tick);
};

const request = () => {
  if (!frame) frame = requestAnimationFrame(tick);
};
```

The smoothing closes 10% of the remaining gap _per frame_. `requestAnimationFrame` runs
at the display's refresh rate, so on a 120Hz display (ProMotion MacBooks, many external
monitors) the pass follows the pointer, and settles, twice as fast as on 60Hz. At
144Hz it's 2.4× as fast. The same code feels different depending on the screen.

Deliberate design to keep (`access-pass.tsx:56-62`): "JS only writes two numbers
(`--pass-x`, `--pass-y`, each -1 to 1); the transforms live in globals.css", plus the
fine-pointer and reduced-motion gate at lines 73-75 and the on-screen-only listening at
lines 109-121.

## Target

Exponential smoothing scaled by the real frame time, tuned so 60Hz behaves exactly as
today:

```
k = 1 − 0.9^(dt / 16.667ms)
```

- At 60Hz (dt ≈ 16.667ms), `k = 0.1`, the same as now.
- At 120Hz (dt ≈ 8.333ms), `k ≈ 0.0513` per frame. Two frames compound to
  `1 − 0.9487² = 0.1`, so the pass covers the same distance per unit of time.
- `dt` comes from the rAF timestamp argument, clamped to at most 64ms. After a stall
  (tab switch, long task) one step can never jump more than `1 − 0.9^(64/16.667) ≈ 0.33`
  of the gap.
- When the loop restarts from idle (`frame === 0`), there's no previous timestamp. The
  first frame uses one 60Hz step (`dt = 16.667ms`) and doesn't measure from a stale
  timestamp. The last timestamp is reset whenever the loop settles.
- The settle threshold (`< 0.001` on both axes), the `toFixed(4)` writes, the gates and
  the two-custom-property design stay unchanged.

`apple-design` framing: `requestAnimationFrame` is the display-synced clock, and motion
driven by it should depend on elapsed time, not on the frame count. This stays a
critically damped follow (no overshoot), which is right for a pointer-follow without
momentum. No spring library is needed.

## Repo conventions to follow

- Module-level constants in SCREAMING_CASE or camelCase next to their use (`clamp` at
  `access-pass.tsx:8`, `SIZE`/`STROKE` at `src/components/back-to-top/back-to-top.tsx:9-12`).
- Short _why_ comments above non-obvious lines (as at `access-pass.tsx:109`, `:131`).

## Steps

1. In `src/feature/hero/components/access-pass/access-pass.tsx`, below the `clamp`
   constant (line 8), add:

   ```ts
   /** One 60 Hz frame. The tilt is tuned per 60 Hz frame and scaled to the real frame time. */
   const FRAME_MS = 1000 / 60;
   ```

2. Replace lines 79-90 (from `let frame = 0;` through the end of `tick`) with:

   ```ts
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
   ```

3. Leave `request`, `onMove`, `onLeave`, `listen`, the observer and the cleanup (lines
   92-127) unchanged. `request()` only schedules when `frame === 0`, and `last` is
   already 0 at that point because the loop settled or never ran.

## Boundaries

- Do NOT change globals.css (`.pass-tilt`, `.pass-light`) or the ±6° range.
- Do NOT replace the custom-property approach with direct `transform` writes. The
  comment at lines 57-59 documents it as deliberate, and the audit item about it was
  deferred until it's measured.
- Do NOT add a spring library, velocity tracking or overshoot.
- Do NOT touch the reduced-motion or fine-pointer gate.
- If a line doesn't match the excerpt (drift), STOP and report instead of improvising.

## Verification

- **Mechanical**: `pnpm lint` (exit 0) and `pnpm build` (succeeds).
- **Numeric check** (no UI needed): in a console, `1 - 0.9 ** 1` is `0.1`, and
  `1 - (0.9 ** 0.5) ** 2` is `0.1` up to float rounding (two 120Hz steps equal one 60Hz step).
- **Feel check** (desktop with a mouse or trackpad; needs real hardware for refresh
  rates):
  - On a 60Hz display, move the pointer across the hero: the lean and the light slide
    feel the same as before the change.
  - On a 120Hz display (or Chrome DevTools > Rendering > frame rate, if available),
    the follow and the settle take the same wall-clock time as on 60Hz, and are no
    longer twice as quick.
  - Move the pointer, switch tabs for a few seconds, come back and move it: no jump.
  - Leave the pointer still: within about a second the loop stops (Performance panel
    shows no rAF callbacks), as before.
  - With `prefers-reduced-motion: reduce` or a touch device: no tracking, resting pose
    only (unchanged gate).
- **Done when**: `tick` uses the rAF timestamp with the clamped `dt`, 60Hz feel is
  unchanged, the loop still stops when settled, and lint and build pass.

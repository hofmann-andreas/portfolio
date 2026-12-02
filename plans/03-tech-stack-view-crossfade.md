# 03 — Crossfade the tech-stack List/Graph swap instead of remounting with a keyframe

- **Status**: TODO
- **Commit**: 07be076 (plus the uncommitted mobile-native working-tree changes present when this plan was written; the excerpts below are the working-tree code)
- **Severity**: MEDIUM
- **Category**: Interruptibility (keyframe on a toggled view) / Cohesion
- **Estimated scope**: 1 file, about 15 lines
- **Skill for the implementer**: `choreograph` (view swap inside a container). Load it
  before editing; the timeline below is already worked out with it.

## Problem

The desktop view switch remounts the whole view on every click and plays the page
entrance keyframe on it:

```tsx
// src/feature/tech-stack/components/stack-section/tech-stack-section.tsx:59-66 (current)
{
  /* Mobile: always show list */
}
<div className="md:hidden">
  <SkillRail />
</div>;
{
  /* Desktop: toggle between list and graph */
}
<div key={view} className="hidden animate-rise-in md:block">
  {view === "rail" ? <SkillRail /> : <Constellation />}
</div>;
```

- `key={view}` throws the old view away in one frame (no exit), and the new one plays
  `rise-in` (400ms, 8px rise, `src/app/globals.css:122`) from zero. Clicking List/Graph
  quickly restarts the keyframe from zero each time instead of reversing from where
  it is.
- On first scroll-in, the section's `FadeIn` (`src/components/section/section.tsx:21`)
  and this `animate-rise-in` both run: two entrances on one container.

Measured on the running dev server at a 1440px-wide viewport: the List view is 340px
tall and the Graph view is 653px tall.

## Target

Both views stay mounted in the desktop container. The active view is in the normal
flow and sets the container's height. The inactive view is taken out of the flow
(`absolute`, pinned to the top), faded to 0, hidden from hit-testing, focus and the
accessibility tree. Switching swaps the classes, so the two views crossfade in place.
CSS transitions retarget mid-flight, so fast clicking reverses smoothly.

Timeline (choreograph format):

| Element                  | Role        | Starts | Duration | Motion                              | Relationship                       |
| ------------------------ | ----------- | ------ | -------- | ----------------------------------- | ---------------------------------- |
| Incoming view            | Lead        | 0ms    | 200ms    | opacity 0 → 1, `ease-out`           | Together with outgoing (crossfade) |
| Outgoing view            | Support     | 0ms    | 150ms    | opacity 1 → 0, `ease-out`           | Together; leaves the flow at 0ms   |
| Desktop container height | Static      | —      | —        | snaps to the incoming view's height | —                                  |
| List/Graph toggle        | Static here | —      | —        | press feedback comes from plan 06   | —                                  |

What doesn't move, and why:

- **No 8px rise.** This is a view switch that can be clicked repeatedly, not an
  entrance. Opacity alone reads as "same place, other view", and the section's
  `FadeIn` stays the one entrance.
- **The container height is not animated.** It snaps, as it does today. Animating it
  would need JS measuring (the views are 340px and 653px) for a control that's used a
  few times per visit. See the trade-off below.

Values: 200ms enter, 150ms exit (exits are shorter), `ease-out` =
`cubic-bezier(0.22, 1, 0.36, 1)` (`src/app/globals.css:36`), the repo's only curve.
`transition-[opacity,visibility]`: `visibility` switches to `visible` at the start of an
enter and to `hidden` at the end of an exit, so the fading view stays visible while it
fades. Reduced motion: `motion-reduce:transition-none`, so the swap is instant, the
same as today (where `globals.css:131` sets `animation: none`).

### Change from the requested approach (and why)

The orchestrator asked for both views stacked in one grid cell (`[grid-area:1/1]`). A
grid cell is as tall as its tallest child, so the default List view would always sit
in a 653px box with about 313px of empty space under it (measured: 340px vs 653px).
The `choreograph` rule for view swaps says the outgoing view stops taking up space
immediately ("popLayout"), so this plan takes the inactive view out of the flow with
`absolute inset-x-0 top-0` instead. The cost is that the height still snaps at the
moment of the switch. When going Graph → List, the outgoing 653px graph would hang
below the new 340px container for its 150ms fade. `overflow-clip` on the container
clips it to the container, so it never paints over the Projects section below. Whether
the clipped edge is visible in that 150ms is a feel question (see Verification).

## Repo conventions to follow

- `clsx` for conditional classes, as at `tech-stack-section.tsx:28-33`.
- 150–200ms `ease-out` for small UI state changes, e.g.
  `src/components/theme-toggle/theme-toggle.tsx:26`.
- React 19 typings accept a boolean `inert` prop (`node_modules/@types/react/index.d.ts`,
  `inert?: boolean | undefined`).
- Keep the mobile branch exactly as it is: `md:hidden` list at lines 60-62.

## Steps

1. In `src/feature/tech-stack/components/stack-section/tech-stack-section.tsx`, add this
   helper above `export function TechStackSection()` (after the `total` constant at
   line 43):

   ```tsx
   /** The shown view sets the height; the other leaves the flow and fades out on top of it. */
   function viewClasses(isActive: boolean) {
     return clsx(
       "transition-[opacity,visibility] ease-out motion-reduce:transition-none",
       isActive
         ? "opacity-100 duration-200"
         : "pointer-events-none invisible absolute inset-x-0 top-0 opacity-0 duration-150"
     );
   }
   ```

2. Replace lines 63-66 (the comment and the keyed desktop `div`) with:

   ```tsx
   {
     /* Desktop: list and graph stay mounted and crossfade in place */
   }
   <div className="relative hidden overflow-clip md:block">
     <div inert={view !== "rail"} className={viewClasses(view === "rail")}>
       <SkillRail />
     </div>
     <div inert={view !== "constellation"} className={viewClasses(view === "constellation")}>
       <Constellation />
     </div>
   </div>;
   ```

   `key={view}` and `animate-rise-in` are gone. Lines 59-62 (mobile list) are untouched.

3. Leave `ViewToggle` (lines 20-41) alone in this plan. Plan 06 edits its button
   classes at line 29.

## Boundaries

- Do NOT touch `SkillRail` or `Constellation`. `Constellation` keeps its own hover
  state (`constellation.tsx:30`). It now stays mounted while inactive. That's safe
  because the toggle sits in the section header, so the pointer has already left the
  graph (firing `onMouseLeave`, `constellation.tsx:93`) by the time the user clicks
  List. The inactive copy is `inert` and `pointer-events-none`, so it can't pick up a
  new hover.
- Do NOT add a height animation, a rise, a scale or a blur.
- Do NOT change the mobile path (`md:hidden` list).
- Do NOT add new tokens or keyframes. `rise-in` stays in globals.css because other
  components use it.
- If a line doesn't match the excerpt (drift), STOP and report instead of improvising.

## Verification

- **Mechanical**: `pnpm lint` (exit 0) and `pnpm build` (succeeds).
- **Accessibility / DOM**: in DevTools > Elements on a ≥768px viewport, the inactive
  wrapper has the `inert` attribute and computed `visibility: hidden`. In the
  Accessibility pane, its subtree (including the graph's `role="img"` SVG and the
  `aria-live` caption at `constellation.tsx:139`) is not in the tree. Tab through the
  section: focus never lands inside the hidden view.
- **Mobile**: at <768px the desktop container is `display: none` (`hidden md:block`) and
  only the mobile list shows, as before.
- **Feel check**:
  - Click Graph, then List: the views crossfade in place over about 200ms with no rise
    and no blank frame.
  - Click List/Graph quickly 5–6 times: the fade reverses from wherever it is and never
    restarts from 0.
  - At 10% speed (Animations panel), Graph → List: the outgoing graph is clipped at the
    new container's bottom edge while it fades out and never paints over the Projects
    heading below. Judge whether that clipped edge is noticeable at full speed. If it is,
    report it to the reviewer rather than adding a height animation.
  - Hover graph nodes after switching back to Graph: highlighting works, and no node is
    stuck highlighted from before.
  - Scroll the section into view fresh (reload above it): only the section's `FadeIn`
    entrance plays; the view itself doesn't rise a second time.
  - With `prefers-reduced-motion: reduce`, switching is instant.
- **Done when**: no `key={view}` or `animate-rise-in` in `tech-stack-section.tsx`, both
  views are mounted on desktop with only the active one visible and in the
  accessibility tree, and lint and build pass.

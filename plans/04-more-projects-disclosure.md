# 04 — Make the "more projects" disclosure an interruptible height + opacity transition

- **Status**: TODO
- **Commit**: 07be076 (plus the uncommitted mobile-native working-tree changes present when this plan was written; the excerpts below are the working-tree code)
- **Severity**: MEDIUM
- **Category**: Interruptibility / Physicality (disclosure that pops and snaps)
- **Estimated scope**: 1 file, about 15 lines
- **Skill for the implementer**: `choreograph` (panel height and its content move as one
  object). Load it before editing; the timeline below is already worked out with it.

## Problem

```tsx
// src/feature/projects/components/more-projects/more-projects.tsx:18-38 (current)
return (
  <>
    <div id={id} hidden={!isOpen} className="animate-rise-in">
      {children}
    </div>
    <div>
      <Button
        variant="secondary"
        aria-expanded={isOpen}
        aria-controls={id}
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? "Show fewer projects" : `Show ${count} more projects`}
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-150 ease-out ${isOpen ? "rotate-180" : ""}`}
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </Button>
    </div>
  </>
);
```

- Opening: `hidden` → `display: block` replays `rise-in` (400ms opacity + 8px,
  `src/app/globals.css:122`). The content is full height from the first frame, so the
  button and everything below jumps 756px at once (measured at 1440px wide with the 2
  extra projects) while the content fades.
- Closing: `hidden` removes it in one frame. No motion.
- Clicking again mid-open restarts nothing and reverses nothing: the keyframe can't be
  interrupted.

Parent layout that the fix must keep:
`src/feature/projects/components/projects-section/projects-section.tsx:12` wraps the
highlighted rows and this component in `flex flex-col gap-8`. Today the closed `hidden`
element is `display: none`, so it takes no gap.

## Target

The controlled element is always displayed as a one-row grid whose row transitions
between `0fr` (closed) and `1fr` (open), together with opacity. The content lives in a
`min-h-0 overflow-hidden` child, so it is clipped to the animating row height. CSS
transitions retarget mid-flight, so a second click reverses from the current height.

| Element                                            | Role    | Starts | Duration          | Motion                       | Relationship                               |
| -------------------------------------------------- | ------- | ------ | ----------------- | ---------------------------- | ------------------------------------------ |
| Disclosure height (`grid-template-rows` 0fr ↔ 1fr) | Lead    | 0ms    | 250ms             | `ease-out`                   | Together with content opacity              |
| Disclosure content opacity 0 ↔ 1                   | Support | 0ms    | 250ms             | `ease-out`                   | Together (same object, same timing family) |
| Chevron rotate 0 ↔ 180°                            | Support | 0ms    | 150ms (unchanged) | `ease-out`                   | Together; already a transition             |
| Button and the content below                       | Static  | —      | —                 | carried by the height change | —                                          |

- Duration 250ms: the `choreograph` resizing-container recipe clamps such moves to
  0.15–0.27s, and the audit budget for dropdown-type UI is 150–250ms. 250ms is the top
  of the shared range and needs no new token (Tailwind v4 compiles `duration-250` to
  `transition-duration: 250ms`).
- Easing: `ease-out` = `cubic-bezier(0.22, 1, 0.36, 1)` (`src/app/globals.css:36`).
- Closed state: `invisible` (visibility hidden) plus `inert`, so the clipped content is
  out of the tab order and the accessibility tree. `visibility` is in the transition
  list, so it stays visible for the whole close and turns visible at the start of an
  open.
- Gap fix: a closed 0px grid item is still a flex item, so `gap-8` would apply on both
  sides of it and grow the gap between the last highlighted project and the button from
  32px to 64px. `-mt-8` on the grid cancels the gap above it, and an inner `pt-8` (inside
  the clipped area) restores the 32px when open. Checked on the running dev server by
  applying this structure in DevTools: closed gap 32px (64px without the fix), open gaps
  32px above the first extra project and 32px above the button. The padding has to sit
  on an element _inside_ the `overflow-hidden` child. Padding on the grid item itself
  can't collapse below its own size in a `0fr` row.
- Reduced motion: `motion-reduce:transition-none`, so it opens and closes instantly.

### Trade-off (recorded as requested)

The opportunity sweep argued that a 756px collapse can't fit a UI budget, and that a
fade-only reveal (no height animation) would be better. The orchestrator chose the
interruptible height transition, and this plan follows that choice. The cost: 756px in
250ms is fast movement, and `grid-template-rows` re-lays out the content every frame
(the audit's documented exception for accordions). The fade-only option stays open if
the feel check finds the collapse too fast or heavy.

SEO and markup: the extra projects stay in the DOM in both states, as they do today
with `hidden`. The `id` stays on the element that `aria-controls` points to, and
`aria-expanded` is unchanged.

## Repo conventions to follow

- `clsx` for conditional classes, e.g.
  `src/feature/tech-stack/components/stack-section/tech-stack-section.tsx:28-33`
  (`import clsx from "clsx";` is the import style).
- React 19 typings accept a boolean `inert` prop (`node_modules/@types/react/index.d.ts`,
  `inert?: boolean | undefined`).
- 150ms chevron rotation stays as is: `transition-transform` in Tailwind v4 covers the
  standalone `rotate` property (`transition-property:transform,translate,scale,rotate`
  in the compiled CSS).

## Steps

1. In `src/feature/projects/components/more-projects/more-projects.tsx`, add
   `import clsx from "clsx";` as the first import (simple-import-sort will place it).
2. Replace line 20-22:

   ```tsx
   <div id={id} hidden={!isOpen} className="animate-rise-in">
     {children}
   </div>
   ```

   with:

   ```tsx
   {
     /*
     Always laid out so the height can animate: a one-row grid that goes 0fr ↔ 1fr.
     -mt-8 cancels the parent's gap-8 while this is 0px tall; pt-8 inside restores it.
   */
   }
   <div
     id={id}
     inert={!isOpen}
     className={clsx(
       "-mt-8 grid transition-[grid-template-rows,opacity,visibility] duration-250 ease-out motion-reduce:transition-none",
       isOpen ? "grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
     )}
   >
     <div className="min-h-0 overflow-hidden">
       <div className="pt-8">{children}</div>
     </div>
   </div>;
   ```

3. Leave the button block (lines 23-37) unchanged.

## Boundaries

- Do NOT touch `projects-section.tsx` or `ProjectRow`.
- Do NOT keep `animate-rise-in` on the disclosure, and do NOT add a stagger to the
  project rows (one entrance per container).
- Do NOT measure heights in JS or add a motion library.
- Do NOT add tokens.
- If a line doesn't match the excerpt (drift), STOP and report instead of improvising.

## Verification

- **Mechanical**: `pnpm lint` (exit 0) and `pnpm build` (succeeds). In the built CSS,
  `grep -o '\.duration-250{[^}]*}' .next/static/chunks/*.css` prints a rule with
  `transition-duration:.25s` (or `250ms`).
- **Layout**: closed, the gap between the last highlighted project and the button is
  32px (DevTools ruler, or compare `getBoundingClientRect()`). Open, the extra projects
  sit 32px below the last highlighted one and 32px above the button.
- **Accessibility**: closed, Tab skips from the last highlighted project's links
  straight to the button. The Accessibility pane shows the controlled element's
  subtree as ignored. The button's `aria-expanded` flips and `aria-controls` matches
  the grid's `id`.
- **Network**: closed on page load, check whether the extra projects' images load
  (Network panel, filter Img). Before this change they couldn't (`display: none`). If
  they now load eagerly, report it to the reviewer. It's a bandwidth trade-off, not a
  motion bug.
- **Feel check**:
  - Click "Show 2 more projects": the area opens downward over 250ms while the content
    fades in. The button glides down instead of jumping.
  - Click "Show fewer projects": it closes the same way. No snap.
  - Click twice quickly: it reverses from the current height without a jump or restart.
  - At 10% speed (Animations panel), the content is clipped at the growing edge, and
    nothing past the clip edge shows.
  - Judge whether 756px in 250ms feels too fast or heavy. If so, report it (fade-only
    is the fallback), and don't tune the value on your own.
  - With `prefers-reduced-motion: reduce`, it opens and closes instantly with correct
    spacing.
- **Done when**: no `hidden=` or `animate-rise-in` in `more-projects.tsx`, the
  disclosure animates both ways and reverses mid-flight, the gaps are 32px in both
  states, and lint and build pass.

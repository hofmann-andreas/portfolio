# 01 — Name `translate`/`scale` in transition lists so movement eases instead of snapping

- **Status**: TODO
- **Commit**: 07be076 (plus the uncommitted mobile-native working-tree changes present when this plan was written; the excerpts below are the working-tree code)
- **Severity**: HIGH
- **Category**: Easing & duration / Physicality & origin (Tailwind v4 property mismatch)
- **Estimated scope**: 4 files, about 5 class-string edits

## Problem

Tailwind v4 compiles `translate-*`, `scale-*` and `rotate-*` to the standalone CSS
properties `translate`, `scale` and `rotate`, not to `transform`. A transition list
that names `transform` therefore never animates them: the movement jumps to its end
value while only the other listed properties ease.

Proof from this repo's compiled CSS (`.next/static/chunks/*.css`, Tailwind 4.3.5):

```css
.translate-y-2{--tw-translate-y:calc(var(--spacing) * 2);translate:var(--tw-translate-x) var(--tw-translate-y)}
.active\:scale-\[0\.98\]:active{scale:.98}
.transition-\[opacity\,transform\]{transition-property:opacity,transform;...}
```

A browser check on the running dev server confirmed it: an element with
`transition-property: opacity, transform` that switches `translate-y-2` to
`translate-y-0` creates no CSS transition, and the same switch with
`opacity, translate` creates one `translate` transition.

The three affected places:

```tsx
// src/components/fade-in/fade-in.tsx:45-46 (current). Every page section uses this
// through src/components/section/section.tsx:21. The 8px rise snaps; only opacity fades.
"transition-[opacity,transform] duration-500 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none",
visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
```

```ts
// src/components/button/utils.ts:24 (current). The 0.98 press snaps in and out.
const solid =
  "inline-flex h-11 gap-2 rounded-lg px-5 text-sm font-medium whitespace-nowrap transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60";
```

```tsx
// src/components/back-to-top/back-to-top.tsx:55-56 (current). The 8px reveal rise snaps.
// The hover/press background also runs at 300ms, slower than every other hover in the
// app (150ms), there is no press feedback, and reduced motion keeps the 8px shift.
className={`group fixed right-6 bottom-6 z-50 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border bg-card transition-[opacity,transform,background-color] duration-300 ease-out hover:bg-raised focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:outline-none active:bg-raised md:right-8 md:bottom-8 ${
  visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
}`}
```

A related bug with the same root cause, found by the repo-wide sweep this plan asked for:

```tsx
// src/components/scroll-progress/scroll-progress.tsx:13 and :29 (current)
barRef.current.style.transform = `scaleX(${progress})`;
...
className="fixed inset-x-0 top-0 z-60 h-px origin-left scale-x-0 bg-foreground/40"
```

`scale-x-0` compiles to `.scale-x-0{--tw-scale-x:0%;scale:var(--tw-scale-x) var(--tw-scale-y)}`.
The standalone `scale: 0 1` multiplies with the inline `transform: scaleX(p)`, so the
bar is always 0px wide. Checked in the browser at half-page scroll: inline transform
`scaleX(0.190366)`, computed `scale: 0 1`, `getBoundingClientRect().width === 0`. The
scroll progress bar has never been visible since the Tailwind v4 move.

Sweep result for the rest of `src` (grep for `transform`, `translate-`, `scale-`,
`rotate-`): `src/feature/projects/components/more-projects/more-projects.tsx:32` uses
`transition-transform` with `rotate-180`. That is fine: Tailwind v4's
`transition-transform` compiles to `transition-property:transform,translate,scale,rotate`
(checked in the compiled CSS). `back-to-top.tsx:63` uses `-rotate-90` with no
transition, also fine. No other cases.

## Target

- `FadeIn`: `transition-[opacity,translate]`, everything else unchanged (500ms,
  `ease-out`, all `motion-reduce:` classes).
- `Button` solid: `transition-[background-color,border-color,color,scale]`,
  everything else unchanged (150ms, `ease-out`, `active:scale-[0.98]`).
- `BackToTop`: opacity and translate keep 300ms; background colour and the new press
  scale run at 150ms; all `ease-out`; press feedback `active:scale-[0.95]`; reduced
  motion drops the 8px shift but keeps the opacity fade:

  ```
  transition-[opacity,translate,scale,background-color] duration-[300ms,300ms,150ms,150ms] ease-out ... active:scale-[0.95] active:bg-raised motion-reduce:translate-y-0
  ```

  `duration-[...]` with a comma list maps by index onto `transition-property`
  (opacity 300ms, translate 300ms, scale 150ms, background-color 150ms).
  `ease-out` resolves to the existing token `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`
  (`src/app/globals.css:36`). Do not add new easing or duration tokens.

- `ScrollProgress`: the server-rendered start state stays "0 width" but via `transform`,
  so the inline `transform` written by JS replaces it instead of multiplying with it:
  replace `scale-x-0` with `transform-[scaleX(0)]`. No transition is added (the bar
  follows scroll 1:1, which is correct).

## Repo conventions to follow

- Tailwind utility classes inline in `className`; arbitrary values for anything
  without a utility (e.g. `transition-[opacity,transform]` today).
- Arbitrary `transform-[...]` is already used at
  `src/feature/hero/components/access-pass/access-pass.tsx:141`
  (`transform-[translateZ(12px)]`).
- 150ms `ease-out` for hovers and presses, e.g.
  `src/components/theme-toggle/theme-toggle.tsx:26` (`transition-colors duration-150 ease-out`).
- Keep the mobile-native classes already in the working tree (`active:bg-raised`,
  `group-active:text-foreground` on the arrow at `back-to-top.tsx:81`).

## Steps

1. `src/components/fade-in/fade-in.tsx:45`: replace `transition-[opacity,transform]`
   with `transition-[opacity,translate]`. Nothing else on the line changes.
2. `src/components/button/utils.ts:24`: replace
   `transition-[background-color,border-color,color,transform]` with
   `transition-[background-color,border-color,color,scale]`. Nothing else changes.
3. `src/components/back-to-top/back-to-top.tsx:55`: in the static part of the template
   string, replace `transition-[opacity,transform,background-color] duration-300 ease-out`
   with `transition-[opacity,translate,scale,background-color] duration-[300ms,300ms,150ms,150ms] ease-out`,
   add `active:scale-[0.95]` directly before the existing `active:bg-raised`, and add
   `motion-reduce:translate-y-0` directly before `md:right-8`. The resulting line:

   ```tsx
   className={`group fixed right-6 bottom-6 z-50 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border bg-card transition-[opacity,translate,scale,background-color] duration-[300ms,300ms,150ms,150ms] ease-out hover:bg-raised focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:outline-none active:scale-[0.95] active:bg-raised motion-reduce:translate-y-0 md:right-8 md:bottom-8 ${
   ```

   Leave line 56 (the `visible` ternary) and the arrow at line 81 unchanged.

4. `src/components/scroll-progress/scroll-progress.tsx:29`: replace `scale-x-0` with
   `transform-[scaleX(0)]`:

   ```tsx
   className = "fixed inset-x-0 top-0 z-60 h-px origin-left transform-[scaleX(0)] bg-foreground/40";
   ```

5. Let Prettier (prettier-plugin-tailwindcss) reorder the classes if it wants; class
   order does not matter here.

## Boundaries

- Do NOT touch `more-projects.tsx:32` (`transition-transform` already covers `rotate`).
- Do NOT change durations other than the back-to-top split described above.
- Do NOT add tokens to `src/app/globals.css`.
- Do NOT add a transition to the scroll progress bar.
- Do NOT add press scale to other components here; plan 06 does that.
- If a line doesn't match the excerpt (drift), STOP and report instead of improvising.

## Verification

- **Mechanical**: `pnpm lint` (expect exit 0, no warnings) and `pnpm build` (expect a
  successful build). Then grep the built CSS:
  `grep -oE '\.transition-\\\[opacity\\,translate\\\]\{[^}]*\}' .next/static/chunks/*.css`
  must print a rule with `transition-property:opacity,translate`, and
  `grep -oE 'transition-duration:[^;}]*,[^;}]*' .next/static/chunks/*.css` must show the
  back-to-top list (`.3s,.3s,.15s,.15s`, or `300ms,300ms,150ms,150ms` if not minified).
- **Feel check**:
  - Scroll down slowly: each section now rises 8px while it fades in, ending on the
    `ease-out` curve. Before the fix it faded in place.
  - Press and hold the primary and secondary buttons (e.g. "Send message"): they shrink
    to 0.98 over 150ms and return the same way on release instead of jumping.
  - Scroll past the first screen: the back-to-top button rises 8px into place over
    300ms; hover shows its background in 150ms; pressing shrinks it to 0.95.
  - Scroll the page: the 1px bar at the very top grows from left to right with scroll
    progress.
  - In DevTools, Animations panel at 10% speed, confirm `translate` and `scale` show up as
    CSS transitions for the elements above.
  - Toggle `prefers-reduced-motion: reduce` (Rendering panel): sections appear with no
    rise and no fade (unchanged `FadeIn` behaviour); back-to-top fades in with no rise.
- **Done when**: the four edits are in, lint and build pass, the grep checks print the
  rules, and the scroll progress bar is visible.

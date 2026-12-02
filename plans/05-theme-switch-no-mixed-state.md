# 05 — Switch the theme in one frame instead of 71 staggered colour tweens

- **Status**: TODO
- **Commit**: 07be076 (plus the uncommitted mobile-native working-tree changes present when this plan was written; the excerpts below are the working-tree code)
- **Severity**: MEDIUM
- **Category**: Cohesion (mixed half-light/half-dark state)
- **Estimated scope**: 1 file, about 12 lines

## Problem

```tsx
// src/components/theme-toggle/theme-toggle.tsx:8-20 (current, includes the mobile-native theme-color update)
const toggle = () => {
  const root = document.documentElement;
  const next = !root.classList.contains("dark");
  // Toggle only the theme class: <html> also carries the font variables.
  root.classList.toggle("dark", next);
  // The meta comes from the inline script in layout.tsx; keep the browser chrome in step.
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", next ? THEME_COLORS.dark : THEME_COLORS.light);
  try {
    localStorage.setItem("theme", next ? "dark" : "light");
  } catch {}
};
```

The `.dark` class swaps every colour token at once (`src/app/globals.css:39-58`), but
every element with a colour transition then tweens from the old palette: 150ms on most
links and buttons (`transition-colors duration-150`), 300ms on the back-to-top
background (`back-to-top.tsx:55`). Plain backgrounds and text without transitions flip
instantly. For a few hundred milliseconds the page is half light, half dark.

Measured on the running dev server: a plain `classList.toggle("dark")` started **71**
CSS transitions (`document.getAnimations()` filtered to `CSSTransition`). The same
toggle wrapped in the suppression below started **0**.

## Target

For the frame that swaps the theme, disable every transition, apply the new class and
`theme-color`, force a style flush so the new colours are computed with transitions
off, and re-enable transitions on the next animation frame. This is the same approach
as next-themes' `disableTransitionOnChange` option.

```ts
// target body of toggle()
const root = document.documentElement;
const next = !root.classList.contains("dark");

// Flip every colour in one frame. Without this, elements with colour transitions tween
// from the old palette while the rest of the page has already switched.
const freeze = document.createElement("style");
freeze.textContent =
  "*,*::before,*::after{transition:none!important}" +
  // Keep the autofill background hold from globals.css running, or it gets cancelled
  // and the browser's autofill tint shows through.
  "input:-webkit-autofill{transition:background-color 5000s ease-in-out 0s!important}";
document.head.appendChild(freeze);

// Toggle only the theme class: <html> also carries the font variables.
root.classList.toggle("dark", next);
// The meta comes from the inline script in layout.tsx; keep the browser chrome in step.
document
  .querySelector('meta[name="theme-color"]')
  ?.setAttribute("content", next ? THEME_COLORS.dark : THEME_COLORS.light);

// Reading a computed value applies the new colours now, while transitions are off.
window.getComputedStyle(document.body).getPropertyValue("opacity");
requestAnimationFrame(() => freeze.remove());

try {
  localStorage.setItem("theme", next ? "dark" : "light");
} catch {}
```

Why each piece:

- `transition:none!important` on `*`, `::before` and `::after`. Animations
  (`animate-*` keyframes) aren't affected, so an open mobile menu's `menu-in` or a
  running digit roll continues normally.
- The autofill line. `src/app/globals.css:265-270` holds autofilled inputs on the
  page background with `transition: background-color 5000s`. Contact inputs now carry
  `autoComplete="name"`/`"email"` (mobile-native change, `contact-form.tsx:71`, `:80`),
  so autofill is likely. A blanket `transition:none` would cancel that running
  transition and expose the browser's autofill tint after one theme toggle. The second
  rule re-declares the same transition with higher specificity (`input:-webkit-autofill`
  beats `*`). It's a separate rule, so a browser that rejected the selector would only
  drop that rule, not the suppression.
- `getPropertyValue("opacity")` forces the style flush (a plain call expression, so
  ESLint's unused-expression rules have nothing to flag).
- `requestAnimationFrame` removes the style before the next frame is painted. The new
  colours were already computed with transitions off, so re-enabling them starts
  nothing.

Interaction with press feedback (plans 01 and 06): the theme toggle's own release
(`active:scale-[0.95]` from plan 06 going back to 1) happens inside this switch frame,
so that one release snaps instead of easing for 150ms. The press-down still eases,
because `pointerdown` comes before `click`. Every press and release after the switch
frame, on this button and all others, eases normally because the style is gone after
one frame. This is a deliberate trade-off: excluding the toggle from the freeze would
bring back the mixed state on the toggle itself.

Not in scope: a view-transition crossfade between themes. That's a design choice
(apple-design suggests easing large brightness jumps), and it's recorded as a decision
for the user in `plans/README.md`. This plan only removes the mixed state.

## Repo conventions to follow

- Keep the mobile-native code exactly as it is: the `THEME_COLORS` import (line 5) and
  the `theme-color` meta update (lines 13-16), whose colours match `--color-app`
  (`src/config/theme.ts:1-5`).
- Keep the `try {} catch {}` around `localStorage` (`theme-toggle.tsx:17-19`).
- Comments explain _why_ in one or two plain sentences, as at `theme-toggle.tsx:11` and `:13`.

## Steps

1. In `src/components/theme-toggle/theme-toggle.tsx`, replace the body of `toggle`
   (lines 9-19) with the target body above. Keep the order: create and append the
   freeze style → toggle the class → update the meta → flush → schedule the removal →
   `localStorage`.
2. Do not change the JSX (lines 22-31). Plan 06 changes the button's `className`.

## Boundaries

- Do NOT add `document.startViewTransition` or any crossfade.
- Do NOT move the theme logic into a hook or context, and do NOT add next-themes as
  a dependency.
- Do NOT change `layout.tsx`'s inline theme script or `src/config/theme.ts`.
- Do NOT change globals.css.
- If a line doesn't match the excerpt (drift), STOP and report instead of improvising.

## Verification

- **Mechanical**: `pnpm lint` (exit 0) and `pnpm build` (succeeds).
- **Measurement**: in the DevTools console on the running site (desktop width), run:

  ```js
  const t = [...document.querySelectorAll('[aria-label="Toggle theme"]')].find(
    (e) => e.offsetParent
  );
  t.click();
  requestAnimationFrame(() =>
    requestAnimationFrame(() =>
      console.log(document.getAnimations().filter((a) => a instanceof CSSTransition).length)
    )
  );
  ```

  Expect `0`. Before the change, a count one frame after the toggle gave 71, and
  anything above 0 here means transitions still run. Run it twice so both
  directions (light → dark, dark → light) are covered.

- **Feel check**:
  - Hover over a nav link and a contact row, then toggle the theme: everything,
    including the hovered item, flips in the same frame, with no fading half-state.
  - Toggle from the mobile menu (≤767px, menu open → Theme row): the page and the
    browser chrome colour (`theme-color`, check on a real phone) flip together. The
    menu doesn't re-run its entrance.
  - Right after toggling, press any button (e.g. "Send message") and the back-to-top
    button: press feedback eases as normal, so transitions came back.
  - Fill the contact form with browser autofill, toggle the theme twice: the autofilled
    inputs don't turn the browser's autofill blue or yellow. This can't be fully
    checked from code. Check it in Chrome and Safari.
  - `localStorage.theme` updates, and a reload keeps the chosen theme.
- **Done when**: a theme toggle starts 0 CSS transitions, transitions work again on
  the next interaction, the theme-color meta still updates, and lint and build pass.

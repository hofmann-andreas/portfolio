# Animation plans

Written by `improve-animations` against commit `07be076` plus the uncommitted
mobile-native working-tree changes (16px form text, the theme-color meta in
`layout.tsx`, `theme-toggle.tsx` and `src/config/theme.ts`, `min-h-svh` on
`not-found`, touch-action and user-select in `globals.css`, `active:` press colours,
and autocomplete on the contact form). Every plan quotes the working-tree code and
says to preserve those changes.

Motion conventions for every plan: the single easing token
`--ease-out: cubic-bezier(0.22, 1, 0.36, 1)` (`src/app/globals.css:36`, Tailwind
`ease-out`). Shared keyframes live in `globals.css:60-128`, and the reduced-motion block
is at `globals.css:130-143`. Plain CSS and Tailwind only, no motion library. No new
easing or duration tokens.

## Plans (in implementation order)

| #   | Plan                                                                                                                                                                          | Severity             | Status | Skill to load  |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ------ | -------------- |
| 01  | [Name `translate`/`scale` in transition lists](01-transition-properties.md) (FadeIn, Button, BackToTop incl. 150ms hover/press split, plus the invisible scroll-progress bar) | HIGH                 | TODO   | —              |
| 02  | [Contact result banners rise in](02-contact-banner-entrance.md)                                                                                                               | HIGH                 | TODO   | —              |
| 03  | [Tech-stack List/Graph crossfade](03-tech-stack-view-crossfade.md)                                                                                                            | MEDIUM               | TODO   | `choreograph`  |
| 04  | [More-projects disclosure: grid-rows + opacity transition](04-more-projects-disclosure.md)                                                                                    | MEDIUM               | TODO   | `choreograph`  |
| 05  | [Theme switch in one frame (no mixed state)](05-theme-switch-no-mixed-state.md)                                                                                               | MEDIUM               | TODO   | —              |
| 06  | [Press feedback on icon and segmented buttons](06-icon-button-press-feedback.md)                                                                                              | MEDIUM               | TODO   | —              |
| 07  | [Frame-rate independent access-pass tilt](07-tilt-frame-rate.md)                                                                                                              | LOW (user-requested) | TODO   | `apple-design` |

## Dependencies

- **01 before 06.** 01 sets up the press pattern (`scale` named in the transition list,
  `active:scale-[0.95]` at 150ms) on the back-to-top button. 06 copies it onto the
  theme toggle, the menu button and the List/Graph segments.
- **05 and 06 both edit `src/components/theme-toggle/theme-toggle.tsx`.** 05 changes the
  `toggle` function (lines 8-20), and 06 changes the button `className` (line 26). They
  don't overlap, but run them one after the other, never in parallel. 05's freeze
  makes the toggle's own release snap inside the switch frame. Every other
  press eases (see 05, "Interaction with press feedback").
- **03 and 06 both edit `tech-stack-section.tsx`.** 03 changes the desktop view container
  (lines 59-66), and 06 changes the segment button class (line 29). Run them sequentially.
- 02, 04 and 07 are independent of the others.
- Each plan's line numbers are for the tree as it was when the plans were written.
  When an earlier plan has shifted lines in the same file, match on the quoted excerpt,
  not on the line number.

## Deferred (not planned)

- **Reduced motion drops opacity feedback too (audit F4, LOW).** `FadeIn` uses
  `motion-reduce:transition-none` (`src/components/fade-in/fade-in.tsx:45`), and
  `globals.css:131-135` sets `animation: none`. The audit playbook prefers keeping
  opacity. Deferred as low-leverage. Plans 03 and 04 follow the current repo
  convention (`motion-reduce:transition-none`) for consistency.
- **Tilt drives transforms through custom properties (audit F7).** `access-pass.tsx:57-59`
  documents writing only `--pass-x`/`--pass-y` as deliberate. Measure style-recalc cost
  in the Performance panel first. Plan 07 keeps the design.
- **Sun/moon icon morph on the theme toggle (sweep M2).** It conflicts with plan 05,
  which suppresses all transitions during the switch frame.
- **Hero entrance timing.** Refuted as stated: only `pass-fade`/`pass-turn` carry the
  80ms delay (`globals.css:124-125`; no other delays in `src`), and the one-time
  turn-in is documented as deliberate (`globals.css:83`, `access-pass.tsx:56`).
- **Theme view-transition crossfade.** A design fork, not a fix. See "Decisions for
  the user".

## Decisions for the user

- **Theme change: instant vs crossfade.** Plan 05 makes the switch a single-frame
  flip. `apple-design` §14 suggests easing large dark↔light brightness jumps, for
  example with `document.startViewTransition` and a ~200ms root crossfade. That's a
  taste call, so it's left open.
- **More-projects collapse speed (plan 04).** 756px in 250ms (measured at 1440px wide)
  might feel too fast or heavy. The fallback is a fade-only reveal with no height
  animation.
- **Tech-stack Graph → List edge (plan 03).** The outgoing 653px graph is clipped to the
  new 340px container during its 150ms fade-out. Judge on a recording whether the
  clipped edge reads. Reserving the taller height instead would leave ~313px of empty
  space under the default List view.

# 06 — Give the icon and segmented buttons the same press feedback as Button

- **Status**: TODO
- **Commit**: 07be076 (plus the uncommitted mobile-native working-tree changes present when this plan was written; the excerpts below are the working-tree code)
- **Severity**: MEDIUM
- **Category**: Physicality & origin (pressable elements with no press feedback) / Cohesion
- **Estimated scope**: 3 files, 3 class-string edits

## Problem

`Button` shrinks on press (`active:scale-[0.98]`, `src/components/button/utils.ts:24`),
but the other pressable controls only change colour, so they feel inert next to it:

```tsx
// src/components/theme-toggle/theme-toggle.tsx:26 (current; active:bg-raised active:text-foreground are mobile-native additions)
className =
  "flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-faint transition-colors duration-150 ease-out hover:bg-raised hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:outline-none active:bg-raised active:text-foreground";
```

```tsx
// src/feature/header/components/header/header.tsx:87 (current; mobile menu button, active: classes are mobile-native additions)
className =
  "flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors duration-150 hover:bg-raised hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:outline-none active:bg-raised active:text-foreground md:hidden";
```

```tsx
// src/feature/tech-stack/components/stack-section/tech-stack-section.tsx:29 (current; List/Graph segment buttons)
"flex h-8 cursor-pointer items-center gap-2 rounded-lg px-3 text-[13px] transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:outline-none",
```

`transition-colors` in Tailwind v4 compiles to
`color, background-color, border-color, outline-color, text-decoration-color, fill, stroke, --tw-gradient-*`.
It does not include `scale`. That's why the list has to name `scale` explicitly (the
same root cause as plan 01).

## Target

- Icon-only buttons (theme toggle, mobile menu button): `active:scale-[0.95]`.
- Text segments (List/Graph): `active:scale-[0.97]`, which is subtler for a wider target.
- Transition list on all three: `transition-[color,background-color,scale] duration-150 ease-out`.
  150ms is inside the 100–160ms press budget. `ease-out` = `cubic-bezier(0.22, 1, 0.36, 1)`
  (`src/app/globals.css:36`). The mobile menu button currently has no `ease-out` (it
  falls back to Tailwind's default curve). Adding it aligns it with the other two.
- Keep every existing hover, `active:` colour and focus class.
- No `motion-reduce:` gate on the press. `Button`'s `active:scale-[0.98]` isn't gated
  either, and a 3–5% press with no travel isn't vestibular motion.

Exemplar for the end state (after plan 01): `src/components/back-to-top/back-to-top.tsx:55`
names `scale` in its list and uses `active:scale-[0.95]` at 150ms.

## Repo conventions to follow

- Tailwind utility classes inline. Arbitrary transition lists use the
  `transition-[a,b,c]` form (e.g. `src/components/button/utils.ts:24`).
- Mobile-native `active:` colour classes stay next to the new `active:scale-*`.

## Steps

1. `src/components/theme-toggle/theme-toggle.tsx:26`: replace
   `transition-colors duration-150 ease-out` with
   `transition-[color,background-color,scale] duration-150 ease-out`, and add
   `active:scale-[0.95]` before `active:bg-raised`:

   ```tsx
   className =
     "flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-faint transition-[color,background-color,scale] duration-150 ease-out hover:bg-raised hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:outline-none active:scale-[0.95] active:bg-raised active:text-foreground";
   ```

2. `src/feature/header/components/header/header.tsx:87`: replace
   `transition-colors duration-150` with
   `transition-[color,background-color,scale] duration-150 ease-out`, and add
   `active:scale-[0.95]` before `active:bg-raised`:

   ```tsx
   className =
     "flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-[color,background-color,scale] duration-150 ease-out hover:bg-raised hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:outline-none active:scale-[0.95] active:bg-raised active:text-foreground md:hidden";
   ```

3. `src/feature/tech-stack/components/stack-section/tech-stack-section.tsx:29`: replace
   `transition-colors duration-150 ease-out` with
   `transition-[color,background-color,scale] duration-150 ease-out`, and append
   `active:scale-[0.97]`:

   ```tsx
   "flex h-8 cursor-pointer items-center gap-2 rounded-lg px-3 text-[13px] transition-[color,background-color,scale] duration-150 ease-out focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:outline-none active:scale-[0.97]",
   ```

   Leave the active/inactive ternary at lines 30-32 unchanged.

4. Let Prettier reorder classes if it wants.

## Boundaries

- Do NOT touch the theme toggle's `toggle` function (plan 05 owns it), or the desktop
  view container in `tech-stack-section.tsx` (plan 03 owns lines 59-66).
- Do NOT add press scale to links, nav items, footer icon links
  (`src/feature/footer/components/footer/footer.tsx:38`) or contact rows. They're out
  of scope.
- Do NOT add tokens.
- If a line doesn't match the excerpt (drift), STOP and report instead of improvising.

## Verification

- **Mechanical**: `pnpm lint` (exit 0) and `pnpm build` (succeeds).
  `grep -oE '\.transition-\\\[color\\,background-color\\,scale\\\]\{[^}]*\}' .next/static/chunks/*.css`
  prints a rule with `transition-property:color,background-color,scale`.
- **Feel check**:
  - Press and hold the theme toggle (desktop header), the mobile menu button (≤767px)
    and the List/Graph segments: each shrinks slightly over 150ms and returns on
    release. The segments shrink less than the icon buttons.
  - Hover colours still fade at 150ms, as before.
  - On a phone (or touch emulation), a tap shows the press: the mobile-native
    `active:` colours plus the scale.
  - After plan 05: the theme toggle's release inside the theme switch frame snaps
    back to 1 (expected). A second press on any button after the switch eases
    normally.
  - At 10% speed (Animations panel), confirm a `scale` CSS transition appears on press.
- **Done when**: the three controls name `scale` in their transition list, carry
  `active:scale-*`, keep all existing `active:`/hover classes, and lint and build pass.

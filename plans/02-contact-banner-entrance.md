# 02 — Give the contact result banners the shared rise-in entrance

- **Status**: TODO
- **Commit**: 07be076 (plus the uncommitted mobile-native working-tree changes present when this plan was written; the excerpts below are the working-tree code)
- **Severity**: HIGH
- **Category**: Missed opportunities (state change that teleports)
- **Estimated scope**: 1 file, 2 class edits

## Problem

After submitting the contact form, the success or error banner appears in a single
frame at the top of the form. It is the one feedback moment of the form, and it pops.

```tsx
// src/feature/contact/components/contact-form/contact-form.tsx:39-44 (current)
{isSuccess && (
  <div
    className="flex items-start gap-3 rounded-lg border border-border bg-card p-4"
    role="status"
    aria-live="polite"
  >
```

```tsx
// src/feature/contact/components/contact-form/contact-form.tsx:55-59 (current)
{hasError && (
  <div
    className="flex items-start gap-3 rounded-lg border border-destructive/30 bg-card p-4"
    role="alert"
  >
```

The two banners never show together: `src/feature/contact/use-contact-submit/use-contact-submit.ts:20-22`
sets `isSuccess` to `response.isSuccess` and `hasError` to `!response.isSuccess`. A
second failed submit keeps `hasError` true, so the error banner stays mounted and does
not replay.

## Target

Each banner container gets the existing `animate-rise-in` utility. It is defined at
`src/app/globals.css:61-70` and `:122`:

```css
@keyframes rise-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
--animate-rise-in: rise-in 400ms var(--ease-out) both;
/* --ease-out: cubic-bezier(0.22, 1, 0.36, 1) at globals.css:36 */
```

Reduced motion is already covered: `src/app/globals.css:130-136` sets
`.animate-rise-in { animation: none !important; }` under
`prefers-reduced-motion: reduce`.

400ms is above the 300ms UI budget, but a result banner is a toast-like, occasional
message (the budget's documented exception for toasts is 400ms), and reusing the one
shared entrance keeps the app to a single entrance curve, as the comment at
`globals.css:60` asks ("One entrance on load, one for menus. Same curve everywhere.").
A keyframe is fine here: the banner mounts once per result and is never reversed.

Only the banner containers animate. The icon and text inside them do not get their own
entrance or stagger (one entrance per container).

## Repo conventions to follow

- Shared entrances are Tailwind `animate-*` utilities backed by `@theme inline` in
  `src/app/globals.css:121-128`; never inline keyframes in components.
- Exemplar: `src/feature/header/components/mobile-nav/mobile-nav.tsx:51` puts
  `animate-menu-in` straight on the container that mounts.

## Steps

1. `contact-form.tsx:41`: change the success banner class to
   `"flex animate-rise-in items-start gap-3 rounded-lg border border-border bg-card p-4"`.
2. `contact-form.tsx:57`: change the error banner class to
   `"flex animate-rise-in items-start gap-3 rounded-lg border border-destructive/30 bg-card p-4"`.
3. Nothing else. Keep `role="status"`, `aria-live="polite"`, `role="alert"` and the
   `autoComplete`/`autoCapitalize` props added by the mobile-native work.

## Boundaries

- Do NOT animate the banner's children, and do NOT add an exit animation (the banner
  stays until the next result).
- Do NOT animate the height of the form or the inputs below the banner.
- Do NOT add new keyframes or tokens.
- If a line doesn't match the excerpt (drift), STOP and report instead of improvising.

## Verification

- **Mechanical**: `pnpm lint` (exit 0) and `pnpm build` (succeeds).
- **Feel check**: run `pnpm dev`. To trigger each banner without sending mail, in
  DevTools > Network use "Block request URL" on `/api/contact` (called from `src/feature/contact/api/fetch-submit-contact-data/fetch-submit-contact-data.ts:18`) for the error
  banner, or override the response for the success banner. Then confirm:
  - The banner fades in and rises 8px over 400ms instead of popping.
  - Whether the fields and the "Send message" button below shift down when the banner
    appears. The form is a flex column with a `flex-1` textarea
    (`contact-form.tsx:37-38`, `:86`), so the textarea may absorb the height on desktop.
    If they do shift, note it for the reviewer. Animating that shift is out of scope.
  - At 10% speed in the Animations panel, the banner moves as one block; nothing inside
    it animates on its own.
  - With `prefers-reduced-motion: reduce` the banner appears in one frame (current
    global behaviour).
- **Done when**: both banner containers carry `animate-rise-in`, lint and build pass,
  and both banners visibly rise in.

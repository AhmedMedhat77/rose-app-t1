---
description: >-
  Mobile-first Tailwind layout for an e-commerce screen whose page logic
  already works. Apply only when adapting breakpoints, spacing, grids, images,
  navigation, touch targets, or RTL layout so that screen works on mobile,
  tablet, and desktop. Do not apply while writing data fetching, Server Actions, forms,
  auth, or other page logic.
alwaysApply: false
---

# Responsive E-commerce (Tailwind v4)

Apply this after a screen's data loading, actions, and forms already work. Use it to adapt layout and styling from mobile through desktop. Match responsive patterns already in the codebase.

## Design Tokens & Styling

This narrows the Tailwind token rule in `.agents/rules/clean-code.md` while adapting layout. That file's examples (`bg-primary`, `text-destructive`) are generic. Use the token names defined in `src/app/globals.css`. An explicit request from the developer is the only reason to leave those tokens.

- Inspect `src/app/globals.css` and existing semantic tokens before choosing colors or text styles.
- Prefer semantic tokens (e.g. `text-text-soft`) over raw Tailwind colors or hex values.
- Do not introduce `text-color-zinc-*`, bare `text-foreground`, or static hex colors unless the developer explicitly requests them.
- If a screenshot appears to require a color or style with no matching token, flag it and ask rather than inventing a value.

## Layout & Breakpoints

- Mobile-first: unprefixed utilities = mobile/base. Use `sm:`, `md:`, `lg:` only to enhance upward.
- Default breakpoints: sm 640px, md 768px, lg 1024px, xl 1280px.
- Product grids follow the existing pattern: `grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3`. Add `xl:grid-cols-4` only when the layout needs a fourth column.
- Keep `gap-4` on those grids. Use `md:gap-6` only when a specific layout needs the extra space.
- Type size, spacing, and generic tracks use `min()`, `max()`, `clamp()`, and `auto-fit`.
- Use container queries (`@container` + `@md:`, `@lg:`) for reusable cards that appear in multiple contexts.
- Prefer content-driven breakpoints over device-specific ones. Avoid excessive `max-*` overrides.

## RTL / Arabic

- Spacing, alignment, borders, and positioning must use logical properties (`ms-`/`me-`, `ps-`/`pe-`, `start-`/`end-` or `inset-s-`/`inset-e-`, `text-start`, `border-s`/`border-e`, `rounded-s`/`rounded-e`). Never introduce new `ml-`/`mr-`/`pl-`/`pr-`/`left-`/`right-`/`text-left` classes.
- Do not add `flex-row-reverse` for RTL. Flex and grid already reverse when `dir="rtl"` is set on `<html>`.
- Mirror only directional icons (arrows, chevrons, next/previous) with `rtl:rotate-180` or `rtl:-scale-x-100`. Do not mirror logos, checkmarks, play buttons, or product images.
- Arabic text needs generous line-height. Avoid negative letter-spacing on Arabic content.

## Images (Next.js)

- Use `<Image>` with `fill` or responsive width + required `sizes` prop.
- Example sizes for product cards: `sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"`.
- Always set `className="object-cover"` (or appropriate) and provide meaningful `alt`.

## Navigation & Filters

- Desktop nav: `hidden md:flex`. Mobile trigger: `md:hidden`.
- Complex mobile filters and menus use drawers or bottom sheets instead of full-page replacements.
- Show applied filters as removable chips.
- Search and filter changes follow `.agents/rules/nextjs.md`: write them to the URL, debounce the update, and fetch already-filtered data from the server.

## Touch, Hover & Interactive Elements

- Tailwind v4 `hover:` only applies when `@media (hover: hover)`. Do not rely on hover for critical functionality.
- Ensure all interactive elements have clear `:active` states and minimum ~44px touch targets.
- Drawers and bottom sheets are for filters, menus, and content panels. Confirm and destructive dialogs stay on the `AlertDialog` pattern in `.agents/rules/components.md`.
- Use `env(safe-area-inset-*)` for sticky headers/footers.

## Cards, Forms & Content Priority

- On mobile, surface price, primary image, rating, and primary CTA immediately.
- Stack multi-column desktop layouts with `flex-col md:flex-row` or grid changes.
- Forms: full-width inputs, generous spacing, labels always visible. Avoid hover-only validation cues.
- When adapting desktop-only Figma: reduce padding/gaps/type size, move secondary content into progressive disclosure, keep primary actions visible.

## Accessibility & QA Reminders

- Maintain focus order and keyboard access. Do not disable zoom.
- Test intermediate widths (not only breakpoints). Verify on real devices for notches, keyboard, and orientation.
- Prefer `dvh` over `vh` for full-height mobile sections when relevant.

When in doubt, match the responsive pattern already used in similar existing components in the repo rather than inventing a new one.

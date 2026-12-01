---
description:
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

## E-commerce Header (Amazon / Noon patterns)

Extends "Navigation & Filters". The mobile/desktop header switch is `md`, matching `hidden md:flex` / `md:hidden`. Do not add another header breakpoint. If a rule here conflicts with a general rule above, this section wins for headers only.

### Mobile (below `sm`)

- Row 1: menu trigger (inline-start), logo, account, wishlist, cart, notifications
- Row 2: full-width search input, always visible. Never collapse it behind an icon.
- Row 3: slim clickable delivery-location strip ("Deliver to {city}").
- Language and theme, and anything else go inside the menu drawer as a collapsible row.
- Rows 1–2 are sticky with safe-area top padding. The location strip scrolls away.

### Tablet (below `md` and above `sm`)

- Row 1: menu trigger (inline-start), logo, deliver to | account | wishlist, cart, notifications | language | theme.
- Theme: a single icon button that opens a 3-option menu. The segmented control appears from `lg`.
- Row 2: full-width search input, always visible. Never collapse it behind an icon.
- Rows 1–2 are sticky with safe-area top padding.

- Separate the groups with a `border-s` divider using a semantic border token: deliver to | account | wishlist, cart, notifications | language | theme.
- Order search bar with `order-last`

### Desktop (`md` and up)

One primary row, in this DOM order:

1. Logo
2. Delivery location ("Deliver to:" label above the city, with a pin icon)
3. Search (`grow`)
4. Account ("Hello" label above the name, with a dropdown chevron)
5. Wishlist
6. Cart
7. Notifications (signed-in only)
8. Language switch (text label of the other language, e.g. "العربية")
9. Theme toggle (light / system / dark)

- Separate the groups with a `border-s` divider using a semantic border token: account | wishlist, cart, notifications | language | theme.
- Navigation bar sits in a secondary row below, using the existing `hidden md:flex` nav.
- Never reorder with `order-*` or `flex-row-reverse`. DOM order plus `dir="rtl"` handles mirroring.

### Between `md` and `lg`

- Delivery location: pin icon + city only, no "Deliver to:" label.
- Account: icon only. The "Hello {name}" text appears from `lg`.
- Theme: a single icon button that opens a 3-option menu. The segmented control appears from `lg`.
- Wishlist, cart, notifications, and the language label stay as they are.

### All widths

- Wishlist, cart, and notifications each get a count badge capped at "99+", hidden when the count is 0, with an `aria-label` that includes the count.
- Account: "Login" when signed out, "Hello" + truncated name when signed in. The account menu opens on click/focus, never hover-only.
- Theme control is a radio group (or menu) with a label per option. Show the current choice with `aria-checked`, not by color alone.
- Heart, cart, bell, pin, theme icons and the account chevron are not directional, so do not mirror them.
- Keep header height constant on scroll. No promo banners inside the sticky header.
- Search suggestions: full-screen overlay (`dvh`) on mobile, dropdown anchored to the input on desktop.

## Product Filters: Desktop vs. Mobile

Extends "Navigation & Filters". URL state, debouncing, and server-side filtering stay governed by `.agents/rules/nextjs.md`. The filter layout switch is `lg`, not `md`, so the sidebar never squeezes the product grid.

### Desktop (`lg` and up)

- Persistent sidebar at inline-start (`start`), sticky, scrollable on its own.
- Collapsible groups. Open the first 3–4 by default (category, price, brand, rating).
- Show 5–6 options per group, then a "Show more" toggle. Use checkboxes with result counts.
- Price: min/max inputs (slider optional) with an explicit apply control.
- Toolbar above the grid: result count, applied chips, "Clear all", and a sort dropdown.
- Filters apply immediately (debounced per `nextjs.md`).

### Mobile and tablet (below `lg`)

- No sidebar. A sticky toolbar under the header holds a "Filters" button (with active-count badge) and a "Sort" button.
- Filters open in a bottom sheet (about `90dvh`) with accordion groups. Sort opens in a smaller bottom sheet.
- The sheet footer is sticky with safe-area padding: "Clear" plus a primary "Show {n} results" button.
- Applied filters appear as a horizontally scrollable chip row below the toolbar. Each chip is removable.
- Selections are held in local draft state and written to the URL once, when the user taps "Show {n} results". This is the only exception to per-change URL updates. Closing the sheet without applying discards the draft.
- Optional: one row of 3–5 quick-filter chips (e.g. "Free delivery", "Rating 4+") above the grid. These write to the URL immediately.

### Both

- Use the same URL param names and filter components at every width. Only the container (sidebar or sheet) changes.
- Do not render both containers. Swap with `hidden lg:block` / `lg:hidden` on the wrappers, and mount the sheet's contents only when open.
- Show a no-results state with a "Clear all filters" action.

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

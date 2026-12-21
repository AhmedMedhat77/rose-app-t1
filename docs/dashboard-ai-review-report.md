# Dashboard AI Review Report

- **Rule:** [`.agents/rules/dashboard-review.md`](../.agents/rules/dashboard-review.md)
- **Reviewed:** `sprint/5-dashboard` at `a36f17a` (shell, overview, categories, account, system pages; occasions and products are placeholder headings)
- **Split:** by feature

## Where the team rule steered the review

- **D1 (first view from the server):** overview fetched everything in the browser. A generic review accepts React Query there. Our rule does not, so the page now fetches on the server.
- **A1 (every entry point checks the role):** the proxy guard looked sufficient. Our rule requires a check in each action and route handler.
- **Figma is fixed:** low contrast that comes from design tokens is reported but not changed.

## Logic and security

| ID  | Severity | Where                                                             | Rule | Problem                                                                          | Result                                                            |
| --- | -------- | ----------------------------------------------------------------- | ---- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| L1  | High     | `categories/lib/actions/category.action.ts`, `api/admin-overview` | A1   | Checked for a token only, not the admin role. The proxy matcher skips `/api`.    | Fixed                                                             |
| L2  | Medium   | category actions, `overview.tsx`                                  | A2   | 403 showed as a generic failure. Overview showed one message for 401 and 403.    | Fixed                                                             |
| L3  | Medium   | `category/lib/utils/action-error.util.ts`                         | A3   | Raw `error.message` could reach the toast.                                       | Fixed                                                             |
| L4  | High     | `category.action.ts`                                              | V1   | Server did not check image type, size, or an empty title.                        | Fixed                                                             |
| L5  | Medium   | `shared/ui/input.tsx`                                             | V1   | Upload variant dropped `accept` and `name`, and leaked `error` to the DOM input. | Fixed                                                             |
| L6  | Low      | `orders-status-chart.tsx`                                         | V3   | Rounded percentages could total 99 or 101.                                       | Fixed                                                             |
| L7  | Medium   | `overview.tsx`, `categories-section.tsx`                          | S1   | Error states had no retry.                                                       | Fixed                                                             |
| L8  | Low      | `categories-query.util.ts`                                        | V1   | `?limit=` had no upper bound.                                                    | Fixed (max 100)                                                   |
| L9  | Low      | `dashboard/(pages)/[...rest]`                                     | S1   | Called the not-found component as a function instead of `notFound()`.            | Fixed                                                             |
| L10 | n/a      | price after discount                                              | V3   | No dashboard screen calculates a price yet.                                      | Not fixed: nothing to fix; add-product work is not in this branch |

## Performance and optimization

| ID  | Severity | Where                                  | Rule       | Problem                                                                                                               | Result                                                                                           |
| --- | -------- | -------------------------------------- | ---------- | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| P1  | Medium   | `overview/page.tsx`                    | D1         | First view fetched in the browser after load.                                                                         | Fixed                                                                                            |
| P2  | Medium   | `overview.tsx`                         | P2         | "Load more" kept requesting up to the maximum when the list was shorter than the limit.                               | Fixed                                                                                            |
| P3  | Medium   | category mutation hooks                | D2         | Overview cache was not invalidated after a category change.                                                           | Fixed                                                                                            |
| P4  | Low      | `use-statistics.ts`                    | A2         | 401 and 403 responses were retried. No `staleTime`.                                                                   | Fixed                                                                                            |
| P5  | Low      | `shared/lib/apis/profile.api.ts`       | D3         | Per-user profile used a per-user cache tag, not `no-store`.                                                           | Fixed                                                                                            |
| P6  | Low      | dashboard `error.tsx`, `not-found.tsx` | Next 16    | Deprecated `priority` on images.                                                                                      | Fixed                                                                                            |
| P7  | Low      | `dashboard-user-menu-client.tsx`       | image rule | Avatar photo is a plain `img`, not `next/image`.                                                                      | Not fixed: Base UI Avatar handles load fallback, and photo hosts are not all in `remotePatterns` |
| P8  | Low      | `/api/admin-overview`                  | P2         | Each "load more" reloads all statistics.                                                                              | Not fixed: the backend has one statistics endpoint                                               |
| P9  | info     | `overview.tsx`                         | P1         | Charts are already loaded with `next/dynamic`.                                                                        | No change needed                                                                                 |
| P10 | Low      | `revenue-chart.tsx`                    | P3         | Three manual `useMemo` calls with the React Compiler on.                                                              | Fixed                                                                                            |
| P11 | Medium   | dashboard `error.tsx`, `not-found.tsx` | P4         | No `sizes`: a 160px slot requested the image at its full intrinsic width (up to 2048px).                              | Fixed                                                                                            |
| P12 | info     | chart chunks                           | P5         | Production chunks that contain Recharts: 117.5, 22.1 and 8.5 kB gzip. None is referenced by the sampled public pages. | No change needed                                                                                 |

## Accessibility

| ID  | Severity | Where                                   | Rule   | Problem                                                                                                | Result                                                                   |
| --- | -------- | --------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| X1  | Medium   | root layout, dashboard layout           | X1     | Sidebar and header sat inside `<main>`, system pages nested a second one, no skip link.                | Fixed                                                                    |
| X2  | Medium   | `title-image-fields.tsx`                | V2, X2 | Upload had no label. Errors were not linked to fields.                                                 | Fixed                                                                    |
| X3  | Medium   | categories table                        | X2     | Every row had identical "Edit" and "Delete" names. Actions column header was empty. Table had no name. | Fixed                                                                    |
| X4  | Medium   | overview lists                          | X1     | Scroll areas had a hidden scrollbar and no keyboard focus. Rows were not list items.                   | Fixed                                                                    |
| X5  | Medium   | `revenue-chart.tsx`                     | X3     | `role="img"` wrapped a focusable chart.                                                                | Fixed                                                                    |
| X6  | Low      | `orders-status-chart.tsx`               | X3     | Unnamed focusable SVG. The legend already gives the values.                                            | Fixed                                                                    |
| X7  | High     | `account/page.tsx`                      | X4     | Hard-coded white card made light text unreadable in dark mode.                                         | Fixed                                                                    |
| X8  | Medium   | overview empty states, upload file name | X4     | `zinc-400` text on white is about 2.6:1.                                                               | Fixed                                                                    |
| X9  | Low      | overview skeleton                       | X1     | Loading was not announced.                                                                             | Fixed                                                                    |
| X10 | Medium   | `summary.tsx` revenue and success tiles | X4     | `emerald-500` text on a light background is below 3:1.                                                 | Not fixed: Figma colour token; needs a design decision                   |
| X11 | Low      | delete dialog                           | X1     | After a delete, the focused row button is gone.                                                        | Not fixed: needs a decision on where focus goes; not tested in a browser |
| X12 | Medium   | `categories/update/[id]`                | S1     | No loading state while the category is fetched.                                                        | Fixed                                                                    |

Delete dialogs use Base UI `AlertDialog`, which provides the focus trap and Escape. This was checked in code, not by hand.

## SEO

| ID  | Severity | Where            | Rule | Problem                                  | Result |
| --- | -------- | ---------------- | ---- | ---------------------------------------- | ------ |
| E1  | High     | dashboard layout | E1   | Dashboard pages had no `noindex`.        | Fixed  |
| E2  | Medium   | dashboard pages  | E2   | Only categories had its own title.       | Fixed  |
| E3  | Medium   | overview         | E2   | No `h1`; chart titles were not headings. | Fixed  |

## Coverage by rule

| Rules      | Result                                                                             |
| ---------- | ---------------------------------------------------------------------------------- |
| D1, D2, D3 | Findings P1, P3, P5                                                                |
| A1, A2, A3 | Findings L1, L2, L3, P4                                                            |
| V1, V2, V3 | Findings L4, L5, L6, L8, L10, X2                                                   |
| S1         | Findings L7, L9, X12                                                               |
| S2         | Passed: delete has a confirm dialog and revalidates the list                       |
| P1         | Passed: both charts load with `next/dynamic`                                       |
| P2 to P5   | Findings P2, P8, P10, P11, P12                                                     |
| X1 to X4   | Findings X1 to X11                                                                 |
| X5         | Passed in code: sidebar links sit in a `nav` with focus styles and `aria-current`  |
| X6         | Passed in code (Base UI `AlertDialog`); not tested by hand                         |
| X7, X8     | Findings X2, X3; other icon buttons have names and decorative images have `alt=""` |
| E1, E2     | Findings E1, E2, E3                                                                |
| E3         | Passed: `/en`, `/en/login`, `/ar/products` keep their title and have no `noindex`  |

## Found outside the dashboard

| ID  | Where                    | Problem                                                              | Result                                                                                                        |
| --- | ------------------------ | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| O1  | `app/[locale]/error.tsx` | Renders its missing `children` after an error, so the page is blank. | Not fixed: storefront, out of scope. Tracked in [#53](https://github.com/AhmedMedhat77/rose-app-t1/issues/53) |

## Public pages

Root `<main>` moved into the storefront and auth layouts. Class names are unchanged.

## Verification

- `npm run check` (format, lint, types): passed.
- `npm run build`: passed.
- Production server: `/en`, `/en/login`, `/ar/products`, `/en/unauthorized` each have one `<main>` and no `noindex`.
- Signed out: dashboard URLs redirect to login; `/api/admin-overview` returns 401.
- `toPercentages`: results total 100 for the sampled inputs, and all zeros for no orders.
- **Not verified:** signed-in dashboard screens (visual check, keyboard pass, screen reader, 403 responses, `noindex` in the rendered head). These need an admin account.

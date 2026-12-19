---
description: Review of the Rose App admin dashboard (Sprint 7 and 8). Use only when asked to review or audit the dashboard.
alwaysApply: false
---

# Dashboard Review Rule

Review the dashboard against **our** decisions below. The other files in `.agents/rules/` still apply. When a general best practice conflicts with this rule, this rule wins.

## Scope

- In: `src/app/[locale]/dashboard/**`, `src/features/dashboard/**`, `src/app/api/admin-overview`, and the shared code those files use.
- Out: the storefront. Touch it only when a dashboard fix needs it, and prove public pages keep the same output.
- A page that only holds a placeholder heading gets metadata and semantics checks, not feature checks.

## Do not change

- The Figma design. Invisible fixes (semantics, ARIA, focus) are preferred. A visual change needs an accessibility or broken-state reason.
- Behaviour that a ticket defined.

## Our decisions

### Data

- D1. The first view of a page is fetched **on the server** (`lib/apis` in an async Server Component inside `<Suspense>`). React Query is only for data that changes with client state. It starts from the server result.
- D2. Every mutation refreshes everything that shows the changed data: server-rendered routes and React Query caches.
- D3. Per-user data is never cached on the server (`cache: "no-store"`, no per-user tags).

### Access

- A1. `proxy.ts` is not enough. Every Server Action and Route Handler that does admin work checks the session **and the role** itself.
- A2. 401 (signed out) and 403 (not allowed) are different messages.
- A3. The user never sees a raw error message from the server or an exception.

### Input and numbers

- V1. The client and the server validate with the same Zod schema. That includes file type and size.
- V2. Forms use `Controller` with `Field`, `FieldLabel` and `FieldError`.
- V3. Percentages shown together add up to 100. Prices with discounts use `shared/lib/utils/price.ts`.

### States

- S1. Every data view has loading, empty and error states. An error state offers a retry.
- S2. A destructive action needs a confirm dialog and refreshes the list.

### Performance

- P1. Chart libraries load lazily and never ship in the shell.
- P2. No request loops. "Load more" stops when the server returns fewer rows than asked.
- P3. No manual `useMemo` or `useCallback` added for its own sake. The React Compiler is on. A state change does not remount or refetch unrelated sections.
- P4. Every `next/image` that renders smaller than its source sets `sizes`.
- P5. A new client dependency needs a reason. Report the gzip size of the chart chunks from the production build.

### Accessibility

- X1. The whole dashboard works with a keyboard, including scroll areas. There is one `<main>` and a skip link.
- X2. Each control has a unique accessible name. A repeated row action names its row.
- X3. A chart has a text equivalent. Decorative SVG is hidden from assistive technology.
- X4. Text contrast is at least 4.5:1 (3:1 for large text), in light and dark mode.
- X5. The sidebar and mobile navigation are real links in a `nav`, show focus, and mark the current page.
- X6. A dialog traps focus, closes on Escape, and returns focus to its trigger. It stays open while its request runs.
- X7. Every input has a visible or screen-reader label. Every icon-only button has a name. Errors are linked to their field.
- X8. A table has a name and header cells. A decorative image has `alt=""`; an informative one has a translated `alt`.

### SEO

- E1. No dashboard page is indexed.
- E2. Each page has its own translated title, one `h1`, and headings in order.
- E3. Public pages keep their metadata and stay indexable. Prove it on the production build.

## Review order

Review by feature: shell, overview, categories, account, system pages. For each feature, go through every decision above and every item below.

- Logic: route guard and role checks, 401 and 403, discount price, upload validation, percentages, delete and list refresh, empty and error states.
- Semantics: landmarks, headings, lists, alternative text.

A decision with no finding is reported as "passed" or "not applicable", never left out.

## How to report

One row per issue: ID, area, severity, file, rule broken, problem, result.

- Severity: **High** (security, data, or blocked user), **Medium** (rule broken with user impact), **Low** (polish).
- Result: `Fixed` or `Not fixed: <reason>`. No issue is left without one.
- Report only what you can point to in code or in a command output. State how each claim was checked.
- Do not report taste.

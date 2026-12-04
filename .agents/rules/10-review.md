---
description: Review a finished Next.js 16 project against the project rules (data fetching, states, performance, optimization, accessibility, SEO, security, logic, conventions) and produce a findings report. Use when asked to review, audit, or check Lighthouse results.
alwaysApply: false
---

# Project Review Rule

Use this rule to review the application for actionable defects and rule violations. Report findings with a precise location and a specific fix. Do not report preferences as defects.

## How to run a review

1. **Read the project rules first.** Load every rule file in `.cursor/rules/` (for example `nextjs`, `api-fetch`, `mutations`, `components`, `forms`, `i18n`, `auth`, `clean-code`). Review against what they actually say, not against general habits.
2. **Use a production build** (`next build && next start`) for every performance claim. Never use `next dev` as evidence.
3. **Review category by category**, in the order of the report format below. For every finding, collect: file and line, the violated rule, and evidence (code, build output, trace, or Lighthouse detail).
4. **Deduplicate.** One underlying issue is one finding, even if several audits or checklist items point at it.
5. **Do not report** preferences, unattributed work, browser-extension activity, dev-only artifacts, or metrics already within the "good" range.
6. **Fill the data-state coverage table** (see below) for every data-driven component or page.
7. **Review and fix are separate steps.** Do not change code while reviewing unless asked. A finding is `Fixed` only after verification (see Verification).

## Severity

- **Critical**: creates a severe security, data-integrity, or availability risk.
- **High**: breaks a core user flow, causes materially incorrect data, or blocks access for users.
- **Medium**: violates a project rule or causes a meaningful accessibility, SEO, performance, or UX regression.
- **Low**: limited-impact inconsistency or maintainability issue with a clear, low-cost fix.

Where an item shows two severities (for example High/Medium), use the higher one when it breaks a user flow or produces wrong data, otherwise the lower one.

## Rule precedence

When rules conflict, apply this order: written rules in `nextjs.md` and `api-fetch.md`, then written rules in `mutations.md`, then `components.md`, then code examples. Follow written rules over contradictory examples.

## Data fetching and mutations

- [ ] **High/Medium:** Ordinary page data is fetched on the server in async Server Components, using functions exported from `*.api.ts` files and `apiFetch`. Flag client fetching (`useQuery`, `useEffect`, or a Route Handler) unless the data genuinely depends on client state/interactivity or is real-time. A client fetch is a finding even when it works.
- [ ] **High/Medium:** Filtering, sorting, and pagination are applied by the server and driven by URL parameters. Flag fetching an unfiltered collection and filtering/sorting/paginating it in the browser.
- [ ] **High/Medium:** Client components and hooks do not import `apiFetch` or `*.api.ts` modules. Route Handlers are used only when needed, not as unnecessary proxies for server-side requests.
- [ ] **High/Medium:** Mutations initiated by client UI use the Server Action → custom mutation hook → component flow, surface errors, and invalidate or update affected server data after success. Flag stale views caused by missing revalidation.
- [ ] **Medium:** API response and error handling matches the API contract. Flag swallowed errors, incorrect status codes, and success-shaped fallbacks that hide failures.

## Data states: loading, error, empty

Apply this section to **every component, page, or route segment that displays data from an API or database**.

### Loading

- [ ] **Medium:** Server-fetched data: the async component is inside `<Suspense>` with a matching skeleton fallback. Feature skeletons live in `features/<feature>/skeletons/` and are built from `shared/skeletons/`.
- [ ] A route-level `loading.tsx` counts only when the fetch blocks the whole page.
- [ ] Allowed client-fetching exceptions: `isLoading` renders a skeleton.
- [ ] **Medium:** Flag data-driven UI without a skeleton, and flag a `<Suspense>` boundary whose child cannot suspend.
- [ ] **Low:** Flag a skeleton that does not match the loaded layout and risks layout shift.

### Error

- [ ] **High:** Server-fetched data: the route segment has an `error.tsx` client boundary with its own translated error message and a retry button. Use `reset()` only when intentionally clearing the error state without re-fetching. It must render its own fallback UI, never `children`.
- [ ] **High:** Allowed client-fetching exceptions: `isError` renders a user-friendly translated message and offers retry. Never show a raw error message.
- [ ] A missing error boundary for a server-fetched segment, or a missing client `isError` branch, is **High**.

### Empty and not found

- [ ] **Medium:** Every list renders an `EmptyState` or `NoItemsFound` component when the result is empty.
- [ ] Single-item page: check how a `null` result is handled. Whether to call `notFound()` is TBD by the team. Report it under **Questions for the team**, not as a violation.

### Data-state coverage table

Include this table in the report, one row per data-driven component or page. Use only ✅, ❌, or N/A in the state columns.

| Component/page                             | Suspense/Skeleton | Error         | Empty         |
| ------------------------------------------ | ----------------- | ------------- | ------------- |
| `<one row per data-driven component/page>` | ✅ / ❌ / N/A     | ✅ / ❌ / N/A | ✅ / ❌ / N/A |

Severity: missing error boundary or `isError` is **High**; missing skeleton/Suspense is **Medium**; missing empty state is **Medium**; skeleton/layout mismatch is **Low**.

## Performance and rendering

### General

- [ ] **High/Medium:** `"use client"` is limited to the smallest interactive leaf. It must not be added to a page or layout.
- [ ] **Medium:** Async server components doing work sit behind useful Suspense boundaries with loading fallbacks.
- [ ] **Medium:** All images use `next/image` with meaningful dimensions (`width`/`height`, or `fill` with accurate `sizes`), served at an appropriate resolution and format. Alt text rules are under Accessibility.
- [ ] **Medium:** For poor TTFB or document latency, trace the main-document request and its server-side work (serial data requests, upstream API latency, rendering/serialization). Fix the measured bottleneck. Do not cache personalized or sensitive responses just to improve a score.
- [ ] **Medium/Low:** Avoidable main-thread work and forced reflows: confirm the responsible application code in the trace before changing it, and avoid repeated layout reads and writes in the same update. Do not flag unattributed work or browser extensions.
- [ ] **Medium:** Render-blocking resources: identify the specific resource and whether it is required for the initial viewport before deferring or removing it.
- [ ] **Medium/Low:** Back/forward cache: identify the reported blocker and whether it is required. Do not remove `no-store` from sensitive or personalized responses, or remove required real-time behavior, solely to enable BFCache.

### LCP image

- [ ] **Medium:** The actual LCP image must be discoverable in the initial HTML, must not use `loading="lazy"`, and must request high fetch priority in the initial HTML (`preload` / `fetchPriority="high"` in Next.js 16; `priority` is deprecated). Fix this markup before optimizing image bytes. Do not give priority to every image; below-the-fold images stay lazy.

### Image sizing and quality

- [ ] **Medium:** Derive `sizes` from the image's actual rendered CSS width at each breakpoint, including container width, max-width, grid/flex track, and gaps. Do not guess from viewport width alone. Flag a fixed-pixel `sizes` value on an image whose rendered width changes across breakpoints.
- [ ] **Medium:** For oversized-image findings, verify the computed display size, `currentSrc` / selected `srcset` candidate, intrinsic size, device-pixel ratio, transfer size, and `sizes` value at representative viewports. Fix incorrect responsive sizing or source variants first. Lowering quality alone does not fix an oversized source selection.
- [ ] **Medium:** For `next/image` quality changes, verify each requested quality is allowed by `images.qualities` in `next.config.ts`, and compare transfer size and visual quality at representative viewports before lowering quality broadly.

### Layout shift (CLS)

- [ ] **Medium:** Image and font loading must not cause layout shifts. Reserve image space with dimensions or a stable aspect ratio, and make sure late-loading content does not move already-rendered content.
- [ ] **Medium:** Use CLS evidence (the shifted node and cause list: unsized image, web font, injected content) to identify the cause before changing layout, then reserve space or fix font metrics. For font-caused shifts, check families, weights, subsets, fallback metrics, and `font-display` against actual usage. Do not change unrelated layout, and do not report a defect when CLS is within the good range without a user-visible shift.

### Lighthouse and Core Web Vitals method

- [ ] **Medium:** Validate Lighthouse findings against a production build. Use a clean browser profile with extensions disabled, and record the URL, device/emulation, network conditions, and build mode.
- [ ] **Medium:** Treat development-only chunks (`*development*`, next-devtools, HMR/WebSocket traffic), browser extensions, and unattributed work as non-evidence.
- [ ] **Medium:** Use audit details and the network/Performance trace to identify the exact request, image, chunk, or component behind each finding. Separate first-party resources from extensions and third-party resources. An audit score or opportunity estimate alone is not proof of a defect.
- [ ] **Medium:** Prioritize user-visible metrics. "Good" targets at the 75th percentile: LCP ≤ 2.5 s, CLS ≤ 0.1, INP ≤ 200 ms. Lighthouse TBT is a lab diagnostic, not field INP; do not claim an INP regression from TBT alone. Do not report a metric as a defect only because its audit score is below 1 when the measured value is within the good range.
- [ ] **Medium:** For each poor performance result, report the measured metric/audit, production evidence and source, user impact, and a specific fix. Avoid broad rewrites or score-only fixes that trade away accessibility, security, correctness, or user experience.

### Verification

- [ ] **Medium (Verification):** After a fix, re-run Lighthouse on a production build with the same URL, device, network, and clean profile. Record before/after scores and affected metrics in the report. Mark a finding `Fixed` only when that run (or an equivalent measurement) shows the issue resolved. Otherwise keep it `Open` and state that the re-run is pending.

## Optimization

- [ ] **Medium:** Production bundle size and unused code per route. Flag imports that pull a whole library into a client boundary when only a small export is used, client-only packages imported into server-renderable paths, unused dependencies, and full package stylesheets imported where only some components use them. Verify with build output, bundle analysis, or network evidence. Do not recommend manual minification.
- [ ] **Medium:** Over-fetching. Server requests should ask only for the fields, page, and filters they render, and must not fetch a full collection and then slice, filter, or sort it in the app. Use response metadata for pagination.
- [ ] **Medium:** Duplicate and sequential requests. Flag the same request issued more than once in one render, and independent server awaits that run serially instead of concurrently (`Promise.all`). Do not parallelize requests that depend on each other's results.
- [ ] **Medium:** Static vs dynamic rendering. A route or component should not become dynamic (cookies, headers, search parameters, uncached fetches) unless it needs per-request data. Flag needless dynamic opt-in that prevents static or incremental delivery.
- [ ] **Medium:** Caching is intentional and appropriate. Opt in with `revalidate`/tags where useful, never cache per-user data, and refresh affected data after mutations.
- [ ] **Medium/Low:** Unnecessary heavy components, avoidable renders, duplicated state, and unnecessary memoization. Client state lives in the smallest component that needs it so a list does not re-render wholesale. Use profiling evidence rather than recommending memoization by default.
- [ ] **Medium/Low:** Font payload. Every configured family, weight, and subset must be used by rendered text. Flag extra variants using request-count and byte evidence.

## Accessibility

- [ ] **High/Medium:** Every input has an associated visible label. Invalid fields expose `aria-invalid` and `aria-describedby` pointing to their error message.
- [ ] **High/Medium:** Icon-only buttons have accessible names, interactive controls have visible `focus-visible` styles, and all interactions work by keyboard.
- [ ] **High/Medium:** Dialogs use appropriate dialog primitives and semantics, manage focus, and support keyboard dismissal/navigation.
- [ ] **Medium:** Text and controls have sufficient color contrast. Interactive elements use semantic `<button>`/`<a>`, not clickable `<div>`/`<span>`.
- [ ] **Medium:** Image alt text conveys the image's purpose. Decorative images have empty alt text.

## SEO and document semantics

- [ ] **High/Medium:** Every page exports `metadata` or `generateMetadata` with a meaningful title, description, Open Graph data, canonical URL, and locale-appropriate `hreflang` alternates.
- [ ] **Medium:** Each page has exactly one `<h1>` and a logical, non-skipping heading hierarchy.
- [ ] **Medium:** Semantic structure uses appropriate landmarks and elements (`<main>`, `<nav>`, `<section>`, `<article>`, `<footer>`) where applicable.
- [ ] **Medium:** `<html>` has the correct `lang` and locale-appropriate `dir`. Check robots and sitemap behavior when present.
- [ ] **High:** Missing resources, redirects, and error responses return appropriate status codes rather than rendering success responses. For a single-item `null` result, the `notFound()` decision is TBD by the team: report it as a question, not a violation.

## Security

- [ ] **Critical/High:** Server Actions and Route Handlers authenticate and authorize on the server. Never rely on hidden UI or client checks. Protected routes are enforced on the server (proxy/middleware plus a server-side check), not only in components.
- [ ] **High:** Inputs to Server Actions and Route Handlers are validated on the server with a schema. Client validation alone is not enough.
- [ ] **Critical/High:** No secrets or server-only values in client bundles or `NEXT_PUBLIC_*` variables. Tokens are not exposed to client code or logged unnecessarily.
- [ ] **High:** Auth cookies/sessions use secure settings (`httpOnly`, `secure`, `sameSite`). Redirect targets such as `callbackUrl` are validated against open redirects.
- [ ] **High/Medium:** No `dangerouslySetInnerHTML` with unsanitized data. User-provided content is escaped or sanitized.
- [ ] **Medium:** Error responses and error UI do not leak stack traces, upstream URLs, or internal details.

## Logic and correctness

- [ ] **High:** Trace comparisons and identifiers through the UI and data model. Flag mismatches such as comparing an ID to a title.
- [ ] **High:** Verify price, discount, totals, and currency calculations against the intended rules. Test boundary values and rounding.
- [ ] **High/Medium:** Null, missing, empty, and malformed values (empty results, optional fields) do not crash or show incorrect content.
- [ ] **High:** Pagination uses response metadata and preserves current filters in the URL. Verify first/last page and changed-filter behavior.
- [ ] **High:** Successful mutations refresh all affected data. Auth redirects preserve the active locale.

## Conventions and maintainability

- [ ] **Medium:** User-facing text uses the project's i18n messages, not hardcoded strings.
- [ ] **Medium:** RTL-sensitive spacing/alignment uses logical Tailwind properties, and colors use semantic design tokens rather than raw values.
- [ ] **Medium:** Flag `any` and `console.log`. Require typed/narrowed values and remove debug logging.
- [ ] **Medium:** Collection elements use stable entity keys such as `key={item.id}`, not array indexes (except static placeholders without identity or state).
- [ ] **Medium:** Feature code lives in the appropriate feature folder. Features do not import from sibling features. Shared code belongs in `shared/`.

## Report format

Report categories, in this order: Data fetching and mutations; Data states: loading, error, empty; Performance and rendering; Optimization; Accessibility; SEO and document semantics; Security; Logic and correctness; Conventions and maintainability.

Findings table:

| ID  | Category | Severity | File:line | Violated rule | Problem | Evidence | Impact | Suggested fix | Status |
| --- | -------- | -------- | --------- | ------------- | ------- | -------- | ------ | ------------- | ------ |

**Status** must be one of: `Open`, `Fixed`, `Won't fix`. Use `Fixed` only after verification.

After the findings table, add:

1. **Data-state coverage table** (format above).
2. **Questions for the team**: items marked TBD (for example the `notFound()` decision). These are not findings and do not appear in the findings table.
3. **Before/after metrics**: Lighthouse scores and affected metrics for any performance fix, with the test conditions recorded.

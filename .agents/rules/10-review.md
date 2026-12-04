# Project Review Checklist

Use this checklist to review the application for actionable defects and violations. Report findings with a precise location and a specific fix; do not report preferences as defects.

## Severity

- **Critical** — creates a severe security, data-integrity, or availability risk.
- **High** — breaks a core user flow, causes materially incorrect data, or blocks access for users.
- **Medium** — violates a project rule or causes a meaningful accessibility, SEO, performance, or UX regression.
- **Low** — limited-impact inconsistency or maintainability issue with a clear, low-cost fix.

When rules conflict, apply this order: written rules in `nextjs.md` and `api-fetch.md`, then written rules in `mutations.md`, then `components.md`, then code examples. Follow written rules over contradictory examples.

## Data fetching and mutations

- [ ] **High/Medium:** Check that ordinary page data is fetched on the server in async Server Components, using functions exported from `*.api.ts` files and `apiFetch`. Flag client fetching (`useQuery`, `useEffect`, or a Route Handler) unless the data genuinely depends on client state/interactivity or is real-time. A client fetch is a finding even when it works.
- [ ] **High/Medium:** Check that filtering, sorting, and pagination are applied by the server and driven by URL parameters. Flag fetching an unfiltered collection and filtering/sorting/paginating it in the browser.
- [ ] **High/Medium:** Check that client components and hooks do not import `apiFetch` or `*.api.ts` modules. Check that Route Handlers are used only when needed, not as unnecessary proxies for server-side requests.
- [ ] **High/Medium:** Check mutations initiated by client UI use the Server Action → custom mutation hook → component flow, surface errors, and invalidate or update affected server data after success. Flag stale views caused by missing revalidation.
- [ ] **Medium:** Check API response and error handling against the API contract; flag swallowed errors, incorrect status codes, and success-shaped fallbacks that hide failures.

## Performance and rendering

- [ ] **High/Medium:** Check that `"use client"` is limited to the smallest interactive leaf; it must not be added to a page or layout.
- [ ] **Medium:** Check that async server components doing work are placed behind useful Suspense boundaries with loading fallbacks. Flag boundaries that cannot suspend or waterfalls caused by serial requests that could run concurrently.
- [ ] **Medium:** Check all images use `next/image`, have meaningful dimensions (`width`/`height` or `fill` with accurate `sizes`), and are served at an appropriate resolution and format. Derive `sizes` from the image's actual rendered CSS width at each breakpoint, including its container width, max-width, grid/flex track, and gaps; do not guess from viewport width alone. Verify it neither materially overstates nor understates the image slot. The actual LCP image must be discoverable in the initial HTML and must not be lazy-loaded; prioritize it with the Next.js-supported mechanism. Do not prioritize every image.
- [ ] **Medium:** Check image and font loading do not cause layout shifts. Reserve image space with dimensions or a stable aspect ratio, and ensure late-loading content does not move already-rendered content. Use CLS evidence to identify the shifting element before changing layout.
- [ ] **Medium:** Check caching is intentional and appropriate: opt in with `revalidate`/tags where useful, avoid caching per-user data, and refresh affected data after mutations.
- [ ] **Medium:** For poor TTFB or document-latency findings, trace the main-document request and its server-side work (including serial data requests, upstream API latency, and rendering/serialization). Fix the measured bottleneck; do not cache personalized or sensitive responses just to improve a score.
- [ ] **Medium:** For JavaScript transfer or execution findings, identify which production route chunks and dependencies account for the cost. Keep client boundaries small, remove genuinely unused imports/dependencies, and defer or dynamically import substantial code that is not needed for initial interaction. Do not add manual minification or weaken browser support without evidence; the production build should handle bundling and minification.
- [ ] **Medium/Low:** Check for avoidable main-thread work and forced reflows. Confirm the responsible application code in the trace before changing it; avoid repeated layout reads and writes in the same update. Do not flag unattributed work or browser extensions as application defects.
- [ ] **Medium/Low:** Check for unnecessary heavy components, avoidable renders, duplicated state, and unnecessary memoization. Use profiling or bundle evidence to support findings rather than recommending memoization by default.
- [ ] **Medium:** For render-blocking findings, identify the specific resource and whether it is required for the initial viewport before deferring or removing it.
- [ ] **Medium/Low:** For back/forward-cache findings, identify the reported blocker and whether it is required. Do not remove `no-store` from sensitive or personalized responses, or remove required real-time behavior, solely to enable BFCache.

### Lighthouse and Core Web Vitals review

- [ ] **Medium:** Validate Lighthouse findings against a production build, not `next dev`. Use a clean browser profile with extensions disabled and record the URL, device/emulation, network conditions, and build mode. Development bundles, devtools, browser extensions, and local-only server behavior can distort JavaScript, main-thread, and TTFB results; do not attribute them to application code without production evidence.
- [ ] **Medium:** Use the audit details and network/Performance trace to identify the exact request, image, chunk, or component behind each finding. Separate first-party application resources from extensions and third-party resources. Do not treat an audit score or opportunity estimate alone as proof of a defect, and do not report the same underlying issue multiple times under different audit names.
- [ ] **Medium:** Prioritize user-visible metrics and verify improvements with a repeatable production run. Use the "good" Core Web Vitals targets as guidance: LCP at or below 2.5 seconds, CLS at or below 0.1, and INP at or below 200 milliseconds at the 75th percentile. Lighthouse TBT is a lab diagnostic, not a substitute for field INP; do not claim an INP regression from TBT alone.
- [ ] **Medium:** For oversized-image findings, verify the computed display dimensions, `currentSrc`/selected `srcset` candidate, intrinsic dimensions, device-pixel ratio, transfer size, and `sizes` value at representative viewports. Account for device-pixel ratio when comparing source and CSS dimensions. Fix incorrect responsive sizing or source variants first; lowering quality alone does not fix an oversized source selection. Preserve visual quality and confirm that the LCP image remains eager/discoverable while below-the-fold images can load lazily.
- [ ] **Medium:** For `next/image` quality changes, verify each requested quality is allowed by `images.qualities` in `next.config.ts`; compare optimized transfer size and visual quality at representative viewports before applying a lower quality broadly.
- [ ] **Medium:** For a poor performance result, report the measured metric/audit, its production evidence and source, user impact, and a specific fix. Re-run the same conditions after the change; avoid broad rewrites or score-only fixes that trade away accessibility, security, correctness, or user experience.

## Accessibility

- [ ] **High/Medium:** Check every input has an associated visible label; invalid fields expose `aria-invalid` and `aria-describedby` pointing to their error message.
- [ ] **High/Medium:** Check icon-only buttons have accessible names, interactive controls have visible `focus-visible` styles, and all interactions work by keyboard.
- [ ] **High/Medium:** Check dialogs use appropriate dialog primitives and semantics, manage focus, and support keyboard dismissal/navigation.
- [ ] **Medium:** Check text and controls have sufficient color contrast and that interactive elements use semantic `<button>`/`<a>` elements rather than clickable `<div>` or `<span>` elements.
- [ ] **Medium:** Check image alternative text conveys the image's purpose; decorative images have empty alt text.

## SEO and document semantics

- [ ] **High/Medium:** Check every page exports `metadata` or `generateMetadata` with a meaningful title, description, Open Graph data, canonical URL, and locale-appropriate `hreflang` alternates.
- [ ] **Medium:** Check each page has exactly one `<h1>` and a logical, non-skipping heading hierarchy.
- [ ] **Medium:** Check semantic structure uses appropriate landmarks and elements, including `<main>`, `<nav>`, `<section>`, `<article>`, and `<footer>` where applicable.
- [ ] **Medium:** Check `<html>` has the correct `lang` and locale-appropriate `dir`; check robots and sitemap behavior when present.
- [ ] **High:** Check missing-resource behavior and that redirects and error responses return appropriate status codes rather than rendering success responses. For a single-item API result of `null`, whether the page calls `notFound()` is TBD by the team; report it as a question, not a violation.

## Logic and correctness

- [ ] **High:** Trace comparisons and identifiers through the UI and data model; flag mismatches such as comparing an ID to a title.
- [ ] **High:** Verify price, discount, totals, and currency calculations against the intended rules; test boundary values and rounding.
- [ ] **High/Medium:** Check null, missing, empty, and malformed values, including empty results and optional fields, do not crash or show incorrect content.
- [ ] **High:** Check pagination uses response metadata and preserves current filters in the URL; verify first/last page and changed-filter behavior.
- [ ] **High:** Check successful mutations refresh all affected data and auth redirects preserve the active locale.

## Data states: loading, error, empty

Apply this checklist to **every component, page, or route segment that displays data from an API or database**.

### Loading

- [ ] **Medium:** For server-fetched data, check that the async component is inside `<Suspense>` with a matching skeleton fallback. Feature skeletons belong in `features/<feature>/skeletons/` and should be built from `shared/skeletons/`.
- [ ] A route-level `loading.tsx` counts only when the fetch blocks the whole page.
- [ ] For allowed client-fetching exceptions, check that `isLoading` renders a skeleton.
- [ ] **Medium:** Flag data-driven UI without a skeleton or a `<Suspense>` boundary whose child cannot suspend.
- [ ] **Low:** Flag a skeleton that does not match the loaded layout and risks layout shift.

### Error

- [ ] **High:** For server-fetched data, check that the route segment has an `error.tsx` client boundary with its own translated error message and a retry button. Use `reset()` only when intentionally clearing the error state without re-fetching. It must render its own fallback UI; it must not render `children`.
- [ ] **High:** For allowed client-fetching exceptions, check that `isError` renders a user-friendly translated message and offers retry. Never show a raw error message.
- [ ] Flag a missing error boundary for a server-fetched segment or a missing client `isError` branch as High severity.

### Empty and not found

- [ ] **Medium:** Check that every list renders an `EmptyState` or `NoItemsFound` component when the result is empty.
- [ ] For a single-item page, check how a `null` result is handled. The `notFound()` decision is TBD by the team: report it as a question for the team, not as a violation.

### Data-state coverage table

Include this table in the review report, with one row per data-driven component or page. Use only ✅, ❌, or N/A in the state columns.

| Component/page                             | Suspense/Skeleton | Error         | Empty         |
| ------------------------------------------ | ----------------- | ------------- | ------------- |
| `<one row per data-driven component/page>` | ✅ / ❌ / N/A     | ✅ / ❌ / N/A | ✅ / ❌ / N/A |

Severity: missing error boundary or missing `isError` is **High**; missing skeleton or Suspense is **Medium**; missing empty state is **Medium**; skeleton/layout mismatch is **Low**.

## Conventions and maintainability

- [ ] **Medium:** Check user-facing text uses the project's i18n messages rather than hardcoded strings.
- [ ] **Medium:** Check RTL-sensitive spacing/alignment uses logical Tailwind properties and colors use semantic design tokens rather than raw values.
- [ ] **Medium:** Flag `any` and `console.log`; require typed/narrowed values and remove debug logging.
- [ ] **Medium:** Check collection elements use stable entity keys such as `key={item.id}`, not array indexes (except static placeholders without identity or state).
- [ ] **Medium:** Check feature code lives in the appropriate feature folder and features do not import from sibling features; shared code belongs in `shared/`.

## Report format

Report categories: Data fetching and mutations; Data states: loading, error, empty; Performance and rendering; Accessibility; SEO and document semantics; Logic and correctness; Conventions and maintainability.

| ID  | Category | Severity | File:line | Violated rule | Problem | Suggested fix | Status |
| --- | -------- | -------- | --------- | ------------- | ------- | ------------- | ------ |

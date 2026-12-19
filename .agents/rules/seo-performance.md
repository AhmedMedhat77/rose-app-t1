---
description: SEO and Core Web Vitals — metadata, canonical and hreflang, sitemap, robots, JSON-LD, LCP, CLS, INP, images and fonts
globs:
  [
    "src/app/**/*.tsx",
    "src/app/**/*.ts",
    "src/features/**/*.tsx",
    "src/shared/**/*.tsx",
    "next.config.ts",
  ]
alwaysApply: false
---

# SEO and Performance Rules

Target: Lighthouse 100 for SEO and Best Practices, and Core Web Vitals in the "good" band on mobile:

| Metric | Good    | What it measures                     |
| ------ | ------- | ------------------------------------ |
| LCP    | ≤ 2.5 s | Time until the largest element paint |
| CLS    | ≤ 0.1   | Unexpected layout shift              |
| INP    | ≤ 200ms | Delay between input and next paint   |

Lighthouse scores the mobile run. Check every change at a 375 px viewport first.

---

## Site constants and helpers

| Need                           | Use                                                         |
| ------------------------------ | ----------------------------------------------------------- |
| Public origin                  | `SITE_URL` in `shared/lib/constants/site.constant.ts`       |
| Static page metadata           | `pageMetadata(key, href, options)` in `seo.util.ts`         |
| Dynamic page metadata          | `buildMetadata({ locale, href, title, description, ... })`  |
| Localized path for a locale    | `localizedUrl(locale, href)`                                |
| Structured data                | `<JsonLd data={...} />` in `shared/components/json-ld.tsx`  |
| Default share image (1200x630) | `DEFAULT_OG_IMAGE`; `buildMetadata` adds it when none given |

- Set `NEXT_PUBLIC_SITE_URL` in every deployed environment. Without it, canonical URLs, hreflang, sitemap and robots point at the fallback origin.
- Never hardcode an origin, a locale prefix, or a `"| Rose"` title suffix. The root layout owns the `%s | Rose` template.

---

## Metadata

Every page exports `generateMetadata`. No page ships the root default title.

```typescript
// Static page: titles and descriptions live in the "Metadata" namespace of en.json and ar.json
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata("products", "/products");

// Private or per-user page (cart, wishlist, checkout, orders, account, auth)
export const generateMetadata = pageMetadata("cart", "/cart", { index: false });
```

```typescript
// Dynamic page: fetch with the same cached function the page uses, so the request runs once
export async function generateProductMetadata({
  params,
}: Props): Promise<Metadata> {
  const { locale, id } = await params;
  const product = await getProductOverviewSafe(id);
  if (!product) return buildMetadata({ ...fallback, index: false });

  return buildMetadata({
    locale,
    href: `/products/${id}`,
    title: product.title,
    description: product.description,
    image: { url: absoluteUrl(product.cover), alt: product.title },
  });
}
```

Rules:

- Title: unique per page, 30–60 characters, main keyword first. The template adds the brand.
- Description: unique per page, 70–160 characters. `buildMetadata` trims longer text.
- Add new page keys to `SeoPageKey` and to both `en.json` and `ar.json` under `Metadata`.
- Canonical: `buildMetadata` sets it from `href`. Canonical never carries query strings: filter, sort and page URLs point at the base list page.
- Duplicate routes (`/contact-us` and `/contact`) point their canonical at one URL.
- hreflang: `buildMetadata` emits `en`, `ar` and `x-default`. Never write `alternates` by hand.
- `noindex` pages: everything behind auth, cart, wishlist, auth screens, dashboard, unauthorized, missing products. Use `index: false` (keeps `follow`).
- Do not put metadata in Client Components. `generateMetadata` runs only in Server Components.
- Keep Next's default `htmlLimitedBots`. Never set it to `/.*/`.
  - The default list (Bingbot, social preview bots, `Chrome-Lighthouse` and others) always gets metadata in `<head>`. Googlebot renders JavaScript, so it reads streamed metadata.
  - Browsers get streamed metadata: in `<head>` when the data is already cached, in `<body>` on a cold cache.
  - `/.*/` makes `next dev` fail instant validation on `/products/[id]` with `InvariantError: ... failed to render during instant validation`. It also blocks the shell for real users on param-dependent metadata.
  - A Lighthouse "Document does not have a meta description" on a dynamic page after a server restart is a cold cache. Run the page a second time before you treat it as a bug.
- Keep `generateMetadata` fast: read data through the same `"use cache"` function the page uses.

---

## Sitemap and robots

- `src/app/sitemap.ts` lists public, indexable pages for every locale with `alternates.languages`. Add a route to `STATIC_ROUTES` when you add a public page.
- Never add a `noindex` page to the sitemap.
- Dynamic entries come from a `"use cache"` function with `cacheLife` and a `cacheTag`. A failed API request returns fewer URLs, never a build error.
- The products API caps `limit` at 100. Page through it.
- `src/app/robots.ts` disallows `/api/` and private paths. Add a private path to `PRIVATE_PATHS` and also set `index: false` in its metadata.
- `proxy.ts` skips paths with a dot, so `robots.txt`, `sitemap.xml` and `manifest.webmanifest` never get a locale redirect. Keep that matcher.

---

## Structured data (JSON-LD)

- Render JSON-LD only through `<JsonLd />`. It escapes `<` so data cannot break out of the script tag.
- Home: `Organization` and `WebSite`.
- Product page: `Product` with `offers` (price after discount, `priceCurrency`, `availability`) and `aggregateRating` only when `ratings > 0`.
- All URLs in JSON-LD are absolute. Build them from `SITE_URL`.
- Only describe content that the page shows. Never invent ratings, reviews or prices.
- Validate new schema types with Google's Rich Results Test before merge.

---

## Server render indexable content

Crawlers and the LCP element must not wait for client JavaScript.

- Fetch indexable content (product, category, list page) on the server.
- When a Client Component needs React Query for refetch or mutations, seed it with server data through `initialData`. Pattern: `getProductOverviewSafe` in the page, `initialProduct` prop, `useProductOverview(productId, initialProduct)`.
- `undefined` from the server means "API failed, fetch on the client". `null` means "not found".
- Wrap server fetches for SEO in `"use cache"` + `cacheLife` + `cacheTag(PRODUCTS_TAG, ...)` so `generateMetadata`, the page and the sitemap share one cached result.
- A skeleton as first paint on an indexable page is a bug.

---

## LCP

- One LCP candidate per viewport gets `fetchPriority="high"` and `loading="eager"`. Above-the-fold images that are not the LCP get `loading="eager"` only, or nothing.
- Do not set `fetchPriority="high"` on more than two images in one page. Every extra high-priority image delays the real LCP image.
- Carousels: slide 1 gets `fetchPriority="high"`. Other slides get `loading="lazy"` and `fetchPriority="low"`.
- Below-the-fold images keep the default lazy loading. Never set `loading="eager"` on them.
- `priority` is deprecated in Next 16. Use `preload` only for a single, viewport-independent LCP image, and never together with `loading` or `fetchPriority`.
- Every `fill` image needs an accurate `sizes`. A wrong `sizes` downloads a bigger image than the slot.
- `next.config.ts` serves AVIF, then WebP. Do not disable it. Keep source images in `public/` at most 2x the largest rendered size; export new photos as JPEG or WebP, not multi-MB PNG.
- Never put the LCP element behind a Client Component that renders a skeleton until a client fetch ends.
- Avoid request waterfalls in Server Components: start independent fetches with `Promise.all`, or move each into its own `<Suspense>`.

---

## CLS

- Every image reserves its box: `width` and `height`, or `fill` inside a parent with fixed height or `aspect-*`.
- Skeletons match the final layout size at every breakpoint. A `<Suspense fallback={null}>` is allowed only for content with a reserved box or content below the fold.
- Header items that wait for client state (`useSession` loading, cart count, notifications) reserve the exact box of the final trigger. Example: `AuthMenu` uses `size-9 sm:w-24`. An oversized placeholder (old `h-12 w-36`) wrapped the mobile header row and caused CLS 0.13 on every page.
- Do not pass the NextAuth session from the server to `SessionProvider` to avoid the loading state. This app's session holds `accessToken`, and the token would be embedded in the page HTML.
- Never insert banners, toasts or ads above existing content after load. Use overlays (`fixed`) or reserved space.
- Animate only `transform` and `opacity`. Never animate `width`, `height`, `top`, `left` or `margin`.
- Theme class comes from the cookie during render (root layout). Do not add a client-side theme switch that changes layout after hydration.
- Fonts come only from `next/font` (`shared/lib/constants/fonts.constant.ts`). It self-hosts fonts and adds size-adjusted fallbacks, so swap does not shift layout.
- `preload` stays on for body fonts only (Sarabun, Tajawal). Decorative and mono fonts set `preload: false`.
- Do not add a new font family or weight without removing one. Each one costs bytes before first text paint.

---

## INP and JavaScript

- Default to Server Components. A `"use client"` boundary sits as low in the tree as possible.
- Heavy client-only libraries (Leaflet maps, Recharts, rich editors) load with `next/dynamic` and `ssr: false` at the point of use, never in a layout.
- Debounce input handlers that hit the network (search uses `use-debounce`, 300–400 ms).
- Move expensive work out of event handlers. Use `useTransition` for non-urgent state updates after input.
- Do not add a dependency for something the platform does (`Intl`, `URL`, `fetch`, CSS).
- Forms that open on demand (popovers, dialogs, sheets) load with `next/dynamic` and `ssr: false`. Example: `LoginPopoverForm` in the header. React Hook Form and zod then stay out of every page's first load.
- Import schemas from their own file, not from a barrel. `@/features/site/auth/schemas` re-exports `register.schema`, which pulls `libphonenumber-js` into any bundle that imports the barrel.
- Keep the DOM small. Lighthouse simulates a 4x slower CPU, so HTML parse time adds to LCP render delay.
  - Product carousels and grids on the home page render at most 10–12 cards. Do not rely on the API's default `limit` (20).
  - Use one SVG per icon. `RatingStars` draws an overlay only for a half star.
  - Check page weight: `curl -s localhost:3000/en | wc -c` stays under 700 KB uncompressed.

---

## Accessibility items that Lighthouse scores

- `<html lang dir>` comes from the locale. Never hardcode it.
- One `<h1>` per page. Headings go in order without skipping levels.
- Every image has `alt`. Decorative images use `alt=""`.
- Every icon-only button or link has `aria-label`.
- Text contrast ≥ 4.5:1 (3:1 for large text, 24 px+ or 18.66 px+ bold) in light and dark themes.
  - Fix contrast in the theme tokens in `globals.css` (`:root` and `.dark`), not with per-component `dark:` overrides.
  - Dark backgrounds are `zinc-800` (`--bg-subtle`) and `zinc-700` (`--bg-plain`). Maroon text on them needs `maroon-200`; `maroon-400` and `maroon-600` fail.
  - Small badges (12 px) need 4.5:1 too. White on `red-500` fails; use `--bg-danger` (`red-600`).
- Tap targets ≥ 24x24 px with spacing. A small visual dot (carousel pager) sits inside a `h-6 min-w-6` button.
- Visible text inside a control is part of its accessible name. An icon button with a visible count uses `aria-label={`${label} ${count}`}`.
- Text hidden on mobile but needed as the name uses `sr-only sm:not-sr-only`, not `hidden sm:inline`.
- Links have discernible text. No "click here".

---

## Checklist before merge

1. `npm run check` and `npm run build` pass.
2. View source of each changed public page: one `<title>`, `<meta name="description">`, `<link rel="canonical">`, hreflang links, Open Graph tags.
3. Private pages show `<meta name="robots" content="noindex, follow">`.
4. `curl /sitemap.xml` and `curl /robots.txt` return the expected URLs.
5. Run Lighthouse on a production build, never on `next dev`. A dev report shows "Minify JavaScript" and "WebSocket has been used"; its numbers mean nothing.
   ```bash
   NEXT_PUBLIC_SITE_URL=http://localhost:3100 npm run build
   NEXT_PUBLIC_SITE_URL=http://localhost:3100 npx next start -p 3100
   npx lighthouse http://localhost:3100/en --view
   ```
   - Set `NEXT_PUBLIC_SITE_URL` to the test origin, or the canonical audit fails on the port mismatch.
   - Run each page twice and read the second run. The first run includes cold image optimization.
   - Targets: SEO, Accessibility and Best Practices at 100. CLS ≤ 0.1. LCP, TBT and INP in the "good" band.
   - Test light and dark themes. Contrast fails differ between them.
6. In the Lighthouse "LCP element" audit, the LCP element is the image with `fetchPriority="high"`.
7. If a CSS change does not show in the build output, the Turbopack build cache is stale. Delete `.next/cache/turbopack` (never `.next/dev`) and build again.

import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import { getProducts } from "@/shared/lib/apis/products.api";
import { PRODUCTS_TAG } from "@/shared/lib/constants/tags.constant";

// The products API rejects `limit` above 100.
const PAGE_LIMIT = 100;
// 50 pages x 100 products x 2 locales stays far below the 50,000 URL sitemap cap.
const MAX_PAGES = 50;

type SitemapProduct = { id: string; updatedAt: string; cover: string };

/** Products listed in sitemap.xml. A failed page stops paging, so the sitemap still builds. */
export async function getSitemapProducts(): Promise<SitemapProduct[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(PRODUCTS_TAG);

  const products: SitemapProduct[] = [];

  for (let page = 1; page <= MAX_PAGES; page++) {
    try {
      const { payload } = await getProducts({ page, limit: PAGE_LIMIT });
      const data = payload?.data ?? [];

      for (const { id, updatedAt, cover } of data) {
        products.push({ id, updatedAt, cover });
      }

      if (page >= (payload?.metadata?.totalPages ?? 1)) break;
    } catch {
      break;
    }
  }

  return products;
}

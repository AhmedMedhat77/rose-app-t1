import type { MetadataRoute } from "next";

import { SITE_URL } from "@/shared/lib/constants/site.constant";

// Private, per-user routes. They also send `robots: noindex` metadata.
const PRIVATE_PATHS = ["/dashboard", "/account", "/checkout", "/orders"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        ...PRIVATE_PATHS.flatMap((path) => [path, `/*${path}`]),
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}

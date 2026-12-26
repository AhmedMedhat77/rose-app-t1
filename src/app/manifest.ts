import type { MetadataRoute } from "next";

import { SITE_NAME, THEME_COLOR } from "@/shared/lib/constants/site.constant";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description: "Flowers and gifts delivered for every occasion.",
    start_url: "/",
    display: "standalone",
    background_color: THEME_COLOR.light,
    theme_color: THEME_COLOR.light,
    icons: [
      { src: "/favicon.ico", sizes: "any", type: "image/x-icon" },
      { src: "/images/logo.png", sizes: "766x718", type: "image/png" },
    ],
  };
}

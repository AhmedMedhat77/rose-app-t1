import { parseProductGallery } from "@/shared/lib/utils/product-gallery.util";

function isImageSource(value: unknown): value is string {
  if (typeof value !== "string") return false;
  if (value.startsWith("/")) return !value.startsWith("//");

  return /^https?:\/\//i.test(value) && URL.canParse(value);
}

/** Gallery images in display order, with the cover image first. */
export function getGalleryImages(gallery: unknown, cover: string): string[] {
  const sources = [cover, ...parseProductGallery(gallery)].filter(
    isImageSource,
  );

  return [...new Set(sources)];
}

function isImageSource(value: unknown): value is string {
  if (typeof value !== "string") return false;
  if (value.startsWith("/")) return !value.startsWith("//");

  return /^https?:\/\//i.test(value) && URL.canParse(value);
}

/** Gallery images in display order, falling back to the cover image. */
export function getGalleryImages(gallery: unknown, cover: string): string[] {
  let images = gallery;

  if (typeof gallery === "string") {
    try {
      images = JSON.parse(gallery);
    } catch {
      images = gallery;
    }
  }

  const sources = (Array.isArray(images) ? images : [images]).filter(
    isImageSource,
  );

  return sources.length ? sources : [cover].filter(isImageSource);
}

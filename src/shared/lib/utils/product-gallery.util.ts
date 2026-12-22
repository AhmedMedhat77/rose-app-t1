function isUrlLike(value: string): boolean {
  return value.startsWith("/") || /^https?:\/\//i.test(value);
}

function onlyStrings(items: unknown[]): string[] {
  return items.filter((item): item is string => typeof item === "string");
}

/**
 * Turns the gallery value returned by the API into an array of image URLs.
 * The API sends it as a JSON string (e.g. '["url1","url2"]'), but it can also
 * already be an array, a single URL, or empty.
 * The cover image is never part of the result.
 */
export function parseProductGallery(value: unknown): string[] {
  if (Array.isArray(value)) return onlyStrings(value);
  if (typeof value !== "string" || value === "") return [];

  try {
    const parsed: unknown = JSON.parse(value);
    if (Array.isArray(parsed)) return onlyStrings(parsed);
    return typeof parsed === "string" ? [parsed] : [];
  } catch {
    return isUrlLike(value) ? [value] : [];
  }
}

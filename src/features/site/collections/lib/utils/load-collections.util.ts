import "server-only";

import type { CollectionItem } from "../types/collection.types";

/** Returns `undefined` when the request fails, so the grid shows an error state. */
export async function loadCollections(
  load: () => Promise<CollectionItem[]>,
): Promise<CollectionItem[] | undefined> {
  try {
    return await load();
  } catch (error) {
    console.error("[collections] request failed:", error);
    return undefined;
  }
}

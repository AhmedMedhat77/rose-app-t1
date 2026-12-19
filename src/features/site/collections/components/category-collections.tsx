import { getCategoryCollections } from "../lib/apis/collections.api";
import { loadCollections } from "../lib/utils/load-collections.util";
import { CollectionGrid } from "./collection-grid";

export async function CategoryCollections() {
  const items = await loadCollections(getCategoryCollections);

  return <CollectionGrid items={items} />;
}

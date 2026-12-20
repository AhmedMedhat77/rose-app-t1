import { getCategoryCollections } from "../lib/utils/collections-query.util";
import { loadCollections } from "../lib/utils/load-collections.util";
import { CollectionGrid } from "./collection-grid";

export async function CategoryCollections() {
  const items = await loadCollections(getCategoryCollections);

  return <CollectionGrid items={items} />;
}

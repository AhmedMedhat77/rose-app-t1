import { getOccasionCollections } from "../lib/apis/collections.api";
import { loadCollections } from "../lib/utils/load-collections.util";
import { CollectionGrid } from "./collection-grid";

export async function OccasionCollections() {
  const items = await loadCollections(getOccasionCollections);

  return <CollectionGrid items={items} />;
}

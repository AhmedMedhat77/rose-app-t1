export interface CollectionItem {
  id: string;
  title: string;
  image: string | null;
  /** Products filter key: `/products?<filterKey>=<id>`. */
  filterKey: "category" | "occasion";
  productCount?: number;
}

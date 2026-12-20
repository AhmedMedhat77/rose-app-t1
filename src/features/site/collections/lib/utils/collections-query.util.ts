import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import { getCategories } from "@/shared/lib/apis/categories.api";
import { getOccasions } from "@/shared/lib/apis/occasions.api";
import {
  CATEGORIES_TAG,
  OCCASIONS_TAG,
} from "@/shared/lib/constants/tags.constant";

import { COLLECTIONS_LIMIT } from "../constants/collections.constant";
import type { CollectionItem } from "../types/collection.types";

/** Categories for the public categories page. A failed request throws. */
export async function getCategoryCollections(): Promise<CollectionItem[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CATEGORIES_TAG);

  const { payload } = await getCategories({
    page: 1,
    limit: COLLECTIONS_LIMIT,
  });

  return (payload?.data ?? []).map((category) => ({
    id: category.id,
    title: category.title,
    image: category.image,
    filterKey: "category",
    productCount: category._count?.products,
  }));
}

/** Occasions for the public occasions page. A failed request throws. */
export async function getOccasionCollections(): Promise<CollectionItem[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(OCCASIONS_TAG);

  const { payload } = await getOccasions({ page: 1, limit: COLLECTIONS_LIMIT });

  return (payload?.data ?? []).map((occasion) => ({
    id: occasion.id,
    title: occasion.title,
    image: occasion.image,
    filterKey: "occasion",
  }));
}

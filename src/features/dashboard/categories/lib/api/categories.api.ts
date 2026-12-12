import type { ICategoriesItem } from "@/features/site/products/types/categories.types";
import { apiFetch } from "@/shared/lib/apis/fetch.api";
import type { IPaginatedPayload } from "@/shared/lib/types/api";

interface GetCategoriesParams {
  page: number;
  limit: number;
  search?: string;
}

export async function getCategories(
  query: GetCategoriesParams,
): Promise<IPaginatedPayload<ICategoriesItem>> {
  const response = await apiFetch<IPaginatedPayload<ICategoriesItem>>(
    "/categories",
    {
      query: {
        page: query.page,
        limit: query.limit,
        search: query.search,
      },
    },
  );
  return response.payload;
}

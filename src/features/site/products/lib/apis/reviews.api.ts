import "server-only";

import { apiFetch } from "@/shared/lib/apis/fetch.api";

import type { IReviewFormValues } from "../schemas/review.schema";
import type { IProductReview } from "../../../../../shared/lib/types/product";
import { REVIEWS_LIMIT } from "../constants/product.constants";
import type { IPaginatedPayload } from "@/shared/lib/types/api";

export async function getReviewsApi(productId: string, limit = REVIEWS_LIMIT) {
  return apiFetch<IPaginatedPayload<IProductReview>>("/reviews", {
    query: { productId, page: 1, limit },
    cache: "no-store",
  });
}

export async function createReviewApi(
  values: IReviewFormValues,
  accessToken: string,
) {
  return apiFetch<{ review: IProductReview }>("/reviews", {
    method: "POST",
    auth: accessToken,
    body: values,
  });
}

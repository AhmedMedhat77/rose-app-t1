import "server-only";

import { cache } from "react";

import { ApiError, apiFetch } from "@/shared/lib/apis/fetch.api";
import type { IPaginatedPayload } from "@/shared/lib/types/api";
import type { ICategoriesItem } from "@/shared/lib/types/category.types";
import { ICategory } from "../../types/categories.types";

interface GetCategoriesParams {
  page: number;
  limit: number;
  search?: string;
}

// The table and the pager both ask for the same page. `cache` joins those
// calls into one request. Arguments are primitives because `cache` compares
// them with Object.is, so a fresh params object would miss every time.
const fetchCategories = cache(
  async (page: number, limit: number, search: string) => {
    const result = await apiFetch<IPaginatedPayload<ICategoriesItem>>(
      "/categories",
      {
        query: {
          page,
          limit,
          search: search || undefined,
        },
      },
    );

    return result.payload;
  },
);

export function getCategories({ page, limit, search }: GetCategoriesParams) {
  return fetchCategories(page, limit, search ?? "");
}

async function uploadCategoryImage(file: File, accessToken: string) {
  const formData = new FormData();
  formData.append("image", file);

  const { payload } = await apiFetch<{ url: string }>("/upload", {
    method: "POST",
    auth: accessToken,
    body: formData,
  });

  if (!payload?.url) {
    throw new ApiError(500, "Failed to upload category image");
  }

  return payload.url;
}

export async function addCategory(
  formData: FormData,
  accessToken: string,
): Promise<void> {
  const title = formData.get("title");
  const image = formData.get("image");

  if (typeof title !== "string" || !(image instanceof File)) {
    throw new ApiError(400, "Invalid category data");
  }

  const imageUrl = await uploadCategoryImage(image, accessToken);

  await apiFetch<void>("/categories", {
    method: "POST",
    auth: accessToken,
    body: { title, image: imageUrl },
  });
}

export async function updateCategory(
  id: string,
  formData: FormData,
  accessToken: string,
): Promise<void> {
  const title = formData.get("title");
  const image = formData.get("image");

  if (
    typeof title !== "string" ||
    (image !== null && !(image instanceof File))
  ) {
    throw new ApiError(400, "Invalid category data");
  }

  const imageUrl =
    image instanceof File
      ? await uploadCategoryImage(image, accessToken)
      : undefined;

  await apiFetch<void>(`/categories/${id}`, {
    method: "PATCH",
    auth: accessToken,
    body: {
      title,
      ...(imageUrl ? { image: imageUrl } : {}),
    },
  });
}

export async function deleteCategory(
  id: string,
  accessToken: string,
): Promise<void> {
  await apiFetch<void>(`/categories/${encodeURIComponent(id)}`, {
    method: "DELETE",
    auth: accessToken,
  });
}

export async function getCategory(
  id: string,
  accessToken: string,
): Promise<ICategory | null> {
  try {
    const { payload } = await apiFetch<{ category: ICategory }>(
      `/categories/${id}`,
      {
        auth: accessToken,
        cache: "no-store",
      },
    );
    return payload?.category ?? null;
  } catch (error) {
    if (error instanceof ApiError && error.code === 404) return null;
    throw error;
  }
}

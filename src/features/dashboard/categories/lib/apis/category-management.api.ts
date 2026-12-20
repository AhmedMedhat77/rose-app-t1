import "server-only";

import { cache } from "react";

import { ApiError, apiFetch } from "@/shared/lib/apis/fetch.api";
import { getCategories } from "@/shared/lib/apis/categories.api";
import { uploadImage } from "@/shared/lib/apis/upload.api";
import type { ICategoriesItem } from "@/shared/lib/types/category.types";

interface GetCategoriesParams {
  page: number;
  limit: number;
  search?: string;
}

const fetchDashboardCategories = cache(
  async (page: number, limit: number, search: string) => {
    const result = await getCategories({
      page,
      limit,
      search: search || undefined,
    });

    return result.payload;
  },
);

export function getDashboardCategories({
  page,
  limit,
  search,
}: GetCategoriesParams) {
  return fetchDashboardCategories(page, limit, search ?? "");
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

  const imageUrl = await uploadImage(
    image,
    accessToken,
    "Failed to upload category image",
  );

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
      ? await uploadImage(image, accessToken, "Failed to upload category image")
      : undefined;

  await apiFetch<void>(`/categories/${encodeURIComponent(id)}`, {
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
): Promise<ICategoriesItem | null> {
  try {
    const { payload } = await apiFetch<{ category: ICategoriesItem }>(
      `/categories/${encodeURIComponent(id)}`,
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

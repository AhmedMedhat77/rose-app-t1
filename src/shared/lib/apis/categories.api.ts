import "server-only";

import {
  ApiError,
  apiFetch,
  type ApiFetchOptions,
} from "@/shared/lib/apis/fetch.api";
import { uploadImage } from "@/shared/lib/apis/upload.api";
import type { IPaginatedPayload } from "@/shared/lib/types/api";
import type { ICategoriesItem } from "@/shared/lib/types/category.types";

export function getCategories(
  query: NonNullable<ApiFetchOptions["query"]>,
  signal?: AbortSignal,
) {
  return apiFetch<IPaginatedPayload<ICategoriesItem>>("/categories", {
    query,
    signal,
  });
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

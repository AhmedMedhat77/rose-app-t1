import "server-only";

import { ApiError, apiFetch, type ApiFetchOptions } from "./fetch.api";
import { uploadImage } from "./upload.api";
import type { IOccasionsItem } from "@/shared/lib/types/occasion.types";
import type { IPaginatedPayload } from "@/shared/lib/types/api";

export function getOccasions(
  query: NonNullable<ApiFetchOptions["query"]>,
  signal?: AbortSignal,
) {
  return apiFetch<IPaginatedPayload<IOccasionsItem>>("/occasions", {
    query,
    signal,
  });
}

export async function addOccasion(
  formData: FormData,
  accessToken: string,
): Promise<void> {
  const title = formData.get("title");
  const description = formData.get("description");
  const image = formData.get("image");

  if (
    typeof title !== "string" ||
    typeof description !== "string" ||
    !(image instanceof File)
  ) {
    throw new ApiError(400, "Invalid occasion data");
  }

  const uploadedImageUrl = await uploadImage(
    image,
    accessToken,
    "Failed to upload occasion image",
  );

  await apiFetch<void>("/occasions", {
    method: "POST",
    auth: accessToken,
    body: { title, description, image: uploadedImageUrl },
  });
}

export async function updateOccasion(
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
    throw new ApiError(400, "Invalid occasion data");
  }

  const uploadedImageUrl =
    image instanceof File
      ? await uploadImage(image, accessToken, "Failed to upload occasion image")
      : undefined;

  await apiFetch<void>(`/occasions/${encodeURIComponent(id)}`, {
    method: "PATCH",
    auth: accessToken,
    body: {
      title,
      ...(uploadedImageUrl ? { image: uploadedImageUrl } : {}),
    },
  });
}

export async function deleteOccasion(
  id: string,
  accessToken: string,
): Promise<void> {
  await apiFetch<void>(`/occasions/${encodeURIComponent(id)}`, {
    method: "DELETE",
    auth: accessToken,
  });
}

export async function getOccasion(
  id: string,
  accessToken: string,
): Promise<IOccasionsItem | null> {
  try {
    const { payload } = await apiFetch<{ occasion: IOccasionsItem }>(
      `/occasions/${encodeURIComponent(id)}`,
      {
        auth: accessToken,
        cache: "no-store",
      },
    );
    return payload?.occasion ?? null;
  } catch (error) {
    if (error instanceof ApiError && error.code === 404) return null;
    throw error;
  }
}

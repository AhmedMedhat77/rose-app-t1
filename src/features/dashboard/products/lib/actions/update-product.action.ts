"use server";

import { revalidatePath, updateTag } from "next/cache";

import { ApiError } from "@/shared/lib/apis/fetch.api";
import {
  getProductById,
  updateProduct,
  uploadProductImage,
} from "@/shared/lib/apis/products.api";
import { PRODUCTS_TAG } from "@/shared/lib/constants/tags.constant";
import type { TDiscountType } from "@/shared/lib/types/discount.types";
import { getSessionToken } from "@/shared/lib/utils/session-token.util";

import { serverMessages } from "../constants/server-messages.constant";
import { createEditProductSchema } from "../schemas/product.schema";
import type { TProductActionResult } from "../types/product.types";
import { parseProductGallery } from "../../../../../shared/lib/utils/product-gallery.util";

function getTextField(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

export async function updateProductAction(
  id: string,
  formData: FormData,
): Promise<TProductActionResult> {
  const current = await getProductById(id, { cache: "no-store" });
  if (!current) return { success: false, error: { key: "request-failed" } };

  const cover = formData.get("cover");
  const newGallery = formData
    .getAll("gallery")
    .filter((item): item is File => item instanceof File);

  const originalGallery = parseProductGallery(current.gallery ?? []);

  const keptGallery = [
    ...new Set(
      formData
        .getAll("keptGallery")
        .filter((item): item is string => typeof item === "string")
        .filter((url) => originalGallery.includes(url)),
    ),
  ];

  const discountText = getTextField(formData, "discount");

  const result = createEditProductSchema(serverMessages, {
    hasExistingCover: Boolean(current.cover),
    hasExistingGallery: keptGallery.length > 0,
  }).safeParse({
    title: getTextField(formData, "title"),
    description: getTextField(formData, "description"),
    price: Number(getTextField(formData, "price")),
    discount: discountText ? Number(discountText) : undefined,
    discountType: getTextField(formData, "discountType"),
    stock: Number(getTextField(formData, "stock")),
    categoryId: getTextField(formData, "categoryId"),
    occasionId: getTextField(formData, "occasionId"),
    cover: cover instanceof File && cover.size > 0 ? cover : undefined,
    gallery: newGallery,
  });

  if (!result.success) {
    return {
      success: false,
      error: {
        key: "validation-failed",
        fieldPaths: result.error.issues.map((issue) => issue.path.join(".")),
      },
    };
  }

  const session = await getSessionToken();
  const accessToken = session?.accessToken;
  if (!accessToken) return { success: false, error: { key: "unauthorized" } };

  try {
    const data = result.data;
    const newCoverUrl = data.cover
      ? await uploadProductImage(data.cover, accessToken)
      : undefined;
    const uploadedUrls = await Promise.all(
      data.gallery.map((file) => uploadProductImage(file, accessToken)),
    );

    const finalGallery = [...keptGallery, ...uploadedUrls];
    const galleryChanged =
      finalGallery.length !== originalGallery.length ||
      finalGallery.some((url, i) => url !== originalGallery[i]);

    const hadDiscount =
      current.discountValue !== null && Number(current.discountValue) > 0;

    const discountPayload =
      data.discount !== undefined
        ? {
            discountType: data.discountType as TDiscountType,
            discountValue: data.discount,
          }
        : hadDiscount
          ? { discountValue: 0 }
          : {};

    const product = await updateProduct(
      id,
      {
        title: data.title,
        description: data.description,
        price: Number(data.price),
        stock: Number(data.stock),
        categoryId: data.categoryId,
        occasionIds: [data.occasionId],
        ...discountPayload,
        ...(newCoverUrl ? { cover: newCoverUrl } : {}),
        ...(galleryChanged ? { gallery: finalGallery } : {}),
      },
      accessToken,
    );

    revalidatePath("/[locale]/dashboard/products", "page");
    updateTag(PRODUCTS_TAG);
    updateTag(`${PRODUCTS_TAG}:${id}`);
    return { success: true, product };
  } catch (error) {
    if (error instanceof ApiError) {
      return {
        success: false,
        error: {
          key:
            error.code === 401
              ? "unauthorized"
              : error.code === 403
                ? "forbidden"
                : "request-failed",
          fieldPaths: error.fieldPaths,
        },
      };
    }
    return { success: false, error: { key: "request-failed" } };
  }
}

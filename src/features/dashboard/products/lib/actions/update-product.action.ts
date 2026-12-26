"use server";

import { revalidatePath, updateTag } from "next/cache";

import { ApiError } from "@/shared/lib/apis/fetch.api";
import { getProductById, updateProduct } from "@/shared/lib/apis/products.api";
import { ADMIN_ROLES } from "@/shared/lib/constants/role.constant";
import { PRODUCTS_TAG } from "@/shared/lib/constants/tags.constant";
import { can } from "@/shared/lib/utils/role.util";
import { getSessionToken } from "@/shared/lib/utils/session-token.util";

import { serverMessages } from "../constants/server-messages.constant";
import { createEditProductSchema } from "../schemas/product.schema";
import type { TProductActionResult } from "../types/product-form.types";
import { parseProductGallery } from "@/shared/lib/utils/product-gallery.util";

function getTextField(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

export async function updateProductAction(
  id: string,
  formData: FormData,
): Promise<TProductActionResult> {
  const session = await getSessionToken();
  const accessToken = session?.accessToken;
  if (!accessToken) {
    return { success: false, error: { key: "unauthorized" } };
  }
  if (!can(session.role ?? session.user?.role, ADMIN_ROLES)) {
    return { success: false, error: { key: "forbidden" } };
  }

  const current = await getProductById(id, { cache: "no-store" });
  if (!current) return { success: false, error: { key: "request-failed" } };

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

  const result = createEditProductSchema(serverMessages).safeParse({
    title: getTextField(formData, "title"),
    description: getTextField(formData, "description"),
    price: Number(getTextField(formData, "price")),
    discount: discountText ? Number(discountText) : undefined,
    discountType: getTextField(formData, "discountType"),
    stock: Number(getTextField(formData, "stock")),
    categoryId: getTextField(formData, "categoryId"),
    occasionId: getTextField(formData, "occasionId"),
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

  try {
    const data = result.data;
    const finalGallery = keptGallery;
    const galleryChanged =
      finalGallery.length !== originalGallery.length ||
      finalGallery.some((url, i) => url !== originalGallery[i]);

    const hadDiscount =
      current.discountValue !== null && Number(current.discountValue) > 0;

    const discountPayload =
      data.discount !== undefined
        ? {
            discountType: data.discountType,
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

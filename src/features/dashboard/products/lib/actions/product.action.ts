"use server";

import { revalidatePath, updateTag } from "next/cache";
import { z } from "zod";

import { ApiError } from "@/shared/lib/apis/fetch.api";
import { deleteProduct } from "@/shared/lib/apis/products.api";
import { ADMIN_ROLES } from "@/shared/lib/constants/role.constant";
import { can } from "@/shared/lib/utils/role.util";
import { getSessionToken } from "@/shared/lib/utils/session-token.util";
import { PRODUCTS_TAG } from "@/shared/lib/constants/tags.constant";
import { addProduct } from "@/shared/lib/apis/products.api";
import { uploadProductImage } from "@/shared/lib/apis/products.api";
import { serverMessages } from "../constants/server-messages.constant";
import { createAddProductSchema } from "../schemas/product.schema";
import type { TProductActionResult } from "../types/product.types";
import { TDiscountType } from "@/shared/lib/types/discount.types";
const deleteProductSchema = z.string().uuid();

export interface TDeleteProductActionResult {
  success: boolean;
  message: string;
  code?: number;
}

export async function deleteProductAction(
  id: string,
): Promise<TDeleteProductActionResult> {
  const validation = deleteProductSchema.safeParse(id);

  if (!validation.success) {
    return {
      success: false,
      message: "Invalid product ID",
      code: 400,
    };
  }

  const session = await getSessionToken();
  const accessToken = session?.accessToken;

  if (!accessToken) {
    return {
      success: false,
      message: "Unauthorized",
      code: 401,
    };
  }

  if (!can(session.role ?? session.user?.role, ADMIN_ROLES)) {
    return {
      success: false,
      message: "Forbidden",
      code: 403,
    };
  }

  try {
    await deleteProduct(accessToken, validation.data);

    updateTag(PRODUCTS_TAG);
    revalidatePath("/[locale]/dashboard/products", "page");

    return {
      success: true,
      message: "Product deleted successfully",
    };
  } catch (error) {
    if (error instanceof ApiError) {
      return {
        success: false,
        message: error.message,
        code: error.code,
      };
    }

    return {
      success: false,
      message: "Failed to delete product",
    };
  }
}

function getTextField(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

export async function addProductAction(
  formData: FormData,
): Promise<TProductActionResult> {
  const cover = formData.get("cover");
  const gallery = formData
    .getAll("gallery")
    .filter((item): item is File => item instanceof File);
  const discountText = getTextField(formData, "discount");

  const values = {
    title: getTextField(formData, "title"),
    description: getTextField(formData, "description"),
    price: Number(getTextField(formData, "price")),
    discount: discountText ? Number(discountText) : undefined,
    discountType: getTextField(formData, "discountType"),
    stock: Number(getTextField(formData, "stock")),
    categoryId: getTextField(formData, "categoryId"),
    occasionId: getTextField(formData, "occasionId"),
    cover: cover instanceof File ? cover : undefined,
    gallery,
  };

  const schema = createAddProductSchema(serverMessages);
  const result = schema.safeParse(values);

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
  if (!accessToken) {
    return { success: false, error: { key: "unauthorized" } };
  }

  try {
    if (!result.data.cover) {
      return {
        success: false,
        error: { key: "validation-failed", fieldPaths: ["cover"] },
      };
    }

    const coverUrl = await uploadProductImage(result.data.cover, accessToken);
    const galleryUrls = await Promise.all(
      result.data.gallery.map((file) => uploadProductImage(file, accessToken)),
    );

    const discount = result.data.discount;

    const product = await addProduct(
      {
        title: result.data.title,
        description: result.data.description,
        price: Number(result.data.price),
        stock: Number(result.data.stock),
        categoryId: result.data.categoryId,
        occasionIds: [result.data.occasionId],
        cover: coverUrl,
        gallery: galleryUrls,
        ...(discount !== undefined
          ? {
              discountType: result.data.discountType as TDiscountType,
              discountValue: discount,
            }
          : {}),
      },
      accessToken,
    );

    revalidatePath("/[locale]/dashboard/products", "page");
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

"use server";

import { revalidatePath, updateTag } from "next/cache";
import { deleteProduct } from "@/shared/lib/apis/products.api";
import { z } from "zod";
import { ApiError } from "@/shared/lib/apis/fetch.api";
import { addProduct } from "@/shared/lib/apis/products.api";
import { uploadImage } from "@/shared/lib/apis/upload.api";
import { PRODUCTS_TAG } from "@/shared/lib/constants/tags.constant";
import { ADMIN_ROLES } from "@/shared/lib/constants/role.constant";
import { can } from "@/shared/lib/utils/role.util";
import { getSessionToken } from "@/shared/lib/utils/session-token.util";

import { PRODUCT_GALLERY_MAX_COUNT } from "../constants/product.constant";
import { createAddProductSchema } from "../schemas/product.schema";
import type { TProductActionResult } from "../types/product-form.types";
const deleteProductSchema = z.string().uuid();

export interface TDeleteProductActionResult {
  success: boolean;
  message: string;
  code?: number;
}
const serverMessages = {
  titleRequired: "Product title is required",
  descriptionRequired: "Product description is required",
  priceInvalid: "Please enter a valid price",
  discountInvalid: "Please enter a valid discount",
  discountRange: "Discount must be between 0 and 100",
  discountExceedsPrice: "Fixed discount cannot exceed the product price",
  quantityRequired: "Product quantity is required",
  quantityInvalid: "Please enter a valid quantity",
  categoryRequired: "Please select a category",
  occasionRequired: "Please select an occasion",
  coverRequired: "Product cover is required",
  galleryRequired: "Product gallery images are required",
  galleryLimit: `You can select up to ${PRODUCT_GALLERY_MAX_COUNT} gallery images`,
  imageSize: "Image must be 5MB or less",
  imageTotalSize: "Cover and gallery images must total less than 25MB",
  imageType: "Image must be a JPEG, PNG, GIF, or WebP file",
};

function getTextField(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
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

export async function addProductAction(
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

  try {
    if (!result.data.cover) {
      return {
        success: false,
        error: { key: "validation-failed", fieldPaths: ["cover"] },
      };
    }

    const coverUrl = await uploadImage(
      result.data.cover,
      accessToken,
      "Failed to upload product image",
    );
    const galleryUrls = await Promise.all(
      result.data.gallery.map((file) =>
        uploadImage(file, accessToken, "Failed to upload product image"),
      ),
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
              discountType: result.data.discountType,
              discountValue: discount,
            }
          : {}),
      },
      accessToken,
    );

    revalidatePath("/[locale]/dashboard/products", "page");
    updateTag(PRODUCTS_TAG);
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

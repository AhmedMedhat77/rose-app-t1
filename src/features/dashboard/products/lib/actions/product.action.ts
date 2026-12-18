"use server";

import { revalidatePath } from "next/cache";

import { ApiError } from "@/shared/lib/apis/fetch.api";
import { addProduct, uploadProductImage } from "@/shared/lib/apis/products.api";
import { getSessionToken } from "@/shared/lib/utils/session-token.util";

import { createProductSchema } from "../schemas/product.schema";
import type {
  TProductActionResult,
  TProductFormValues,
} from "../types/product.types";

const serverMessages = {
  titleRequired: "Product title is required",
  descriptionRequired: "Product description is required",
  priceInvalid: "Please enter a valid price",
  discountInvalid: "Please enter a valid discount",
  discountRange: "Discount must be between 0 and 100",
  quantityRequired: "Product quantity is required",
  quantityInvalid: "Please enter a valid quantity",
  categoryRequired: "Please select a category",
  occasionRequired: "Please select an occasion",
  coverRequired: "Product cover is required",
  galleryRequired: "Product gallery images are required",
  imageSize: "Image must be 5MB or less",
  imageType: "Image must be a JPEG, PNG, GIF, or WebP file",
};

export async function addProductAction(
  formData: FormData,
): Promise<TProductActionResult> {
  const cover = formData.get("cover");
  const gallery = formData
    .getAll("gallery")
    .filter((item): item is File => item instanceof File);

  const values: TProductFormValues = {
    title:
      typeof formData.get("title") === "string"
        ? String(formData.get("title"))
        : "",
    description:
      typeof formData.get("description") === "string"
        ? String(formData.get("description"))
        : "",
    price:
      typeof formData.get("price") === "string"
        ? String(formData.get("price"))
        : "",
    discount:
      typeof formData.get("discount") === "string"
        ? String(formData.get("discount"))
        : "",
    discountType: "PERCENT",
    stock:
      typeof formData.get("stock") === "string"
        ? String(formData.get("stock"))
        : "",
    categoryId:
      typeof formData.get("categoryId") === "string"
        ? String(formData.get("categoryId"))
        : "",
    occasionId:
      typeof formData.get("occasionId") === "string"
        ? String(formData.get("occasionId"))
        : "",
    cover: cover instanceof File ? cover : undefined,
    gallery,
  };

  const schema = createProductSchema(serverMessages, { mode: "add" });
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

    const discount =
      result.data.discount.trim() === ""
        ? undefined
        : Number(result.data.discount);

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
          ? { discountType: "PERCENT" as const, discountValue: discount }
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

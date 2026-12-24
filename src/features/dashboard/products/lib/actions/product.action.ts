"use server";

import { revalidatePath, updateTag } from "next/cache";
import { z } from "zod";

import { ApiError } from "@/shared/lib/apis/fetch.api";
import { deleteProduct } from "@/shared/lib/apis/products.api";
import { ADMIN_ROLES } from "@/shared/lib/constants/role.constant";
import { can } from "@/shared/lib/utils/role.util";
import { getSessionToken } from "@/shared/lib/utils/session-token.util";
import { PRODUCTS_TAG } from "@/shared/lib/constants/tags.constant";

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

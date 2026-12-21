"use server";

import { getSessionToken } from "@/shared/lib/utils/session-token.util";
import { ApiError } from "@/shared/lib/apis/fetch.api";
import { deleteProduct } from "@/shared/lib/apis/products.api";

export interface TDeleteProductActionResult {
  success: boolean;
  message: string;
  code?: number;
}

export async function deleteProductAction(
  id: string,
): Promise<TDeleteProductActionResult> {
  if (!id.trim()) {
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

  try {
    await deleteProduct(accessToken, id);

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

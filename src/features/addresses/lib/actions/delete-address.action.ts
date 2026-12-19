"use server";

import { getServerSession } from "next-auth";

import { authOptions } from "@/auth";
import { ApiError } from "@/shared/lib/apis/fetch.api";

import { deleteAddress } from "../apis/addresses.api";
import type { TAddressActionResult } from "../types/addresses.types";

export async function deleteAddressAction(
  id: string,
): Promise<TAddressActionResult> {
  if (!id.trim()) {
    return {
      success: false,
      message: "Invalid address ID",
      code: 400,
    };
  }

  const session = await getServerSession(authOptions);
  const accessToken = session?.accessToken;

  if (!accessToken) {
    return {
      success: false,
      message: "Unauthorized",
      code: 401,
    };
  }

  try {
    await deleteAddress(accessToken, id);

    return {
      success: true,
      message: "Address deleted successfully",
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
      message: "Failed to delete address",
    };
  }
}

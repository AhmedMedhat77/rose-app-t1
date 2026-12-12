"use server";

import { getServerSession } from "next-auth";

import { authOptions } from "@/auth";
import { ApiError } from "@/shared/lib/apis/fetch.api";

import { updateAddress } from "../apis/addresses.api";
import { updateAddressPayloadSchema } from "../schemas/addresses.schema";
import type {
  TAddressActionResult,
  TUpdateAddressPayload,
} from "../types/addresses.types";

export async function updateAddressAction(
  id: string,
  payload: TUpdateAddressPayload,
): Promise<TAddressActionResult> {
  if (!id.trim()) {
    return {
      success: false,
      message: "Invalid address ID",
      code: 400,
    };
  }

  const validation = updateAddressPayloadSchema.safeParse(payload);

  if (!validation.success) {
    return {
      success: false,
      message: "Invalid address data",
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
    await updateAddress(accessToken, id, validation.data);

    return {
      success: true,
      message: "Address updated successfully",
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
      message: "Failed to update address",
    };
  }
}

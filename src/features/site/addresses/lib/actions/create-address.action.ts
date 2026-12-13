"use server";

import { getServerSession } from "next-auth";

import { authOptions } from "@/auth";
import { ApiError } from "@/shared/lib/apis/fetch.api";

import { createAddress } from "../apis/addresses.api";
import { addressPayloadSchema } from "../schemas/addresses.schema";
import type {
  TAddressActionResult,
  TCreateAddressPayload,
} from "../types/addresses.types";

export async function createAddressAction(
  payload: TCreateAddressPayload,
): Promise<TAddressActionResult> {
  const validation = addressPayloadSchema.safeParse(payload);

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
    await createAddress(accessToken, validation.data);

    return {
      success: true,
      message: "Address created successfully",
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
      message: "Failed to create address",
    };
  }
}

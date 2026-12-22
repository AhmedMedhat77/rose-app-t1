"use server";

import { createAddress } from "../apis/addresses.api";
import { runAddressAction } from "../utils/address-action.util";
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

  return runAddressAction({
    mutate: (accessToken) => createAddress(accessToken, validation.data),
    successMessage: "Address created successfully",
    failureMessage: "Failed to create address",
  });
}

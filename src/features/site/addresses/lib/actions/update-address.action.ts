"use server";

import { updateAddress } from "../apis/addresses.api";
import { runAddressAction } from "../utils/address-action.util";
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

  return runAddressAction({
    mutate: (accessToken) => updateAddress(accessToken, id, validation.data),
    successMessage: "Address updated successfully",
    failureMessage: "Failed to update address",
  });
}

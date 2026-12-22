"use server";

import { deleteAddress } from "../apis/addresses.api";
import { runAddressAction } from "../utils/address-action.util";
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

  return runAddressAction({
    mutate: (accessToken) => deleteAddress(accessToken, id),
    successMessage: "Address deleted successfully",
    failureMessage: "Failed to delete address",
  });
}

import { IApiResponse } from "@/shared/lib/types/api";
import type {
  IAddressesPayload,
  IAddress,
} from "@/shared/lib/types/address.types";

export async function fetchAddresses(
  signal?: AbortSignal,
): Promise<IAddress[]> {
  const response = await fetch("/api/addresses", { signal });

  const result: IApiResponse<IAddressesPayload> = await response.json();

  if (!response.ok || !result.status || !result.payload?.addresses) {
    throw new Error(result.message || "Unable to fetch addresses");
  }

  return result.payload.addresses;
}

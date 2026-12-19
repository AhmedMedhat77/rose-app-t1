import { IApiResponse } from "@/shared/lib/types/api";
import type { IAddressesPayload, IAddress } from "../types/addresses.types";

export async function getAddresses(): Promise<IAddress[]> {
  const response = await fetch("/api/addresses");

  const result: IApiResponse<IAddressesPayload> = await response.json();

  if (!response.ok || !result.status || !result.payload?.addresses) {
    throw new Error(result.message || "Unable to fetch addresses");
  }

  return result.payload.addresses;
}

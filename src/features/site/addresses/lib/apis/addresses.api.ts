import "server-only";

import { ApiError, apiFetch } from "@/shared/lib/apis/fetch.api";

import type {
  IAddressPayload,
  IAddressesPayload,
} from "@/shared/lib/types/address.types";
import type {
  TCreateAddressPayload,
  TUpdateAddressPayload,
} from "../types/addresses.types";

export async function getAddresses() {
  return apiFetch<IAddressesPayload>("/addresses", {
    auth: true,
    cache: "no-store",
  });
}

export async function createAddress(
  accessToken: string,
  payload: TCreateAddressPayload,
): Promise<void> {
  const response = await apiFetch<IAddressPayload>("/addresses", {
    method: "POST",
    auth: accessToken,
    body: payload,
  });

  if (!response.payload?.address) {
    throw new ApiError(500, "Failed to create address");
  }
}

export async function updateAddress(
  accessToken: string,
  id: string,
  payload: TUpdateAddressPayload,
): Promise<void> {
  const response = await apiFetch<IAddressPayload>(
    `/addresses/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      auth: accessToken,
      body: payload,
    },
  );

  if (!response.payload?.address) {
    throw new ApiError(500, "Failed to update address");
  }
}

export async function deleteAddress(
  accessToken: string,
  id: string,
): Promise<void> {
  await apiFetch<unknown>(`/addresses/${encodeURIComponent(id)}`, {
    method: "DELETE",
    auth: accessToken,
  });
}

"use client";

import { useQuery } from "@tanstack/react-query";
import { addressesKeys } from "@/shared/lib/constants/addresses-keys.constant";
import { fetchAddresses } from "../lib/apis/addresses-query";

export function useAddresses(options?: { enabled?: boolean }) {
  return useQuery({
    queryKey: addressesKeys.lists(),
    queryFn: ({ signal }) => fetchAddresses(signal),
    enabled: options?.enabled ?? true,
  });
}

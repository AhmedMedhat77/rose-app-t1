"use client";

import { useQuery } from "@tanstack/react-query";
import { addressesKeys } from "../lib/constants/addresses-keys.constant";
import { getAddresses } from "../lib/apis/addresses-query";

export function useAddresses(options?: { enabled?: boolean }) {
  return useQuery({
    queryKey: addressesKeys.lists(),
    queryFn: getAddresses,
    enabled: options?.enabled ?? true,
  });
}

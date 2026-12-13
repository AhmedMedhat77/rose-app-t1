"use client";

import { useQuery } from "@tanstack/react-query";
import { addressesKeys } from "../lib/constant/addresses.keys";
import { getAddresses } from "../lib/apis/addresses-query.api";

export function useAddresses(options?: { enabled?: boolean }) {
  return useQuery({
    queryKey: addressesKeys.lists(),
    queryFn: getAddresses,
    enabled: options?.enabled ?? true,
  });
}

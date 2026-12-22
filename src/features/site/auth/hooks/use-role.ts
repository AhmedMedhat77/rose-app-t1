"use client";

import type { ROLE } from "@/shared/lib/constants/role.constant";
import { can } from "@/shared/lib/utils/role.util";
import { useSession } from "next-auth/react";

export function useRole() {
  const { data: session, status } = useSession();
  const role = session?.user?.role;

  return {
    role,
    status,
    isLoading: status === "loading",
    can: (allowedRoles: readonly ROLE[]) => can(role, allowedRoles),
  };
}

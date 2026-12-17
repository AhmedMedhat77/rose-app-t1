"use client";

import { can } from "@/shared/lib/utils/role.util";
import { useSession } from "next-auth/react";

export function useRole() {
  const { data: session, status } = useSession();
  const role = session?.user?.role;

  return {
    role,
    status,
    isLoading: status === "loading",
    can: (allowedRoles: string[]) => can(role, allowedRoles),
  };
}

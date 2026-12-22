import type { ROLE } from "@/shared/lib/constants/role.constant";

export function can(
  role: ROLE | undefined,
  allowedRoles: readonly ROLE[],
): boolean {
  return role !== undefined && allowedRoles.includes(role);
}

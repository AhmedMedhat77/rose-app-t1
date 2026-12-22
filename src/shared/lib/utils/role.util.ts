export const ADMIN_ROLES = ["ADMIN", "SUPER_ADMIN"];

export function can(role: string | undefined, allowedRoles: string[]): boolean {
  return allowedRoles.includes(role ?? "");
}

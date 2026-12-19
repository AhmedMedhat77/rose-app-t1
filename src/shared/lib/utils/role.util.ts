export function can(role: string | undefined, allowedRoles: string[]): boolean {
  return allowedRoles.includes(role ?? "");
}

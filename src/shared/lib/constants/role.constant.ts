export enum ROLE {
  USER = "USER",
  ADMIN = "ADMIN",
  SUPER_ADMIN = "SUPER_ADMIN",
}

export const ADMIN_ROLES = [ROLE.ADMIN, ROLE.SUPER_ADMIN] as const;

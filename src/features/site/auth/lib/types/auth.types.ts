import type { ROLE } from "@/shared/lib/constants/role.constant";

export enum GENDER {
  MALE = "MALE",
  FEMALE = "FEMALE",
}

export interface IUser {
  id: string;
  username: string;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  gender?: GENDER;
  photo?: string;
  emailVerified: boolean;
  phoneVerified: boolean;
  role: ROLE;
  createdAt: string;
  updatedAt: string;
}

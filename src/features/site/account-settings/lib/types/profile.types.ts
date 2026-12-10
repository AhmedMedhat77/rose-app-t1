import type { z } from "zod";

import type { UserProfile } from "@/shared/lib/types/profile.types";

import type { createProfileSchema } from "../schemas/profile.schema";

export type { UserProfile } from "@/shared/lib/types/profile.types";

export type ProfileFormValues = z.infer<ReturnType<typeof createProfileSchema>>;

/** Body of PATCH /api/users/profile. `photo` is the temp path returned by POST /api/upload. */
export interface UpdateProfilePayload {
  firstName: string;
  lastName: string;
  phone: string;
  photo?: string;
}

export type UpdateProfileActionResult =
  | { success: true; user: UserProfile }
  | { success: false; message: string; code?: number };

export type DeleteAccountActionResult =
  { success: true } | { success: false; message: string; code?: number };

export class ProfileActionError extends Error {
  readonly code?: number;

  constructor(message: string, code?: number) {
    super(message);
    this.name = "ProfileActionError";
    this.code = code;
  }
}

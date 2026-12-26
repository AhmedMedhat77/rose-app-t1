"use server";

import { getSessionToken } from "@/shared/lib/utils/session-token.util";
import { ApiError } from "@/shared/lib/apis/fetch.api";
import { uploadImage } from "@/shared/lib/apis/upload.api";

import { deleteAccount, updateProfile } from "@/shared/lib/apis/profile.api";
import { createProfileSchema } from "../schemas/profile.schema";
import type {
  DeleteAccountActionResult,
  ProfileFormValues,
  UpdateProfileActionResult,
} from "../types/profile.types";

const profileActionSchema = createProfileSchema({
  firstNameRequired: "Invalid first name",
  firstNameTooShort: "Invalid first name",
  firstNameTooLong: "Invalid first name",
  lastNameRequired: "Invalid last name",
  lastNameTooShort: "Invalid last name",
  lastNameTooLong: "Invalid last name",
  phoneInvalid: "Invalid phone",
  fileSizeExceeded: "Invalid photo",
  invalidFileType: "Invalid photo",
});

function failed(error: unknown): {
  success: false;
  message: string;
  code?: number;
} {
  if (error instanceof ApiError) {
    return {
      success: false,
      message: error.message,
    };
  }

  return { success: false, message: "Request failed" };
}

async function readAccessToken() {
  return (await getSessionToken())?.accessToken;
}

export async function updateProfileAction(
  values: ProfileFormValues,
): Promise<UpdateProfileActionResult> {
  const parsed = profileActionSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, message: "Invalid data" };
  }

  const accessToken = await readAccessToken();
  if (!accessToken) {
    return { success: false, message: "Unauthorized", code: 401 };
  }

  try {
    const photo = parsed.data.photo
      ? await uploadImage(
          parsed.data.photo,
          accessToken,
          "Failed to upload photo",
        )
      : undefined;

    const user = await updateProfile(accessToken, {
      firstName: parsed.data.firstName,
      lastName: parsed.data.lastName,
      phone: parsed.data.phone,
      ...(photo ? { photo } : {}),
    });

    return { success: true, user };
  } catch (error) {
    return failed(error);
  }
}

export async function deleteAccountAction(): Promise<DeleteAccountActionResult> {
  const accessToken = await readAccessToken();
  if (!accessToken) {
    return { success: false, message: "Unauthorized", code: 401 };
  }

  try {
    await deleteAccount(accessToken);
    return { success: true };
  } catch (error) {
    return failed(error);
  }
}

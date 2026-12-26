"use server";

import { revalidatePath, updateTag } from "next/cache";

import { ApiError } from "@/shared/lib/apis/fetch.api";
import {
  addOccasion,
  deleteOccasion,
  updateOccasion,
} from "@/shared/lib/apis/occasions.api";
import { OCCASIONS_TAG } from "@/shared/lib/constants/tags.constant";
import { ADMIN_ROLES, can } from "@/shared/lib/utils/role.util";
import { getSessionToken } from "@/shared/lib/utils/session-token.util";

import { createOccasionSchema } from "../schemas/occasion.schema";
import type {
  TOccasionActionErrorKey,
  TOccasionActionResult,
} from "../types/occasion-management.types";

function toErrorKey(error: unknown): TOccasionActionErrorKey {
  if (!(error instanceof ApiError)) return "request-failed";
  if (error.code === 401) return "unauthorized";
  if (error.code === 403) return "forbidden";
  if (error.fieldPaths.includes("image")) return "occasion-image-invalid";
  return "request-failed";
}

function assertValidOccasionId(id: string) {
  if (
    typeof id !== "string" ||
    !id ||
    id.trim() !== id ||
    id === "." ||
    id === ".." ||
    id.includes("/") ||
    id.includes("\\")
  ) {
    throw new ApiError(400, "Invalid occasion id");
  }
}

function assertValidOccasion(formData: FormData, mode: "add" | "edit") {
  const schema = createOccasionSchema(
    {
      titleRequired: "",
      descriptionRequired: "",
      imgRequired: "",
      imgSize: "",
      imgType: "",
    },
    { mode },
  );
  const { success } = schema.safeParse({
    title: formData.get("title"),
    description: formData.get("description") ?? undefined,
    img: formData.get("image") ?? undefined,
  });

  if (!success) throw new ApiError(400, "Invalid occasion data");
}

async function withAdminToken(
  task: (accessToken: string) => Promise<void>,
): Promise<TOccasionActionResult> {
  const session = await getSessionToken();
  const accessToken = session?.accessToken;

  if (!accessToken) {
    return { success: false, error: { key: "unauthorized" } };
  }
  if (!can(session.role ?? session.user?.role, ADMIN_ROLES)) {
    return { success: false, error: { key: "forbidden" } };
  }

  try {
    await task(accessToken);
    revalidatePath("/[locale]/dashboard/occasions", "page");
    updateTag(OCCASIONS_TAG);
    return { success: true };
  } catch (error) {
    if (error instanceof ApiError) {
      console.error("[occasion action] API request failed", {
        code: error.code,
        message: error.message,
        fieldPaths: error.fieldPaths,
      });
    } else {
      console.error("[occasion action] Unexpected mutation error", error);
    }

    return { success: false, error: { key: toErrorKey(error) } };
  }
}

export async function addOccasionAction(formData: FormData) {
  return withAdminToken((token) => {
    assertValidOccasion(formData, "add");
    return addOccasion(formData, token);
  });
}

export async function updateOccasionAction(id: string, formData: FormData) {
  return withAdminToken((token) => {
    assertValidOccasionId(id);
    assertValidOccasion(formData, "edit");
    return updateOccasion(id, formData, token);
  });
}

export async function deleteOccasionAction(id: string) {
  return withAdminToken((token) => {
    assertValidOccasionId(id);
    return deleteOccasion(id, token);
  });
}

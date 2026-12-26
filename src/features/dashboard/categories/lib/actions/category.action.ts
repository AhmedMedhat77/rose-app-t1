"use server";

import { revalidatePath, updateTag } from "next/cache";

import { ApiError } from "@/shared/lib/apis/fetch.api";
import { CATEGORIES_TAG } from "@/shared/lib/constants/tags.constant";
import { ADMIN_ROLES, can } from "@/shared/lib/utils/role.util";
import { getSessionToken } from "@/shared/lib/utils/session-token.util";

import { assertValidResourceId } from "../../../lib/utils/resource-id.util";
import { createCategorySchema } from "../schemas/category.schema";

import type {
  TCategoryActionErrorKey,
  TCategoryActionResult,
} from "../types/category-management.types";
import {
  addCategory,
  deleteCategory,
  updateCategory,
} from "@/shared/lib/apis/categories.api";

function toErrorKey(error: unknown): TCategoryActionErrorKey {
  if (!(error instanceof ApiError)) return "request-failed";
  if (error.code === 401) return "unauthorized";
  if (error.code === 403) return "forbidden";
  return "request-failed";
}

function assertValidCategory(formData: FormData, mode: "add" | "edit") {
  // Messages stay on the server: the client only receives an error key.
  const schema = createCategorySchema(
    { titleRequired: "", imgRequired: "", imgSize: "", imgType: "" },
    { mode },
  );
  const { success } = schema.safeParse({
    title: formData.get("title"),
    img: formData.get("image") ?? undefined,
  });

  if (!success) throw new ApiError(400, "Invalid category data");
}

async function withAdminToken(
  task: (accessToken: string) => Promise<void>,
): Promise<TCategoryActionResult> {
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
    revalidatePath("/[locale]/dashboard/categories", "page");
    updateTag(CATEGORIES_TAG);
    return { success: true };
  } catch (error) {
    return { success: false, error: { key: toErrorKey(error) } };
  }
}

export async function addCategoryAction(formData: FormData) {
  return withAdminToken((token) => {
    assertValidCategory(formData, "add");
    return addCategory(formData, token);
  });
}

export async function updateCategoryAction(id: string, formData: FormData) {
  return withAdminToken((token) => {
    assertValidResourceId(id, "category");
    assertValidCategory(formData, "edit");
    return updateCategory(id, formData, token);
  });
}

export async function deleteCategoryAction(id: string) {
  return withAdminToken((token) => {
    assertValidResourceId(id, "category");
    return deleteCategory(id, token);
  });
}

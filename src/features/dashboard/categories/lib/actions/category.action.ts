"use server";

import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";

import { authOptions } from "@/auth";
import { ApiError } from "@/shared/lib/apis/fetch.api";

import type { TCategoryActionResult } from "../../types/categories.types";
import {
  addCategory,
  deleteCategory,
  updateCategory,
} from "../apis/categories.api";

async function withToken(
  task: (accessToken: string) => Promise<void>,
): Promise<TCategoryActionResult> {
  const session = await getServerSession(authOptions);
  const accessToken = session?.accessToken;

  if (!accessToken) {
    return { success: false, error: { key: "unauthorized" } };
  }

  try {
    await task(accessToken);
    revalidatePath("/[locale]/dashboard/categories", "page");
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: {
        key:
          error instanceof ApiError && error.code === 401
            ? "unauthorized"
            : "request-failed",
      },
    };
  }
}

export async function addCategoryAction(formData: FormData) {
  return withToken((token) => addCategory(formData, token));
}

export async function updateCategoryAction(id: string, formData: FormData) {
  return withToken((token) => updateCategory(id, formData, token));
}

export async function deleteCategoryAction(id: string) {
  return withToken((token) => deleteCategory(id, token));
}

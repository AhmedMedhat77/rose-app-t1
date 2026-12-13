"use server";

import { getServerSession } from "next-auth";

import { authOptions } from "@/auth";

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

  if (!accessToken) return { success: false, message: "Unauthorized" };

  try {
    await task(accessToken);
    return { success: true };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Request failed",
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

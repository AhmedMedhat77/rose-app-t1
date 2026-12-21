import { z } from "zod";

import { createCategorySchema } from "../lib/schemas/category.schema";

export interface CategoriesQueryProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}
export type TCategoryFormValues = z.infer<
  ReturnType<typeof createCategorySchema>
>;
export type TCategoryActionErrorKey =
  "unauthorized" | "forbidden" | "request-failed";
export type TCategoryActionError = { key: TCategoryActionErrorKey };
export type TCategoryActionResult =
  { success: true } | { success: false; error: TCategoryActionError };

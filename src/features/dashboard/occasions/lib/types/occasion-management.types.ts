import { z } from "zod";

import { createOccasionSchema } from "../schemas/occasion.schema";

export interface OccasionsQueryProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export type TOccasionFormValues = z.infer<
  ReturnType<typeof createOccasionSchema>
>;
export type TOccasionActionErrorKey =
  "unauthorized" | "forbidden" | "request-failed" | "occasion-image-invalid";
export type TOccasionActionError = { key: TOccasionActionErrorKey };
export type TOccasionActionResult =
  { success: true } | { success: false; error: TOccasionActionError };

import type { z } from "zod";

import type { IProduct } from "@/shared/lib/types/product.types";
import type { createProductSchema } from "../schemas/product.schema";

export type TProductFormValues = z.infer<
  ReturnType<typeof createProductSchema>
>;

export interface TProductSelectOption {
  value: string;
  label: string;
}

export type TProductSelectState =
  | { status: "loading"; options: [] }
  | { status: "loaded"; options: TProductSelectOption[] }
  | { status: "error"; options: [] }
  | { status: "empty"; options: [] };

export type TProductActionErrorKey =
  "unauthorized" | "forbidden" | "request-failed" | "validation-failed";

export interface TProductActionError {
  key: TProductActionErrorKey;
  fieldPaths?: string[];
}

export type TProductActionResult =
  | { success: true; product: IProduct }
  | { success: false; error: TProductActionError };

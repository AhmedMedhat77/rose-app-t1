import type { z } from "zod";

import type { IProduct } from "@/shared/lib/types/product.types";
import type {
  createAddProductSchema,
  createBaseProductSchema,
  createEditProductSchema,
  createProductSchema,
} from "../schemas/product.schema";

/** Shared product fields parsed by the add and edit schemas. */
export type TBaseProductFormValues = z.infer<
  ReturnType<typeof createBaseProductSchema>
>;

/** Add-mode values include cover and gallery File inputs. */
export type TAddProductFormValues = z.infer<
  ReturnType<typeof createAddProductSchema>
>;

/** Edit-mode values: shared fields plus an optional new cover and new gallery files. */
export type TEditProductFormValues = z.infer<
  ReturnType<typeof createEditProductSchema>
>;

/** What the edit form submits: the edit values plus the old gallery URLs that were kept. */
export type TEditProductSubmitValues = TEditProductFormValues & {
  keptGalleryUrls: string[];
};

/** Backward-compatible add-mode alias used by the existing add mutation. */
export type TProductFormValues = TAddProductFormValues;

/** Internal field shape used while React Hook Form combines either mode. */
export type TProductFormFields = TBaseProductFormValues & {
  cover?: File;
  gallery?: File[];
};

/** Legacy inferred alias kept for callers of the original schema factory. */
export type TProductFormSchemaValues = z.infer<
  ReturnType<typeof createProductSchema>
>;

/** Select option shape; value must match the form category or occasion ID. */
export interface TProductSelectOption {
  value: string;
  label: string;
}

/** Category or occasion select state. */
export type TProductSelectState =
  | { status: "loading"; options: [] }
  | { status: "loaded"; options: TProductSelectOption[] }
  | { status: "error"; options: [] }
  | { status: "empty"; options: [] };

/** Stable server-action error key. */
export type TProductActionErrorKey =
  "unauthorized" | "forbidden" | "request-failed" | "validation-failed";

/** Server-action error details with optional form field paths. */
export interface TProductActionError {
  key: TProductActionErrorKey;
  fieldPaths?: string[];
}

/** Add-product action result. */
export type TProductActionResult =
  | { success: true; product: IProduct }
  | { success: false; error: TProductActionError };

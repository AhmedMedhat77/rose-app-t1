import type { z } from "zod";

import type { ProductFormProduct } from "@/shared/lib/types/product";
import type {
  createAddProductSchema,
  createBaseProductSchema,
  createEditProductSchema,
} from "../schemas/product.schema";

/** Shared product fields parsed by the add and edit schemas. */
export type TBaseProductFormValues = z.infer<
  ReturnType<typeof createBaseProductSchema>
>;

/** Add-mode values include cover and gallery File inputs. */
export type TAddProductFormValues = z.infer<
  ReturnType<typeof createAddProductSchema>
>;

/** Edit-mode values contain only shared fields; image URLs are preview-only props. */
export type TEditProductFormValues = z.infer<
  ReturnType<typeof createEditProductSchema>
>;

/** Edit values plus the existing gallery URLs retained during submission. */
export type TEditProductSubmitValues = TEditProductFormValues & {
  keptGalleryUrls: string[];
};

/** Internal field shape used while React Hook Form combines either mode. */
export type TProductFormFields = TBaseProductFormValues & {
  cover?: File;
  gallery?: File[];
};

/** React Hook Form field names shared by server field error mapping. */
export type TProductFormFieldName = keyof TProductFormFields;

/** Sets a server-side validation message on a product form field. */
export type TProductFieldErrorSetter = (
  fieldName: TProductFormFieldName,
  message: string,
) => void;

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
  | { success: true; product: ProductFormProduct }
  | { success: false; error: TProductActionError };

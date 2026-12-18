import { z } from "zod";

import { PRODUCT_DISCOUNT_TYPES } from "@/shared/lib/types/product.types";

import {
  PRODUCT_IMAGE_MAX_SIZE,
  PRODUCT_IMAGE_TYPES,
  PRODUCT_MAX_DISCOUNT,
} from "../constants/product.constant";

/** Localized validation messages used by product schema factories. */
export interface TProductSchemaMessages {
  titleRequired: string;
  descriptionRequired: string;
  priceInvalid: string;
  discountInvalid: string;
  discountRange: string;
  discountExceedsPrice: string;
  quantityRequired: string;
  quantityInvalid: string;
  categoryRequired: string;
  occasionRequired: string;
  coverRequired: string;
  galleryRequired: string;
  /** Localized image-size validation message. */
  imageSize: string;
  imageType: string;
}

/** Options retained by the legacy schema factory. */
export interface TProductSchemaOptions {
  mode?: "add" | "edit";
  hasExistingCover?: boolean;
  hasExistingGallery?: boolean;
}

/** Creates validation for shared add and edit product fields. */
export function createBaseProductSchema(messages: TProductSchemaMessages) {
  const optionalNumber = z
    .union([z.number(), z.string(), z.undefined()])
    .transform((value) =>
      typeof value === "string"
        ? value.trim() === ""
          ? undefined
          : Number(value)
        : value,
    )
    .pipe(z.number({ error: messages.quantityInvalid }).optional());

  return z
    .object({
      title: z.string().trim().min(1, messages.titleRequired),
      description: z.string().trim().min(1, messages.descriptionRequired),
      price: z
        .union([z.number(), z.string()])
        .transform((value) =>
          typeof value === "string" ? Number(value) : value,
        )
        .pipe(
          z
            .number({ error: messages.priceInvalid })
            .positive({ error: messages.priceInvalid }),
        ),
      discount: z
        .union([z.number(), z.string(), z.undefined()])
        .transform((value) =>
          typeof value === "string"
            ? value.trim() === ""
              ? undefined
              : Number(value)
            : value,
        )
        .pipe(z.number({ error: messages.discountInvalid }).optional()),
      discountType: z.enum(PRODUCT_DISCOUNT_TYPES),
      stock: optionalNumber,
      categoryId: z.string().trim().min(1, messages.categoryRequired),
      occasionId: z.string().trim().min(1, messages.occasionRequired),
    })
    .superRefine((values, context) => {
      if (values.stock === undefined) {
        context.addIssue({
          code: "custom",
          path: ["stock"],
          message: messages.quantityRequired,
        });
      } else if (!Number.isInteger(values.stock) || values.stock < 0) {
        context.addIssue({
          code: "custom",
          path: ["stock"],
          message: messages.quantityInvalid,
        });
      }

      if (values.discount !== undefined) {
        if (!Number.isFinite(values.discount) || values.discount < 0) {
          context.addIssue({
            code: "custom",
            path: ["discount"],
            message: messages.discountInvalid,
          });
        } else if (
          values.discountType === "PERCENT" &&
          values.discount > PRODUCT_MAX_DISCOUNT
        ) {
          context.addIssue({
            code: "custom",
            path: ["discount"],
            message: messages.discountRange,
          });
        } else if (
          values.discountType === "FIXED" &&
          values.discount > values.price
        ) {
          context.addIssue({
            code: "custom",
            path: ["discount"],
            message: messages.discountExceedsPrice,
          });
        }
      }
    });
}

/** Creates validation for add mode, including required cover and gallery files. */
export function createAddProductSchema(messages: TProductSchemaMessages) {
  const imageSchema = z
    .instanceof(File)
    .refine((file) => file.size <= PRODUCT_IMAGE_MAX_SIZE, {
      error: messages.imageSize,
    })
    .refine(
      (file) =>
        PRODUCT_IMAGE_TYPES.includes(
          file.type as (typeof PRODUCT_IMAGE_TYPES)[number],
        ),
      {
        error: messages.imageType,
      },
    );

  return createBaseProductSchema(messages)
    .extend({
      cover: imageSchema.optional(),
      gallery: z.array(imageSchema),
    })
    .superRefine((values, context) => {
      if (!values.cover) {
        context.addIssue({
          code: "custom",
          path: ["cover"],
          message: messages.coverRequired,
        });
      }
      if (values.gallery.length === 0) {
        context.addIssue({
          code: "custom",
          path: ["gallery"],
          message: messages.galleryRequired,
        });
      }
    });
}

/** Creates validation for edit mode without image fields. */
export function createEditProductSchema(messages: TProductSchemaMessages) {
  return createBaseProductSchema(messages);
}

/** Backward-compatible name for the shared product schema factory. */
export const createProductBaseSchema = createBaseProductSchema;
/** Backward-compatible name for the add product schema factory. */
export const createProductAddSchema = createAddProductSchema;
/** Backward-compatible name for the edit product schema factory. */
export const createProductEditSchema = createEditProductSchema;

/** Creates the schema for add or edit mode. */
export function createProductSchema(
  messages: TProductSchemaMessages,
  options: TProductSchemaOptions = {},
) {
  return options.mode === "edit"
    ? createEditProductSchema(messages)
    : createAddProductSchema(messages);
}

import { z } from "zod";
import { TDiscountType } from "@/shared/lib/types/discount.types";

import {
  PRODUCT_GALLERY_MAX_COUNT,
  PRODUCT_IMAGE_MAX_SIZE,
  PRODUCT_IMAGE_TYPES,
  PRODUCT_TOTAL_IMAGE_MAX_SIZE,
} from "../constants/product.constant";
import { getProductDiscountError } from "../utils/product-discount.util";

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
  galleryLimit: string;
  /** Localized image-size validation message. */
  imageSize: string;
  imageTotalSize: string;
  imageType: string;
}

type TBaseProductSchemaMessages = Pick<
  TProductSchemaMessages,
  | "titleRequired"
  | "descriptionRequired"
  | "priceInvalid"
  | "discountInvalid"
  | "discountRange"
  | "discountExceedsPrice"
  | "quantityRequired"
  | "quantityInvalid"
  | "categoryRequired"
  | "occasionRequired"
>;

/** Creates validation for shared add and edit product fields. */
export function createBaseProductSchema(messages: TBaseProductSchemaMessages) {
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
      discountType: z.enum(TDiscountType),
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
        const discountError = getProductDiscountError({
          price: values.price,
          discount: values.discount,
          discountType: values.discountType,
        });

        if (discountError === "invalid") {
          context.addIssue({
            code: "custom",
            path: ["discount"],
            message: messages.discountInvalid,
          });
        } else if (discountError === "range") {
          context.addIssue({
            code: "custom",
            path: ["discount"],
            message: messages.discountRange,
          });
        } else if (discountError === "exceeds-price") {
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
      if (values.gallery.length > PRODUCT_GALLERY_MAX_COUNT) {
        context.addIssue({
          code: "custom",
          path: ["gallery"],
          message: messages.galleryLimit,
        });
      }

      const totalImageSize =
        (values.cover?.size ?? 0) +
        values.gallery.reduce((total, file) => total + file.size, 0);
      if (totalImageSize >= PRODUCT_TOTAL_IMAGE_MAX_SIZE) {
        context.addIssue({
          code: "custom",
          path: ["gallery"],
          message: messages.imageTotalSize,
        });
      }
    });
}

/** Creates validation for edit mode without image fields. */
export function createEditProductSchema(messages: TBaseProductSchemaMessages) {
  return createBaseProductSchema(messages);
}

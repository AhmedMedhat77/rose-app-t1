import { z } from "zod";

import {
  PRODUCT_IMAGE_MAX_SIZE,
  PRODUCT_IMAGE_TYPES,
  PRODUCT_MAX_DISCOUNT,
} from "../constants/product.constant";

export interface TProductSchemaMessages {
  titleRequired: string;
  descriptionRequired: string;
  priceInvalid: string;
  discountInvalid: string;
  discountRange: string;
  quantityRequired: string;
  quantityInvalid: string;
  categoryRequired: string;
  occasionRequired: string;
  coverRequired: string;
  galleryRequired: string;
  imageSize: string;
  imageType: string;
}

interface TProductSchemaOptions {
  mode?: "add" | "edit";
  hasExistingCover?: boolean;
  hasExistingGallery?: boolean;
}

export function createProductSchema(
  messages: TProductSchemaMessages,
  options: TProductSchemaOptions = {},
) {
  const mode = options.mode ?? "add";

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

  return z
    .object({
      title: z.string().trim().min(1, messages.titleRequired),
      description: z.string().trim().min(1, messages.descriptionRequired),
      price: z
        .string()
        .trim()
        .refine(
          (value) => {
            const price = Number(value);
            return value.length > 0 && Number.isFinite(price) && price > 0;
          },
          { error: messages.priceInvalid },
        ),
      discount: z.string().trim(),
      discountType: z.enum(["PERCENT", "FIXED"]).optional(),
      stock: z
        .string()
        .trim()
        .refine(
          (value) => {
            if (!value) return true;
            const stock = Number(value);
            return Number.isInteger(stock) && stock >= 0;
          },
          { error: messages.quantityInvalid },
        ),
      categoryId: z.string().trim().min(1, messages.categoryRequired),
      occasionId: z.string().trim().min(1, messages.occasionRequired),
      cover: imageSchema.optional(),
      gallery: z.array(imageSchema),
    })
    .superRefine((values, context) => {
      if (mode === "add" && !options.hasExistingCover && !values.cover) {
        context.addIssue({
          code: "custom",
          path: ["cover"],
          message: messages.coverRequired,
        });
      }

      if (mode === "edit" && options.hasExistingCover && !values.cover) {
        return;
      }

      if (
        mode === "add" &&
        !options.hasExistingGallery &&
        values.gallery.length === 0
      ) {
        context.addIssue({
          code: "custom",
          path: ["gallery"],
          message: messages.galleryRequired,
        });
      }

      if (values.stock.trim() === "") {
        context.addIssue({
          code: "custom",
          path: ["stock"],
          message: messages.quantityRequired,
        });
      }

      if (values.discount) {
        const discount = Number(values.discount);
        if (!Number.isFinite(discount) || discount < 0) {
          context.addIssue({
            code: "custom",
            path: ["discount"],
            message: messages.discountInvalid,
          });
        } else if (discount > PRODUCT_MAX_DISCOUNT) {
          context.addIssue({
            code: "custom",
            path: ["discount"],
            message: messages.discountRange,
          });
        }
      }
    });
}

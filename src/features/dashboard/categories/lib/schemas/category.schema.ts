import { z } from "zod";

import {
  IMAGE_TYPES,
  MAX_IMAGE_SIZE,
} from "@/shared/lib/constants/image.constant";

export { IMAGE_TYPES };

export function createCategorySchema(
  messages: {
    titleRequired: string;
    imgRequired: string;
    imgSize: string;
    imgType: string;
  },
  { mode }: { mode: "add" | "edit" },
) {
  return z
    .object({
      title: z.string().trim().min(1, messages.titleRequired),
      img: z
        .instanceof(File)
        .refine((f) => f.size <= MAX_IMAGE_SIZE, { error: messages.imgSize })
        .refine((f) => IMAGE_TYPES.includes(f.type), {
          error: messages.imgType,
        })
        .optional(),
    })
    .refine((values) => mode === "edit" || values.img, {
      error: messages.imgRequired,
      path: ["img"],
    });
}

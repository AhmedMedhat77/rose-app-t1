import { z } from "zod";

import {
  IMAGE_TYPES,
  MAX_IMAGE_SIZE,
} from "@/shared/lib/constants/image.constant";

export { IMAGE_TYPES };

export function createOccasionSchema(
  messages: {
    titleRequired: string;
    descriptionRequired: string;
    imgRequired: string;
    imgSize: string;
    imgType: string;
  },
  { mode }: { mode: "add" | "edit" },
) {
  return z
    .object({
      title: z.string().trim().min(1, messages.titleRequired),
      description: z.string().trim().optional(),
      img: z
        .instanceof(File)
        .refine((file) => file.size <= MAX_IMAGE_SIZE, {
          error: messages.imgSize,
        })
        .refine((file) => IMAGE_TYPES.includes(file.type), {
          error: messages.imgType,
        })
        .optional(),
    })
    .refine(
      (values) => mode === "edit" || (values.description?.length ?? 0) > 0,
      { error: messages.descriptionRequired, path: ["description"] },
    )
    .refine((values) => mode === "edit" || values.img, {
      error: messages.imgRequired,
      path: ["img"],
    });
}

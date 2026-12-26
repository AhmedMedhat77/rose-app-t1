import { z } from "zod";

import {
  IMAGE_TYPES,
  MAX_IMAGE_SIZE,
} from "@/shared/lib/constants/image.constant";

interface CategorySchemaOptions {
  mode: "add" | "edit";
  // Only forms show messages. The server checks the rules without them.
  messages?: {
    titleRequired: string;
    imgRequired: string;
    imgSize: string;
    imgType: string;
  };
}

export function createCategorySchema({
  mode,
  messages,
}: CategorySchemaOptions) {
  return z
    .object({
      title: z.string().trim().min(1, messages?.titleRequired),
      img: z
        .instanceof(File)
        .refine((f) => f.size <= MAX_IMAGE_SIZE, { error: messages?.imgSize })
        .refine((f) => IMAGE_TYPES.includes(f.type), {
          error: messages?.imgType,
        })
        .optional(),
    })
    .refine((values) => mode === "edit" || values.img, {
      error: messages?.imgRequired,
      path: ["img"],
    });
}

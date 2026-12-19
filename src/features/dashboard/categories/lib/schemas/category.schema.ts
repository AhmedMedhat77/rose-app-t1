import { z } from "zod";

const MAX_IMAGE_SIZE = 2 * 1024 * 1024;
export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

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

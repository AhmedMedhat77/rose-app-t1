import z from "zod";
import { createCategorySchema } from "../lib/schemas/category.schema";

export interface CategoriesQueryProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}
export type TCategoryFormValues = z.infer<
  ReturnType<typeof createCategorySchema>
>;
export type TCategoryActionResult =
  { success: true } | { success: false; message: string };

export interface ICategory {
  id: string;
  title: string;
  image: string;
}

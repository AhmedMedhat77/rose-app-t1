"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ImageIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";

import { Button } from "@/shared/ui/button";

import { createCategorySchema } from "../lib/schemas/category.schema";
import type { TCategoryFormValues } from "../types/categories.types";
import { TitleImageFields } from "./title-image-fields";
import { cn } from "cn";

interface CategoryFormProps {
  heading: string;
  isEdit?: boolean;
  defaultTitle?: string;
  currentImageUrl?: string;
  isPending: boolean;
  onSubmit: (formData: FormData) => void;
}

export function CategoryForm({
  heading,
  isEdit = false,
  defaultTitle = "",
  currentImageUrl,
  isPending,
  onSubmit,
}: CategoryFormProps) {
  // Translation
  const t = useTranslations("Dashboard");

  // Form
  const form = useForm<TCategoryFormValues>({
    resolver: zodResolver(
      createCategorySchema(
        {
          titleRequired: t("title-required"),
          imgRequired: t("image-required"),
          imgSize: t("image-size"),
          imgType: t("image-type"),
        },
        { isImageRequired: !isEdit },
      ),
    ),
    mode: "onChange",
    defaultValues: { title: defaultTitle },
  });

  // Variables
  const { isValid } = form.formState;
  const submitLabel = isEdit ? t("update-category-btn") : t("save-category");
  const pendingLabel = isEdit ? t("saving-update") : t("saving-category");

  // Functions
  function handleValidSubmit(values: TCategoryFormValues) {
    const formData = new FormData();
    formData.append("title", values.title);
    if (values.img) formData.append("image", values.img);
    onSubmit(formData);
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">{heading}</h1>

      <form
        onSubmit={form.handleSubmit(handleValidSubmit)}
        className={cn(
          "flex min-h-87 flex-col justify-between gap-6 rounded-2xl bg-white p-6",
          !isEdit && "min-h-95.5",
        )}
      >
        <TitleImageFields
          control={form.control}
          titleLabel={t("category-title")}
          imageLabel={t("category-image")}
          placeholder={t("placeholder.title")}
          showImageField={!isEdit}
        />
        {isEdit && currentImageUrl && (
          <div className="flex justify-end">
            <Button
              variant="subtle"
              nativeButton={false}
              className="text-text-info gap-2 text-sm"
              render={
                <a
                  href={currentImageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <ImageIcon size={18} aria-hidden="true" />
              {t("view-image")}
            </Button>
          </div>
        )}
        <Button
          className="w-full"
          type="submit"
          disabled={!isValid || isPending}
          aria-busy={isPending}
        >
          {isPending ? pendingLabel : submitLabel}
        </Button>
      </form>
    </div>
  );
}

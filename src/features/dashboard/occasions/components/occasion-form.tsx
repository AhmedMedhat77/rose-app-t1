"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ImageIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { Button } from "@/shared/ui/button";
import { Field, FieldLabel } from "@/shared/ui/field";
import { Textarea } from "@/shared/ui/textarea";
import { TitleImageFields } from "@/shared/components/title-image-fields";

import { createOccasionSchema } from "../lib/schemas/occasion.schema";
import type { TOccasionFormValues } from "../lib/types/occasion-management.types";

interface OccasionFormProps {
  heading: string;
  mode: "add" | "edit";
  defaultTitle?: string;
  currentImageUrl?: string | null;
  isPending: boolean;
  onSubmit: (formData: FormData, options?: { onSuccess?: () => void }) => void;
}

export function OccasionForm({
  heading,
  mode,
  defaultTitle = "",
  currentImageUrl,
  isPending,
  onSubmit,
}: OccasionFormProps) {
  const t = useTranslations("Dashboard");
  const isEdit = mode === "edit";
  const [resetKey, setResetKey] = useState(0);

  const form = useForm<TOccasionFormValues>({
    resolver: zodResolver(
      createOccasionSchema(
        {
          titleRequired: t("occasion-title-required"),
          descriptionRequired: t("occasion-description-required"),
          imgRequired: t("occasion-image-required"),
          imgSize: t("image-size"),
          imgType: t("image-type"),
        },
        { mode },
      ),
    ),
    mode: "onChange",
    defaultValues: {
      title: defaultTitle,
      description: "",
    },
  });

  const submitLabel = isEdit ? t("update-occasion-btn") : t("save-occasion");
  const pendingLabel = isEdit
    ? t("saving-occasion-update")
    : t("saving-occasion");

  function handleValidSubmit(values: TOccasionFormValues) {
    const formData = new FormData();
    formData.append("title", values.title);
    if (!isEdit && values.description) {
      formData.append("description", values.description);
    }
    if (values.img) formData.append("image", values.img);
    onSubmit(formData, {
      onSuccess: () => {
        if (!isEdit) {
          form.reset();
          setResetKey((key) => key + 1);
        }
      },
    });
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">{heading}</h1>

      <form
        autoComplete="off"
        onSubmit={form.handleSubmit(handleValidSubmit)}
        className="bg-bg-plain flex min-h-95.5 flex-col justify-between gap-6 rounded-2xl p-6"
      >
        <div className="flex flex-col gap-4.5">
          <TitleImageFields
            key={resetKey}
            mode={mode}
            control={form.control}
            titleLabel={t("occasion-title")}
            imageLabel={t("occasion-image")}
            placeholder={t("occasion-title-placeholder")}
          />
          {!isEdit && (
            <Controller
              name="description"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="gap-2">
                  <FieldLabel
                    htmlFor={field.name}
                    className="text-text-plain mb-1.5 text-sm font-medium"
                  >
                    {t("occasion-description")}
                    <span className="text-text-danger" aria-hidden="true">
                      *
                    </span>
                  </FieldLabel>
                  <Textarea
                    {...field}
                    label=""
                    id={field.name}
                    aria-required
                    aria-invalid={fieldState.invalid}
                    errorMessage={
                      fieldState.invalid ? fieldState.error?.message : undefined
                    }
                    placeholder={t("occasion-description-placeholder")}
                  />
                </Field>
              )}
            />
          )}
        </div>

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
              {t("view-occasion-image")}
            </Button>
          </div>
        )}

        <Button
          className="w-full"
          type="submit"
          disabled={!form.formState.isValid || isPending}
          aria-busy={isPending}
        >
          {isPending ? pendingLabel : submitLabel}
        </Button>
      </form>
    </div>
  );
}

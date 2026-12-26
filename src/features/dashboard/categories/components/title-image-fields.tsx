"use client";

import { Controller } from "react-hook-form";
import type { Control } from "react-hook-form";

import { Field, FieldError, FieldLabel } from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";

import { IMAGE_TYPES } from "../lib/schemas/category.schema";

import type { TCategoryFormValues } from "../lib/types/category-management.types";

interface TitleImageFieldsProps {
  mode: "add" | "edit";
  control: Control<TCategoryFormValues>;
  titleLabel: string;
  imageLabel: string;
  placeholder?: string;
}

const LABEL_CLASS = "text-text-plain mb-1.5 text-sm font-medium";

function RequiredMark() {
  return (
    <span className="text-text-danger" aria-hidden="true">
      *
    </span>
  );
}

export function TitleImageFields({
  mode,
  control,
  titleLabel,
  imageLabel,
  placeholder,
}: TitleImageFieldsProps) {
  return (
    <div className="flex flex-col gap-4.5">
      <Controller
        name="title"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid} className="gap-2">
            <FieldLabel htmlFor={field.name} className={LABEL_CLASS}>
              {titleLabel}
              <RequiredMark />
            </FieldLabel>

            <Input
              {...field}
              id={field.name}
              aria-required
              aria-invalid={fieldState.invalid}
              aria-describedby={
                fieldState.invalid ? `${field.name}-error` : undefined
              }
              isError={fieldState.invalid}
              placeholder={placeholder}
              autoComplete="off"
            />

            {fieldState.invalid && (
              <FieldError
                id={`${field.name}-error`}
                errors={[fieldState.error]}
              />
            )}
          </Field>
        )}
      />

      {mode === "add" && (
        <Controller
          name="img"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="gap-2">
              <FieldLabel
                id={`${field.name}-label`}
                htmlFor={field.name}
                className={LABEL_CLASS}
              >
                {imageLabel}
                <RequiredMark />
              </FieldLabel>

              <Input
                variant="upload"
                id={field.name}
                name={field.name}
                accept={IMAGE_TYPES.join(",")}
                aria-labelledby={`${field.name}-label ${field.name}-action`}
                aria-describedby={
                  fieldState.invalid ? `${field.name}-error` : undefined
                }
                isError={fieldState.invalid}
                onFileChange={field.onChange}
              />

              {fieldState.invalid && (
                <FieldError
                  id={`${field.name}-error`}
                  errors={[fieldState.error]}
                />
              )}
            </Field>
          )}
        />
      )}
    </div>
  );
}

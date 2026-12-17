"use client";

import { Controller } from "react-hook-form";
import type { Control } from "react-hook-form";

import { Input } from "@/shared/ui/input";

import type { TCategoryFormValues } from "../types/categories.types";

interface TitleImageFieldsProps {
  mode: "add" | "edit";
  control: Control<TCategoryFormValues>;
  titleLabel: string;
  imageLabel: string;
  placeholder?: string;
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
          <div className="space-y-2">
            <label
              htmlFor={field.name}
              className="text-text-plain mb-1.5 block text-sm font-medium"
            >
              {titleLabel}
              <span className="text-text-danger ms-1" aria-hidden="true">
                *
              </span>
            </label>

            <Input
              {...field}
              id={field.name}
              aria-required
              isError={fieldState.invalid}
              error={fieldState.error?.message}
              placeholder={placeholder}
              autoComplete="off"
            />
          </div>
        )}
      />

      {mode === "add" && (
        <Controller
          name="img"
          control={control}
          render={({ field, fieldState }) => (
            <div className="space-y-2">
              <span className="text-text-plain mb-1.5 block text-sm font-medium">
                {imageLabel}
                <span className="text-text-danger ms-1" aria-hidden="true">
                  *
                </span>
              </span>

              <Input
                variant="upload"
                name={field.name}
                accept="image/*"
                isError={fieldState.invalid}
                error={fieldState.error?.message}
                onFileChange={field.onChange}
              />
            </div>
          )}
        />
      )}
    </div>
  );
}

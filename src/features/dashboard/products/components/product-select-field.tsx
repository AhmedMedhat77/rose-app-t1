"use client";

import { Controller, type Control } from "react-hook-form";
import { useTranslations } from "next-intl";

import { Field, FieldError, FieldLabel } from "@/shared/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";

import type {
  TProductFormValues,
  TProductSelectState,
} from "../lib/types/product.types";

interface ProductSelectFieldProps {
  control: Control<TProductFormValues>;
  name: "categoryId" | "occasionId";
  id: string;
  label: string;
  state: TProductSelectState;
  placeholder: string;
  errorMessage?: string;
  emptyMessage: string;
  loadingMessage: string;
  stateErrorMessage: string;
}

export function ProductSelectField({
  control,
  name,
  id,
  label,
  state,
  placeholder,
  emptyMessage,
  loadingMessage,
  stateErrorMessage,
}: ProductSelectFieldProps) {
  const t = useTranslations("select");
  const isDisabled = state.status !== "loaded";

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={id}>
            {label}
            <span aria-hidden="true" className="text-text-danger ms-1">
              *
            </span>
          </FieldLabel>
          <Select
            items={state.options}
            value={field.value || null}
            onValueChange={(value) => field.onChange(value ?? "")}
            disabled={isDisabled}
          >
            <SelectTrigger
              id={id}
              ref={field.ref}
              onBlur={field.onBlur}
              aria-invalid={fieldState.invalid}
              aria-describedby={fieldState.invalid ? `${id}-error` : undefined}
              aria-busy={state.status === "loading"}
            >
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
              {state.options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {state.status === "loading" && (
            <p className="text-text-muted text-sm">
              {loadingMessage || t("loading")}
            </p>
          )}
          {state.status === "error" && (
            <p role="alert" className="text-text-danger text-sm">
              {stateErrorMessage}
            </p>
          )}
          {state.status === "empty" && (
            <p role="status" className="text-text-muted text-sm">
              {emptyMessage}
            </p>
          )}
          {fieldState.invalid && (
            <FieldError id={`${id}-error`} errors={[fieldState.error]} />
          )}
        </Field>
      )}
    />
  );
}

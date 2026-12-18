"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm, useWatch } from "react-hook-form";
import { useTranslations } from "next-intl";

import { getDiscountedPrice } from "@/shared/lib/utils/price";
import { Button } from "@/shared/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";
import { Textarea } from "@/shared/ui/textarea";

import { createProductSchema } from "../lib/schemas/product.schema";
import type {
  TProductFormValues,
  TProductSelectState,
} from "../lib/types/product.types";
import { ImageUploadField } from "./image-upload-field";
import { ProductSelectField } from "./product-select-field";

interface ProductFormProps {
  mode?: "add" | "edit";
  defaultValues?: Partial<TProductFormValues>;
  existingCoverUrl?: string | null;
  existingGalleryUrls?: string[];
  categories: TProductSelectState;
  occasions: TProductSelectState;
  isPending: boolean;
  submitLabel: string;
  pendingLabel?: string;
  onSubmit: (values: TProductFormValues) => void;
}

export function ProductForm({
  mode = "add",
  defaultValues,
  existingCoverUrl,
  existingGalleryUrls = [],
  categories,
  occasions,
  isPending,
  submitLabel,
  pendingLabel,
  onSubmit,
}: ProductFormProps) {
  const t = useTranslations("Dashboard");

  const form = useForm<TProductFormValues, unknown, TProductFormValues>({
    resolver: zodResolver(
      createProductSchema(
        {
          titleRequired: t("product-title-required"),
          descriptionRequired: t("product-description-required"),
          priceInvalid: t("price-invalid"),
          discountInvalid: t("product-discount-invalid"),
          discountRange: t("product-discount-range"),
          quantityRequired: t("product-quantity-required"),
          quantityInvalid: t("product-quantity-invalid"),
          categoryRequired: t("product-category-required"),
          occasionRequired: t("product-occasion-required"),
          coverRequired: t("product-cover-required"),
          galleryRequired: t("product-gallery-required"),
          imageSize: t("product-image-size"),
          imageType: t("product-image-type"),
        },
        {
          mode,
          hasExistingCover: Boolean(existingCoverUrl),
          hasExistingGallery: existingGalleryUrls.length > 0,
        },
      ),
    ),
    mode: "onChange",
    defaultValues: {
      title: "",
      description: "",
      price: "",
      discount: "",
      discountType: "PERCENT",
      stock: "",
      categoryId: "",
      occasionId: "",
      cover: undefined,
      gallery: [],
      ...defaultValues,
    },
  });

  const price = useWatch({ control: form.control, name: "price" });
  const discount = useWatch({ control: form.control, name: "discount" });
  const discountType = useWatch({
    control: form.control,
    name: "discountType",
  });

  const numericPrice = Number(price);
  const numericDiscount = discount?.trim() ? Number(discount) : 0;
  const canDisplayDiscountedPrice =
    Boolean(price?.trim()) &&
    Number.isFinite(numericPrice) &&
    numericPrice > 0 &&
    (discount?.trim() === "" ||
      (Number.isFinite(numericDiscount) &&
        numericDiscount >= 0 &&
        numericDiscount <= 100));
  const discountedPrice = canDisplayDiscountedPrice
    ? getDiscountedPrice({
        price: numericPrice,
        discountType: discountType ?? "PERCENT",
        discountValue: numericDiscount,
      })
    : "";

  return (
    <div className="bg-bg-plain w-full rounded-2xl">
      <form
        noValidate
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex max-w-186.5 flex-col gap-6 p-4 sm:p-6"
      >
        <FieldGroup>
          <Controller
            control={form.control}
            name="title"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="product-title">
                  {t("product-title")}
                  <span aria-hidden="true" className="text-text-danger ms-1">
                    *
                  </span>
                </FieldLabel>
                <Input
                  {...field}
                  id="product-title"
                  type="text"
                  placeholder={t("placeholder-product-title")}
                  aria-invalid={fieldState.invalid}
                  aria-describedby={
                    fieldState.invalid ? "product-title-error" : undefined
                  }
                  isError={fieldState.invalid}
                />
                {fieldState.invalid && (
                  <FieldError
                    id="product-title-error"
                    errors={[fieldState.error]}
                  />
                )}
              </Field>
            )}
          />

          <Controller
            control={form.control}
            name="description"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="product-description">
                  {t("product-description")}
                  <span aria-hidden="true" className="text-text-danger ms-1">
                    *
                  </span>
                </FieldLabel>
                <Textarea
                  {...field}
                  id="product-description"
                  label=""
                  rows={6}
                  placeholder={t("placeholder-product-description")}
                  aria-invalid={fieldState.invalid}
                  aria-describedby={
                    fieldState.invalid ? "product-description-error" : undefined
                  }
                />
                {fieldState.invalid && (
                  <FieldError
                    id="product-description-error"
                    errors={[fieldState.error]}
                  />
                )}
              </Field>
            )}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Controller
              control={form.control}
              name="price"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="product-price">
                    {t("price")}
                    <span aria-hidden="true" className="text-text-danger ms-1">
                      *
                    </span>
                  </FieldLabel>
                  <Input
                    {...field}
                    id="product-price"
                    variant="number"
                    type="number"
                    step="any"
                    placeholder={t("placeholder-price")}
                    aria-invalid={fieldState.invalid}
                    aria-describedby={
                      fieldState.invalid ? "product-price-error" : undefined
                    }
                    isError={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError
                      id="product-price-error"
                      errors={[fieldState.error]}
                    />
                  )}
                </Field>
              )}
            />

            <Controller
              control={form.control}
              name="discount"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="product-discount">
                    {t("discount")}
                  </FieldLabel>
                  <Input
                    {...field}
                    id="product-discount"
                    variant="number"
                    type="number"
                    step="any"
                    placeholder={t("placeholder-discount")}
                    aria-invalid={fieldState.invalid}
                    aria-describedby={
                      fieldState.invalid ? "product-discount-error" : undefined
                    }
                    isError={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError
                      id="product-discount-error"
                      errors={[fieldState.error]}
                    />
                  )}
                </Field>
              )}
            />

            <Field>
              <FieldLabel htmlFor="product-price-after-discount">
                {t("price-after-discount")}
              </FieldLabel>
              <Input
                id="product-price-after-discount"
                value={
                  typeof discountedPrice === "number"
                    ? Number.isInteger(discountedPrice)
                      ? String(discountedPrice)
                      : discountedPrice.toFixed(2)
                    : ""
                }
                readOnly
                disabled
                className="bg-bg-muted"
                placeholder={t("placeholder-price-after-discount")}
              />
            </Field>
          </div>

          <Controller
            control={form.control}
            name="stock"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="product-quantity">
                  {t("quantity")}
                  <span aria-hidden="true" className="text-text-danger ms-1">
                    *
                  </span>
                </FieldLabel>
                <Input
                  {...field}
                  id="product-quantity"
                  variant="number"
                  type="number"
                  step={1}
                  placeholder={t("placeholder-quantity")}
                  aria-invalid={fieldState.invalid}
                  aria-describedby={
                    fieldState.invalid ? "product-quantity-error" : undefined
                  }
                  isError={fieldState.invalid}
                />
                {fieldState.invalid && (
                  <FieldError
                    id="product-quantity-error"
                    errors={[fieldState.error]}
                  />
                )}
              </Field>
            )}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Controller
              control={form.control}
              name="cover"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <ImageUploadField
                    id="product-cover"
                    label={t("product-cover-image")}
                    required
                    mode="single"
                    value={field.value ? [field.value] : []}
                    existingUrls={
                      existingCoverUrl ? [existingCoverUrl] : undefined
                    }
                    onChange={(files) => field.onChange(files[0])}
                    error={fieldState.error?.message}
                    disabled={isPending}
                  />
                </Field>
              )}
            />

            <Controller
              control={form.control}
              name="gallery"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <ImageUploadField
                    id="product-gallery"
                    label={t("product-gallery")}
                    required
                    mode="multiple"
                    value={field.value ?? []}
                    existingUrls={existingGalleryUrls}
                    onChange={(files) => field.onChange(files)}
                    error={fieldState.error?.message}
                    disabled={isPending}
                  />
                </Field>
              )}
            />
          </div>

          <div className="grid grid-cols-1 gap-4">
            <ProductSelectField
              control={form.control}
              name="categoryId"
              id="product-category"
              label={t("category")}
              state={categories}
              placeholder={t("select-placeholder")}
              emptyMessage={t("no-categories")}
              loadingMessage={t("select-loading")}
              stateErrorMessage={t("categories-error")}
            />
            <ProductSelectField
              control={form.control}
              name="occasionId"
              id="product-occasion"
              label={t("occasion")}
              state={occasions}
              placeholder={t("select-placeholder")}
              emptyMessage={t("no-occasions")}
              loadingMessage={t("select-loading")}
              stateErrorMessage={t("occasions-error")}
            />
          </div>

          <Button
            type="submit"
            loading={isPending}
            disabled={!form.formState.isValid || isPending}
            aria-busy={isPending}
            className="w-full"
          >
            {isPending ? (pendingLabel ?? t("saving-product")) : submitLabel}
          </Button>
        </FieldGroup>
      </form>
    </div>
  );
}

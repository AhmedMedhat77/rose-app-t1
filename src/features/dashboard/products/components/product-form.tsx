"use client";

import { useState } from "react";
import Image from "next/image";
import { zodResolver } from "@hookform/resolvers/zod";
import { ImageIcon, ImagesIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  Controller,
  type Control,
  type Resolver,
  useForm,
  useWatch,
} from "react-hook-form";

import { TDiscountType } from "@/shared/lib/types/discount.types";
import { getDiscountedPrice } from "@/shared/lib/utils/price.util";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { Textarea } from "@/shared/ui/textarea";

import { PRODUCT_GALLERY_MAX_COUNT } from "../lib/constants/product.constant";
import {
  createAddProductSchema,
  createEditProductSchema,
  type TProductSchemaMessages,
} from "../lib/schemas/product.schema";
import type {
  TAddProductFormValues,
  TBaseProductFormValues,
  TEditProductFormValues,
  TProductFieldErrorSetter,
  TProductFormFieldName,
  TProductFormFields,
  TProductSelectState,
} from "../lib/types/product-form.types";
import { getProductDiscountError } from "../lib/utils/product-discount.util";
import { ImageUploadField } from "./image-upload-field";
import { ProductSelectField } from "./product-select-field";

/** Common props for both product form modes. */
export interface TProductFormBaseProps {
  /** Numeric title-form values; category and occasion IDs must match select option values. */
  defaultValues?: Partial<TBaseProductFormValues>;
  /** Categories loading, loaded, error, or empty state. */
  categories: TProductSelectState;
  /** Occasions loading, loaded, error, or empty state. */
  occasions: TProductSelectState;
  /** Whether the external submit action is pending. */
  isPending: boolean;
  /** Loading label shown while isPending is true. */
  pendingLabel?: string;
  /** Submit label; defaults to the localized add or update label. */
  submitLabel?: string;
}

/** Add-mode props expose newly selected cover and gallery files to the submit handler. */
export interface TAddProductFormProps extends TProductFormBaseProps {
  mode: "add";
  /** Existing add-mode preview URLs; these do not become edit-mode form values. */
  existingCoverUrl?: string | null;
  existingGalleryUrls?: string[];
  /** Receives validated add values and a callback for server field errors. */
  onSubmit: (
    values: TAddProductFormValues,
    setFieldError: TProductFieldErrorSetter,
  ) => void;
  cover?: never;
  gallery?: never;
}

/** Edit-mode props use cover and gallery only as read-only preview URLs. */
export interface TEditProductFormProps extends TProductFormBaseProps {
  mode: "edit";
  /** Ready-to-use shared edit values, with numeric price, discount, and stock values. */
  defaultValues?: Partial<TEditProductFormValues>;
  /** Cover URL used only by the View product cover preview button. */
  cover?: string | null;
  /** Gallery URLs used only by the View product gallery preview dialog. */
  gallery?: string[];
  existingCoverUrl?: string | null;
  existingGalleryUrls?: string[];
  /** Receives validated shared fields only; no image values are submitted. */
  onSubmit: (values: TEditProductFormValues) => void;
}

export type TProductFormProps = TAddProductFormProps | TEditProductFormProps;

interface ProductSelectFieldsProps {
  control: Control<TProductFormFields>;
  categories: TProductSelectState;
  occasions: TProductSelectState;
  labels: {
    category: string;
    occasion: string;
    placeholder: string;
    noCategories: string;
    noOccasions: string;
    loading: string;
    categoriesError: string;
    occasionsError: string;
  };
}

function ProductSelectFields({
  control,
  categories,
  occasions,
  labels,
}: ProductSelectFieldsProps) {
  return (
    <div className="grid grid-cols-1 gap-4">
      <ProductSelectField
        control={control}
        name="categoryId"
        id="product-category"
        label={labels.category}
        state={categories}
        placeholder={labels.placeholder}
        emptyMessage={labels.noCategories}
        loadingMessage={labels.loading}
        stateErrorMessage={labels.categoriesError}
      />
      <ProductSelectField
        control={control}
        name="occasionId"
        id="product-occasion"
        label={labels.occasion}
        state={occasions}
        placeholder={labels.placeholder}
        emptyMessage={labels.noOccasions}
        loadingMessage={labels.loading}
        stateErrorMessage={labels.occasionsError}
      />
    </div>
  );
}

type ProductPreview =
  { kind: "cover"; url: string } | { kind: "gallery"; urls: string[] };

interface ProductPreviewDialogProps {
  preview: ProductPreview | null;
  onOpenChange: (open: boolean) => void;
  coverTitle: string;
  galleryTitle: string;
}

function ProductPreviewDialog({
  preview,
  onOpenChange,
  coverTitle,
  galleryTitle,
}: ProductPreviewDialogProps) {
  return (
    <Dialog open={preview !== null} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>
            {preview?.kind === "cover" ? coverTitle : galleryTitle}
          </DialogTitle>
        </DialogHeader>
        {preview?.kind === "cover" && (
          <div className="relative aspect-video w-full overflow-hidden rounded-lg">
            <Image
              src={preview.url}
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, 600px"
              className="object-contain"
            />
          </div>
        )}
        {preview?.kind === "gallery" && (
          <div className="grid max-h-[70vh] grid-cols-2 gap-3 overflow-y-auto">
            {preview.urls.map((url) => (
              <div
                key={url}
                className="relative aspect-square overflow-hidden rounded-lg"
              >
                <Image
                  src={url}
                  alt=""
                  fill
                  sizes="300px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function getSchemaMessages(
  t: ReturnType<typeof useTranslations>,
): TProductSchemaMessages {
  return {
    titleRequired: t("product-title-required"),
    descriptionRequired: t("product-description-required"),
    priceInvalid: t("price-invalid"),
    discountInvalid: t("product-discount-invalid"),
    discountRange: t("product-discount-range"),
    discountExceedsPrice: t("product-discount-exceeds-price"),
    quantityRequired: t("product-quantity-required"),
    quantityInvalid: t("product-quantity-invalid"),
    categoryRequired: t("product-category-required"),
    occasionRequired: t("product-occasion-required"),
    coverRequired: t("product-cover-required"),
    galleryRequired: t("product-gallery-required"),
    galleryLimit: t("product-gallery-limit", {
      count: PRODUCT_GALLERY_MAX_COUNT,
    }),
    imageSize: t("product-image-size"),
    imageTotalSize: t("product-image-total-size"),
    imageType: t("product-image-type"),
  };
}

/**
 * Renders a reusable add or edit product form with localized fields and validation.
 *
 * Add: `<ProductForm mode="add" categories={categories} occasions={occasions} isPending={pending} onSubmit={addProduct} />`
 * Edit: `<ProductForm mode="edit" cover={coverUrl} gallery={galleryUrls} defaultValues={editValues} categories={categories} occasions={occasions} isPending={pending} onSubmit={updateProduct} />`
 */
export function ProductForm(props: TProductFormProps) {
  const {
    mode,
    defaultValues,
    categories,
    occasions,
    isPending,
    pendingLabel,
    submitLabel,
    onSubmit,
  } = props;
  const t = useTranslations("Dashboard");
  const [preview, setPreview] = useState<ProductPreview | null>(null);
  const selectLabels = {
    category: t("category"),
    occasion: t("occasion"),
    placeholder: t("select-placeholder"),
    noCategories: t("no-categories"),
    noOccasions: t("no-occasions"),
    loading: t("select-loading"),
    categoriesError: t("categories-error"),
    occasionsError: t("occasions-error"),
  };
  const discountTypeItems = [
    {
      value: TDiscountType.PERCENT,
      label: t("product-discount-percent"),
    },
    {
      value: TDiscountType.FIXED,
      label: t("product-discount-fixed"),
    },
  ];

  const cover =
    mode === "edit"
      ? (props.cover ?? props.existingCoverUrl ?? null)
      : mode === "add"
        ? (props.existingCoverUrl ?? null)
        : null;
  const gallery =
    mode === "edit"
      ? (props.gallery ?? props.existingGalleryUrls ?? [])
      : mode === "add"
        ? (props.existingGalleryUrls ?? [])
        : [];

  const schema =
    mode === "add"
      ? createAddProductSchema(getSchemaMessages(t))
      : createEditProductSchema(getSchemaMessages(t));

  const form = useForm<TProductFormFields, unknown, TProductFormFields>({
    resolver: zodResolver(schema) as Resolver<
      TProductFormFields,
      unknown,
      TProductFormFields
    >,
    mode: "onChange",
    defaultValues: {
      title: "",
      description: "",
      price: 0,
      discount: undefined,
      discountType: TDiscountType.PERCENT,
      stock: undefined,
      categoryId: "",
      occasionId: "",
      ...(mode === "add" ? { cover: undefined, gallery: [] } : {}),
      ...defaultValues,
    },
  });

  const price = useWatch({ control: form.control, name: "price" });
  const discount = useWatch({ control: form.control, name: "discount" });
  const discountType = useWatch({
    control: form.control,
    name: "discountType",
  });

  const numericPrice = typeof price === "number" ? price : Number(price);
  const numericDiscount = discount === undefined ? undefined : Number(discount);
  const resolvedDiscountType = discountType ?? TDiscountType.PERCENT;
  const discountError =
    numericDiscount === undefined
      ? null
      : getProductDiscountError({
          price: numericPrice,
          discount: numericDiscount,
          discountType: resolvedDiscountType,
        });
  const canDisplayDiscountedPrice =
    Number.isFinite(numericPrice) && numericPrice > 0 && discountError === null;
  const discountedPrice = canDisplayDiscountedPrice
    ? getDiscountedPrice({
        price: numericPrice,
        discountType: resolvedDiscountType,
        discountValue: numericDiscount ?? 0,
      })
    : "";

  function handleServerFieldError(
    fieldName: TProductFormFieldName,
    message: string,
  ) {
    form.setError(fieldName, { type: "server", message });
  }

  function handleSubmit(values: TProductFormFields) {
    if (mode === "add") {
      onSubmit(
        {
          title: values.title,
          description: values.description,
          price: values.price,
          discount: values.discount,
          discountType: values.discountType,
          stock: values.stock,
          categoryId: values.categoryId,
          occasionId: values.occasionId,
          cover: values.cover,
          gallery: values.gallery ?? [],
        },
        handleServerFieldError,
      );
      return;
    }

    onSubmit({
      title: values.title,
      description: values.description,
      price: values.price,
      discount: values.discount,
      discountType: values.discountType,
      stock: values.stock,
      categoryId: values.categoryId,
      occasionId: values.occasionId,
    });
  }

  return (
    <div className="bg-bg-plain w-full rounded-2xl">
      <form
        noValidate
        onSubmit={form.handleSubmit(handleSubmit)}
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

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
                    value={field.value === 0 ? "" : (field.value ?? "")}
                    onChange={(event) =>
                      field.onChange(
                        event.target.value === ""
                          ? ""
                          : Number(event.target.value),
                      )
                    }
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
                    value={field.value ?? ""}
                    onChange={(event) =>
                      field.onChange(
                        event.target.value === ""
                          ? undefined
                          : Number(event.target.value),
                      )
                    }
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

            <Controller
              control={form.control}
              name="discountType"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="product-discount-type">
                    {t("product-discount-type")}
                  </FieldLabel>
                  <Select
                    items={discountTypeItems}
                    value={field.value ?? TDiscountType.PERCENT}
                    onValueChange={(value) =>
                      field.onChange(value ?? TDiscountType.PERCENT)
                    }
                  >
                    <SelectTrigger
                      id="product-discount-type"
                      ref={field.ref}
                      onBlur={field.onBlur}
                      aria-invalid={fieldState.invalid}
                      aria-describedby={
                        fieldState.invalid
                          ? "product-discount-type-error"
                          : undefined
                      }
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {discountTypeItems.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {fieldState.invalid && (
                    <FieldError
                      id="product-discount-type-error"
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
                  value={field.value ?? ""}
                  onChange={(event) =>
                    field.onChange(
                      event.target.value === ""
                        ? undefined
                        : Number(event.target.value),
                    )
                  }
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

          {mode === "add" ? (
            <>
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
                        existingUrls={cover ? [cover] : undefined}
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
                        existingUrls={gallery}
                        onChange={(files) => field.onChange(files)}
                        error={fieldState.error?.message}
                        disabled={isPending}
                      />
                    </Field>
                  )}
                />
              </div>

              <ProductSelectFields
                control={form.control}
                categories={categories}
                occasions={occasions}
                labels={selectLabels}
              />
            </>
          ) : (
            <>
              <ProductSelectFields
                control={form.control}
                categories={categories}
                occasions={occasions}
                labels={selectLabels}
              />

              <div className="flex flex-wrap justify-end gap-2">
                <Button
                  className="text-text-info border-border-muted"
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={!cover}
                  onClick={() =>
                    cover && setPreview({ kind: "cover", url: cover })
                  }
                >
                  <ImageIcon
                    className="text-text-info size-4.5"
                    aria-hidden="true"
                  />
                  {t("view-product-cover")}
                </Button>
                <Button
                  className="text-text-info border-border-muted"
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={gallery.length === 0}
                  onClick={() =>
                    gallery.length > 0 &&
                    setPreview({ kind: "gallery", urls: gallery })
                  }
                >
                  <ImagesIcon
                    className="text-text-info size-4.5"
                    aria-hidden="true"
                  />
                  {t("view-product-gallery")}
                </Button>
              </div>
            </>
          )}

          <Button
            type="submit"
            loading={isPending}
            disabled={!form.formState.isValid || isPending}
            aria-busy={isPending}
            className="w-full"
          >
            {isPending
              ? (pendingLabel ??
                (mode === "edit" ? t("updating-product") : t("saving-product")))
              : (submitLabel ??
                (mode === "edit" ? t("update-product") : t("add-product")))}
          </Button>
        </FieldGroup>
      </form>

      <ProductPreviewDialog
        preview={preview}
        onOpenChange={(open) => !open && setPreview(null)}
        coverTitle={t("view-product-cover")}
        galleryTitle={t("view-product-gallery")}
      />
    </div>
  );
}

"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import {
  Controller,
  type Control,
  type Resolver,
  useForm,
} from "react-hook-form";

import { TDiscountType } from "@/shared/lib/types/discount.types";
import { Button } from "@/shared/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";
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
import { ProductImageFields } from "./product-image-fields";
import { ProductPricingFields } from "./product-pricing-fields";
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

  const cover =
    mode === "edit"
      ? (props.cover ?? props.existingCoverUrl ?? null)
      : (props.existingCoverUrl ?? null);
  const gallery =
    mode === "edit"
      ? (props.gallery ?? props.existingGalleryUrls ?? [])
      : (props.existingGalleryUrls ?? []);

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

          <ProductPricingFields control={form.control} />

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
              <ProductImageFields
                control={form.control}
                mode={mode}
                isPending={isPending}
                cover={cover}
                gallery={gallery}
              />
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
              <ProductImageFields
                control={form.control}
                mode={mode}
                isPending={isPending}
                cover={cover}
                gallery={gallery}
              />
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
    </div>
  );
}

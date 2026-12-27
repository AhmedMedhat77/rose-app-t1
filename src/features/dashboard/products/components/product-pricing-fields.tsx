"use client";

import { Controller, type Control, useWatch } from "react-hook-form";
import { useTranslations } from "next-intl";

import { TDiscountType } from "@/shared/lib/types/discount.types";
import { getDiscountedPrice } from "@/shared/lib/utils/price.util";
import { Field, FieldError, FieldLabel } from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";

import type { TProductFormFields } from "../lib/types/product-form.types";
import { getProductDiscountError } from "../lib/utils/product-discount.util";

interface ProductPricingFieldsProps {
  control: Control<TProductFormFields>;
}

export function ProductPricingFields({ control }: ProductPricingFieldsProps) {
  const t = useTranslations("Dashboard");
  const price = useWatch({ control, name: "price" });
  const discount = useWatch({ control, name: "discount" });
  const discountType = useWatch({ control, name: "discountType" });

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

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Controller
        control={control}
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
                  event.target.value === "" ? "" : Number(event.target.value),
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
        control={control}
        name="discount"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="product-discount">{t("discount")}</FieldLabel>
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
        control={control}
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
                  fieldState.invalid ? "product-discount-type-error" : undefined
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
  );
}

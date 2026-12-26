"use client";

import { useTranslations } from "next-intl";

import type { IProduct } from "@/shared/lib/types/product";
import { TDiscountType } from "@/shared/lib/types/discount.types";
import { parseProductGallery } from "@/shared/lib/utils/product-gallery.util";

import { useUpdateProduct } from "../hooks/use-update-product";
import type {
  TEditProductFormValues,
  TProductSelectState,
} from "../lib/types/product-form.types";
import { ProductForm } from "./product-form";

interface EditProductFormProps {
  product: IProduct;
  categories: TProductSelectState;
  occasions: TProductSelectState;
}

export function EditProductForm({
  product,
  categories,
  occasions,
}: EditProductFormProps) {
  const t = useTranslations("Dashboard");
  const { isPending, updateProduct } = useUpdateProduct(product.id);

  const discountValue =
    product.discountValue !== null && Number(product.discountValue) > 0
      ? Number(product.discountValue)
      : undefined;

  function handleSubmit(values: TEditProductFormValues) {
    updateProduct({
      ...values,
      keptGalleryUrls: parseProductGallery(product.gallery),
    });
  }

  return (
    <ProductForm
      mode="edit"
      defaultValues={{
        title: product.title,
        description: product.description,
        price: Number(product.price),
        discount: discountValue,
        discountType: product.discountType ?? TDiscountType.PERCENT,
        stock: product.stock,
        categoryId: product.categoryId,
        occasionId: product.occasions?.[0]?.occasionId ?? "",
      }}
      cover={product.cover}
      gallery={parseProductGallery(product.gallery)}
      categories={categories}
      occasions={occasions}
      isPending={isPending}
      submitLabel={t("update-product")}
      pendingLabel={t("updating-product")}
      onSubmit={handleSubmit}
    />
  );
}

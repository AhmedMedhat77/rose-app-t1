"use client";

import { useTranslations } from "next-intl";

import type { IProduct } from "@/shared/lib/types/product";
import { useUpdateProduct } from "../hooks/use-update-product";
import type { TProductSelectState } from "../lib/types/product.types";
import { ProductForm } from "./product-form";
import { parseProductGallery } from "../../../../shared/lib/utils/product-gallery.util";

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

  return (
    <ProductForm
      mode="edit"
      defaultValues={{
        title: product.title,
        description: product.description,
        price: Number(product.price),
        discount: discountValue,
        discountType: product.discountType ?? "PERCENT",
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
      onSubmit={updateProduct}
    />
  );
}

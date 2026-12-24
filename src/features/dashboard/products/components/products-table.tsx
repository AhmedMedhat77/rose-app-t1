"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";

import type { IProduct } from "@/features/site/products/types/product";

import { useDeleteProduct } from "../hooks/use-delete-product";
import { getProductsColumns } from "./products-columns";
import { DataTable } from "./data-table";
import { DeleteConfirmationDialog } from "../../shared/components/delete-confirmation-dialog";
import { useRouter } from "next/navigation";

interface ProductsTableProps {
  products: IProduct[];
}

export function ProductsTable({ products }: ProductsTableProps) {
  const t = useTranslations("Dashboard");
  const locale = useLocale();
  const router = useRouter();
  const [selectedProductId, setSelectedProductId] = useState<string | null>(
    null,
  );

  const { deleteProduct, isPending } = useDeleteProduct();

  const selectedProduct =
    products.find((product) => product.id === selectedProductId) ?? null;

  function handleClose() {
    setSelectedProductId(null);
  }

  function handleConfirm() {
    if (!selectedProduct) return;

    deleteProduct(selectedProduct.id, {
      onSuccess: handleClose,
    });
  }

  const columns = useMemo(
    () =>
      getProductsColumns({
        t,
        locale,
        onEdit: (id) => router.push(`/dashboard/products/${id}/edit`),
        onDelete: (id) => setSelectedProductId(id),
      }),
    [t, locale, router],
  );

  return (
    <>
      <DataTable
        ariaLabel={t("AllProducts")}
        data={products}
        columns={columns}
        emptyMessage={t("no-products")}
      />

      <DeleteConfirmationDialog
        open={selectedProduct !== null}
        title={t("delete-product-title")}
        description={t("delete-product-confirm", {
          name: selectedProduct?.title ?? "",
        })}
        isPending={isPending}
        onConfirm={handleConfirm}
        onClose={handleClose}
      />
    </>
  );
}

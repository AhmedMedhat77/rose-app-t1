"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";

import { IProductTable } from "../lib/types/allProducts";
import { getProductsColumns } from "./products-columns";
import { DataTable } from "./data-table";

interface ProductsTableProps {
  products: IProductTable[];
}

export function ProductsTable({ products }: ProductsTableProps) {
  const t = useTranslations("Dashboard");

  const columns = useMemo(
    () =>
      getProductsColumns({
        t,
        onEdit: (id) => console.log("Edit", id),
        onDelete: (id) => console.log("Delete", id),
      }),
    [t],
  );

  return (
    <DataTable
      data={products}
      columns={columns}
      emptyMessage={t("no-products")}
    />
  );
}

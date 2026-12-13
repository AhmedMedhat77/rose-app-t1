"use client";

import { useTranslations } from "next-intl";
import type { ColumnDef } from "@tanstack/react-table";

import { RowActions } from "@/shared/components/table-row-actions";
import type { ICategoriesItem } from "@/shared/lib/types/category.types";

import { dataTableFeatures } from "../components/data-table-features";

interface UseCategoryColumnsOptions {
  onDelete: (category: ICategoriesItem) => void;
}

export function useCategoryColumns({ onDelete }: UseCategoryColumnsOptions) {
  // Translation
  const t = useTranslations("Dashboard");

  // Variables
  const columns: ColumnDef<typeof dataTableFeatures, ICategoriesItem>[] = [
    {
      accessorKey: "title",
      header: t("name"),
      meta: { headClassName: "w-1/6" },
      cell: ({ row }) => (
        <span className="font-semibold">{row.original.title}</span>
      ),
    },
    {
      id: "products",
      header: t("products"),
      meta: { headClassName: "w-7/12" },
      cell: ({ row }) => (
        <span>
          {row.original._count.products} {t("products")}
        </span>
      ),
    },
    {
      id: "actions",
      header: "",
      meta: { headClassName: "w-1/4" },
      cell: ({ row }) => (
        <RowActions
          editLabel={t("edit-category")}
          deleteLabel={t("delete-category")}
          editHref={`/dashboard/categories/${row.original.id}/update`}
          onDelete={() => onDelete(row.original)}
        />
      ),
    },
  ];

  return columns;
}

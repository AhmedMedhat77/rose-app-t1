"use client";

import { useTranslations } from "next-intl";
import type { ColumnDef } from "@tanstack/react-table";

import { RowActions } from "@/shared/components/table-row-actions";
import type { ICategoriesItem } from "@/shared/lib/types/category.types";

import { dataTableFeatures } from "@/shared/components/data-table-features";

interface UseCategoryColumnsOptions {
  onDelete: (category: ICategoriesItem) => void;
}

export function useCategoryColumns({ onDelete }: UseCategoryColumnsOptions) {
  const t = useTranslations("Dashboard");

  const columns: ColumnDef<typeof dataTableFeatures, ICategoriesItem>[] = [
    {
      accessorKey: "title",
      header: t("name"),
      meta: { headClassName: "w-1/2 md:w-1/6" },
      cell: ({ row }) => (
        <span
          className="block truncate font-semibold"
          title={row.original.title}
        >
          {row.original.title}
        </span>
      ),
    },
    {
      id: "products",
      header: t("products"),
      meta: { headClassName: "w-auto md:w-7/12" },
      cell: ({ row }) => (
        <span className="block truncate">
          {row.original._count.products} {t("products")}
        </span>
      ),
    },
    {
      id: "actions",
      header: () => <span className="sr-only">{t("actions")}</span>,
      meta: { headClassName: "w-14 md:w-1/4" },
      cell: ({ row }) => (
        <RowActions
          editLabel={t("edit-category")}
          deleteLabel={t("delete-category")}
          editAriaLabel={t("edit-category-named", {
            name: row.original.title,
          })}
          deleteAriaLabel={t("delete-category-named", {
            name: row.original.title,
          })}
          actionsAriaLabel={t("actions")}
          editHref={`/dashboard/categories/update/${row.original.id}`}
          onDelete={() => onDelete(row.original)}
        />
      ),
    },
  ];

  return columns;
}

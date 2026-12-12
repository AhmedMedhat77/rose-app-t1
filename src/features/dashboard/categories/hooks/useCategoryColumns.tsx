"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";
import type { ColumnDef } from "@tanstack/react-table";
import { dataTableFeatures } from "../components/data-table-features";
import { RowActions } from "@/shared/components/table-row-actions";
import { ICategoriesItem } from "@/features/site/products/types/categories.types";

type Props = {
  onEdit: (category: ICategoriesItem) => void;
  onDelete: (category: ICategoriesItem) => void;
};

export function useCategoryColumns({ onEdit, onDelete }: Props) {
  const t = useTranslations("Dashboard");

  return useMemo<ColumnDef<typeof dataTableFeatures, ICategoriesItem>[]>(
    () => [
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
        meta: { headClassName: "w-2/3" },
        cell: ({ row }) => (
          <span>
            {" "}
            {row.original._count.products} {t("products")}
          </span>
        ),
      },
      {
        id: "actions",
        header: "",
        cell: ({ row }) => (
          <RowActions
            editLabel={t("edit-category")}
            deleteLabel={t("delete-category")}
            onEdit={() => onEdit(row.original)}
            onDelete={() => onDelete(row.original)}
          />
        ),
      },
    ],
    [t, onEdit, onDelete],
  );
}

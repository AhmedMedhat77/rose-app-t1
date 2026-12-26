"use client";

import { useLocale, useTranslations } from "next-intl";
import type { ColumnDef } from "@tanstack/react-table";

import { dataTableFeatures } from "@/shared/components/data-table-features";
import type { IOccasionsItem } from "@/shared/lib/types/occasion.types";
import { RowActions } from "@/shared/components/table-row-actions";

interface UseOccasionColumnsOptions {
  onDelete: (occasion: IOccasionsItem) => void;
}

export function useOccasionColumns({ onDelete }: UseOccasionColumnsOptions) {
  const t = useTranslations("Dashboard");
  const locale = useLocale();
  const nameWidth = locale === "ar" ? "w-2/5 md:w-1/4" : "w-2/5 md:w-1/6";
  const detailsWidth = locale === "ar" ? "w-auto md:w-1/2" : "w-auto md:w-7/12";
  const actionsWidth = "w-14 md:w-1/4";

  const columns: ColumnDef<typeof dataTableFeatures, IOccasionsItem>[] = [
    {
      accessorKey: "title",
      header: t("name"),
      meta: { headClassName: nameWidth },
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
      accessorKey: "description",
      header: t("description"),
      meta: { headClassName: detailsWidth },
      cell: ({ row }) => (
        <span
          className="block truncate"
          title={row.original.description ?? undefined}
        >
          {row.original.description}
        </span>
      ),
    },
    {
      id: "actions",
      header: () => <span className="sr-only">{t("actions")}</span>,
      meta: { headClassName: actionsWidth },
      cell: ({ row }) => (
        <RowActions
          editLabel={t("edit-occasion")}
          deleteLabel={t("delete-occasion")}
          editAriaLabel={t("edit-occasion-named", {
            name: row.original.title,
          })}
          deleteAriaLabel={t("delete-occasion-named", {
            name: row.original.title,
          })}
          actionsAriaLabel={t("actions")}
          editHref={`/dashboard/occasions/update/${row.original.id}`}
          onDelete={() => onDelete(row.original)}
        />
      ),
    },
  ];

  return columns;
}

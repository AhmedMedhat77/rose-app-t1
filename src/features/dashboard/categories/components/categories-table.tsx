"use client";

import { useTranslations } from "next-intl";
import DataTable from "./data-table";
import type { ICategoriesItem } from "@/features/site/products/types/categories.types";
import { useCategoryColumns } from "../hooks/useCategoryColumns";

export default function CategoriesTable({ data }: { data: ICategoriesItem[] }) {
  const t = useTranslations("Dashboard");

  const columns = useCategoryColumns({
    onEdit: (category) => console.log("edit", category),
    onDelete: (category) => console.log("delete", category),
  });

  return (
    <DataTable
      data={data}
      columns={columns}
      emptyMessage={t("no-categories")}
      searchPlaceholder={t("searchPlaceholder")}
    />
  );
}

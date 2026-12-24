"use client";

import type { ColumnDef } from "@tanstack/react-table";
import type { useTranslations } from "next-intl";
import { MoreVertical, Pencil, Trash2 } from "lucide-react";

import type { IProduct } from "@/features/site/products/types/product";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { formatRating } from "../lib/utils/format-rating.util";
import { LOW_STOCK_THRESHOLD } from "../lib/constant/products.constant";
import { dataTableFeatures } from "../../shared/components/data-table-features";
import { formatCurrency } from "@/shared/lib/utils/currency.util";

type Translator = ReturnType<typeof useTranslations<"Dashboard">>;

interface ProductsColumnsOptions {
  t: Translator;
  locale: string;
  onEdit: (id: IProduct["id"]) => void;
  onDelete: (id: IProduct["id"]) => void;
}

const hideOnMobile = "hidden md:table-cell";

export const getProductsColumns = ({
  t,
  locale,
  onEdit,
  onDelete,
}: ProductsColumnsOptions): ColumnDef<
  typeof dataTableFeatures,
  IProduct,
  unknown
>[] => [
  {
    accessorKey: "title",
    header: t("name"),
    meta: { cellClassName: "w-[40%] whitespace-normal md:w-auto" },
    cell: ({ row }) => (
      <span
        title={row.original.title}
        className="line-clamp-2 w-17 text-xs font-medium lg:w-auto lg:truncate"
      >
        {row.original.title}
      </span>
    ),
  },
  {
    accessorKey: "price",
    header: t("col-price"),
    cell: ({ row }) => (
      <span className="text-xs">
        {formatCurrency(Number(row.original.price), locale, "EGP")}
      </span>
    ),
  },
  {
    accessorKey: "stock",
    header: t("col-stock"),
    cell: ({ row }) => {
      const stock = Number(row.original.stock);

      return (
        <span
          className={
            stock < LOW_STOCK_THRESHOLD
              ? "text-text-danger text-xs font-medium"
              : "text-xs"
          }
        >
          {stock.toLocaleString(locale)}
        </span>
      );
    },
  },
  {
    id: "sales",
    header: t("col-sales"),
    meta: {
      headClassName: hideOnMobile,
      cellClassName: hideOnMobile,
    },
    cell: ({ row }) => (
      <span className="text-xs">
        {row.original._count.orderItems.toLocaleString(locale)}
      </span>
    ),
  },
  {
    accessorKey: "rating",
    header: t("col-ratings"),
    meta: {
      headClassName: hideOnMobile,
      cellClassName: hideOnMobile,
    },
    cell: ({ row }) => (
      <span className="text-xs">
        {formatRating(row.original.rating)}/5{" "}
        <span className="text-text-muted">({row.original.ratings})</span>
      </span>
    ),
  },
  {
    id: "actions",
    header: "",
    meta: {
      headClassName: "w-14 md:w-44",
      cellClassName: "w-14 md:w-44",
    },
    cell: ({ row }) => {
      const { id, title } = row.original;

      return (
        <>
          {/* Desktop */}
          <div className="hidden items-center justify-end gap-2 md:flex">
            <Button
              variant="ghost"
              size="sm"
              className="bg-bg-info-fade text-text-info hover:bg-bg-info-faint h-6 gap-1 px-2 text-xs"
              aria-label={`${t("edit")} ${title}`}
              onClick={() => onEdit(id)}
            >
              <Pencil className="size-3" aria-hidden="true" />
              {t("edit")}
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="bg-bg-danger-fade text-text-danger hover:bg-bg-danger-faint h-6 gap-1 px-2 text-xs"
              aria-label={`${t("delete")} ${title}`}
              onClick={() => onDelete(id)}
            >
              <Trash2 className="size-3" aria-hidden="true" />
              {t("delete")}
            </Button>
          </div>

          {/* Mobile */}
          <div className="flex justify-end md:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button variant="ghost" size="icon" aria-label={t("actions")}>
                    <MoreVertical className="size-4" aria-hidden="true" />
                  </Button>
                }
              />

              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  aria-label={`${t("edit")} ${title}`}
                  onClick={() => onEdit(id)}
                >
                  <Pencil
                    className="text-text-info size-4"
                    aria-hidden="true"
                  />
                  {t("edit")}
                </DropdownMenuItem>

                <DropdownMenuItem
                  className="text-text-danger focus:text-text-danger"
                  aria-label={`${t("delete")} ${title}`}
                  onClick={() => onDelete(id)}
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                  {t("delete")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </>
      );
    },
  },
];

"use client";

import type { ColumnDef } from "@tanstack/react-table";
import type { useTranslations } from "next-intl";
import { MoreVertical, Pencil, Trash2 } from "lucide-react";

import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { dataTableFeatures } from "../../categories/components/data-table-features";
import { IProductTable } from "../lib/types/allProducts";

type Translator = ReturnType<typeof useTranslations<"Dashboard">>;

interface ProductsColumnsOptions {
  t: Translator;
  onEdit: (id: IProductTable["id"]) => void;
  onDelete: (id: IProductTable["id"]) => void;
}

const LOW_STOCK_THRESHOLD = 5;
const hideOnMobile = "hidden md:table-cell";

export const getProductsColumns = ({
  t,
  onEdit,
  onDelete,
}: ProductsColumnsOptions) =>
  [
    {
      accessorKey: "title",
      header: t("name"),
      cell: ({ row }) => (
        <span className="line-clamp-2 text-xs font-medium">
          {row.original.title}
        </span>
      ),
    },
    {
      accessorKey: "price",
      header: t("col-price"),
      cell: ({ row }) => (
        <span className="text-xs">
          {Number(row.original.price).toLocaleString("en-US")} EGP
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
                ? "text-destructive text-xs font-medium"
                : "text-xs"
            }
          >
            {stock.toLocaleString("en-US")}
          </span>
        );
      },
    },
    {
      id: "sales",
      header: t("col-sales"),
      meta: { headClassName: hideOnMobile, cellClassName: hideOnMobile },
      cell: ({ row }) => (
        <span className="text-xs">
          {row.original._count.orderItems.toLocaleString("en-US")}
        </span>
      ),
    },
    {
      accessorKey: "rating",
      header: t("col-ratings"),
      meta: { headClassName: hideOnMobile, cellClassName: hideOnMobile },
      cell: ({ row }) => (
        <span className="text-xs">
          {row.original.rating}/5{" "}
          <span className="text-muted-foreground">
            ({row.original.ratings})
          </span>
        </span>
      ),
    },
    {
      id: "actions",
      header: "",
      meta: { headClassName: "w-14 md:w-44", cellClassName: "w-14 md:w-44" },
      cell: ({ row }) => {
        const id = row.original.id;

        return (
          <>
            {/* Desktop */}
            <div className="hidden items-center justify-end gap-2 md:flex">
              <Button
                variant="ghost"
                size="sm"
                className="h-6 gap-1 bg-blue-50 px-2 text-xs text-blue-600 hover:bg-blue-100"
                onClick={() => onEdit(id)}
              >
                <Pencil className="size-3" aria-hidden="true" />
                {t("edit")}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 gap-1 bg-red-50 px-2 text-xs text-red-600 hover:bg-red-100"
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
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={t("actions")}
                    >
                      <MoreVertical className="size-4" />
                    </Button>
                  }
                />
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => onEdit(id)}>
                    <Pencil className="size-4 text-blue-600" />
                    {t("edit")}
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="text-destructive focus:text-destructive"
                    onClick={() => onDelete(id)}
                  >
                    <Trash2 className="size-4" />
                    {t("delete")}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </>
        );
      },
    },
  ] satisfies ColumnDef<typeof dataTableFeatures, IProductTable, unknown>[];

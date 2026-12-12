"use client";

import { useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";
import { useTable } from "@tanstack/react-table";
import type { ColumnDef, RowData } from "@tanstack/react-table";
import { Search } from "lucide-react";

import { usePathname, useRouter } from "@/i18n/navigation";
import { Input } from "@/shared/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/table";

import { dataTableFeatures } from "./data-table-features";

type DataTableProps<TData extends RowData> = {
  data: TData[];
  columns: ColumnDef<typeof dataTableFeatures, TData>[];
  emptyMessage: string;
  searchPlaceholder: string;
};

export default function DataTable<TData extends RowData>({
  data,
  columns,
  emptyMessage,
  searchPlaceholder,
}: DataTableProps<TData>) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchParam = searchParams.get("search") ?? "";

  const updateSearchParam = useDebouncedCallback((value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const trimmedValue = value.trim();

    params.set("page", "1");
    if (trimmedValue) {
      params.set("search", trimmedValue);
    } else {
      params.delete("search");
    }

    router.replace({
      pathname,
      query: Object.fromEntries(params.entries()),
    });
  }, 400);

  const table = useTable({
    features: dataTableFeatures,
    columns,
    data,
  });

  return (
    <div className="w-full">
      <div className="relative py-4.5">
        <Search className="text-text-muted absolute start-4 top-1/2 size-4.5 -translate-y-1/2" />
        <Input
          key={searchParam}
          type="search"
          placeholder={searchPlaceholder}
          defaultValue={searchParam}
          onChange={(event) => {
            updateSearchParam(event.target.value);
          }}
          maxLength={200}
          className="h-12.5 ps-10.5"
        />
      </div>
      <Table className="w-full table-fixed">
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id} className="shadow">
              {headerGroup.headers.map((header) => (
                <TableHead
                  key={header.id}
                  className={header.column.columnDef.meta?.headClassName}
                >
                  {header.isPlaceholder ? null : (
                    <table.FlexRender header={header} />
                  )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.length > 0 ? (
            table.getRowModel().rows.map((row) => (
              <TableRow key={row.id} className="h-15">
                {row.getAllCells().map((cell) => (
                  <TableCell key={cell.id}>
                    <table.FlexRender cell={cell} />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center">
                {emptyMessage}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}

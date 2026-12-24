"use client";

import { useTable } from "@tanstack/react-table";
import type { ColumnDef, RowData } from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/table";
import { dataTableFeatures } from "../../shared/components/data-table-features";

interface DataTableProps<TData extends RowData> {
  data: TData[];
  columns: ColumnDef<typeof dataTableFeatures, TData>[];
  emptyMessage: string;
  ariaLabel: string;
}

const tableContainerClassName =
  "max-h-[60vh] overflow-y-auto [&::-webkit-scrollbar]:hidden";

export function DataTable<TData extends RowData>({
  data,
  columns,
  emptyMessage,
  ariaLabel,
}: DataTableProps<TData>) {
  const table = useTable({
    features: dataTableFeatures,
    columns,
    data,
  });

  const rows = table.getRowModel().rows;
  const headerGroups = table.getHeaderGroups();

  return (
    <Table
      containerClassName={tableContainerClassName}
      className="w-full table-fixed"
      aria-label={ariaLabel}
    >
      <TableHeader className="bg-bg-muted">
        {headerGroups.map((headerGroup) => (
          <TableRow key={headerGroup.id} className="hover:bg-transparent">
            {headerGroup.headers.map((header) => (
              <TableHead
                key={header.id}
                className={`text-text-plain text-xs font-medium ${
                  header.column.columnDef.meta?.headClassName ?? ""
                }`}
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
        {rows.length > 0 ? (
          rows.map((row) => (
            <TableRow
              key={row.id}
              className="hover:bg-bg-secondary-fade h-15 border-b hover:border-none"
            >
              {row.getAllCells().map((cell) => (
                <TableCell
                  key={cell.id}
                  className={cell.column.columnDef.meta?.cellClassName}
                >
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
  );
}

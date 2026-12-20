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
import { dataTableFeatures } from "../../categories/components/data-table-features";

interface DataTableProps<TData extends RowData> {
  data: TData[];
  columns: ColumnDef<typeof dataTableFeatures, TData>[];
  emptyMessage: string;
}

export function DataTable<TData extends RowData>({
  data,
  columns,
  emptyMessage,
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
      containerClassName="max-h-[60vh] overflow-y-auto [&::-webkit-scrollbar]:hidden"
      className="w-full table-fixed"
    >
      <TableHeader className="bg-muted sticky top-0 z-10">
        {headerGroups.map((headerGroup) => (
          <TableRow key={headerGroup.id} className="hover:bg-transparent">
            {headerGroup.headers.map((header) => (
              <TableHead
                key={header.id}
                className={`text-muted-foreground text-xs font-medium ${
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
              className="hover:bg-soft-pink/40 h-15 border-b"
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

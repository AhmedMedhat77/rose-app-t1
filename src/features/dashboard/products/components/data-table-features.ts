import type { CellData, RowData, TableFeatures } from "@tanstack/react-table";
import {
  tableFeatures,
  columnFilteringFeature,
  rowSortingFeature,
  createFilteredRowModel,
  createSortedRowModel,
} from "@tanstack/react-table";

declare module "@tanstack/react-table" {
  interface ColumnMeta<
    TFeatures extends TableFeatures,
    TData extends RowData,
    TValue extends CellData = unknown,
  > {
    headClassName?: string;
    cellClassName?: string;
    // The generics only exist so this augmentation matches TanStack's signature.
    _types?: [TFeatures, TData, TValue];
  }
}

export const dataTableFeatures = tableFeatures({
  columnFilteringFeature,
  rowSortingFeature,
  filteredRowModel: createFilteredRowModel(),
  sortedRowModel: createSortedRowModel(),
});

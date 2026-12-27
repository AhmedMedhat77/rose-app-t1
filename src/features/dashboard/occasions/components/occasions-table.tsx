"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import { DataTable } from "@/shared/components/data-table";
import type { IOccasionsItem } from "@/shared/lib/types/occasion.types";

import { useOccasionColumns } from "../hooks/use-occasion-columns";
import { DeleteOccasionDialog } from "./delete-occasion-dialog";

interface OccasionsTableProps {
  occasions: IOccasionsItem[];
}

export function OccasionsTable({ occasions }: OccasionsTableProps) {
  const t = useTranslations("Dashboard");
  const [occasionToDelete, setOccasionToDelete] =
    useState<IOccasionsItem | null>(null);
  const columns = useOccasionColumns({ onDelete: setOccasionToDelete });

  return (
    <>
      <DataTable
        data={occasions}
        columns={columns}
        emptyMessage={t("no-occasions")}
        label={t("AllOccasions")}
      />
      <DeleteOccasionDialog
        occasion={occasionToDelete}
        onClose={() => setOccasionToDelete(null)}
      />
    </>
  );
}

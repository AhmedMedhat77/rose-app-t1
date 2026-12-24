"use client";

import { Button } from "@/shared/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/shared/ui/drawer";
import { ReactNode } from "react";
import { useTranslations } from "next-intl";

const SNAP_POINTS = ["31rem", 1];

export function FiltersDrawer({ children }: { children: ReactNode }) {
  const t = useTranslations("productFilter");
  return (
    <Drawer snapPoints={SNAP_POINTS} showSwipeHandle>
      <DrawerTrigger
        render={
          <Button variant="outline" className="mx-auto my-4 px-8">
            {t("filtersTitle")}
          </Button>
        }
      />
      <DrawerContent>
        <DrawerHeader className="flex flex-row items-center justify-between">
          <DrawerTitle>{t("filtersTitle")}</DrawerTitle>
          <DrawerClose render={<Button>{t("filtersClose")}</Button>} />
        </DrawerHeader>
        <div className="flex-1 overflow-y-auto p-4">{children}</div>
      </DrawerContent>
    </Drawer>
  );
}

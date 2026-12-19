"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { LocationEdit } from "lucide-react";
import { useTranslations } from "next-intl";

import { usePathname } from "@/i18n/navigation";

import { useDeliveryLocation } from "../context/delivery-location-context";

const AddressesDialog = dynamic(() => import("./addresses-dialog"), {
  ssr: false,
});

export function DeliveryLocation() {
  const pathname = usePathname();
  const t = useTranslations("Addresses");

  const { city } = useDeliveryLocation();
  const [open, setOpen] = useState(false);
  // Mount the dialog on first open, then keep it so the close animation plays.
  const [mounted, setMounted] = useState(false);

  const isCheckout = pathname === "/checkout";

  if (!isCheckout) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setMounted(true);
          setOpen(true);
        }}
        className="flex shrink-0 cursor-pointer items-center gap-1 px-2.5 text-start"
      >
        <div className="flex flex-col">
          <span className="text-text-soft text-sm">{t("deliverTo")}</span>

          <span className="text-text-maroon-700 flex items-center gap-1 font-medium">
            <LocationEdit
              aria-hidden="true"
              className="text-text-maroon-700 size-5"
            />
            {city || t("selectAddress")}
          </span>
        </div>
      </button>

      {mounted && <AddressesDialog open={open} onOpenChange={setOpen} />}
    </>
  );
}

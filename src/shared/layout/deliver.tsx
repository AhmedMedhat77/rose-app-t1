"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { useSession } from "next-auth/react";
import { MapPinPen } from "lucide-react";
import { useDeliveryLocation } from "../providers/delivery-location.context";

const AddressesDialog = dynamic(
  () => import("@/shared/components/addresses-dialog"),
  { ssr: false },
);

const DELIVER_CITY = "Cairo";

export default function Deliver({ label }: { label: string }) {
  const { data: session, status } = useSession();
  const [addressesOpen, setAddressesOpen] = useState(false);
  const [addressesMounted, setAddressesMounted] = useState(false);
  const { city } = useDeliveryLocation();
  function handleOpenAddresses() {
    setAddressesMounted(true);
    setAddressesOpen(true);
  }

  if (status === "loading") {
    return (
      <div
        aria-hidden="true"
        className="bg-muted h-9 w-full animate-pulse rounded-md sm:h-12 sm:w-18 md:h-10 md:w-15.5 lg:w-20.5"
      />
    );
  }

  if (session?.user) {
    return (
      <>
        <button
          type="button"
          aria-label={label}
          aria-haspopup="dialog"
          aria-expanded={addressesOpen}
          onClick={handleOpenAddresses}
          className="flex w-full cursor-pointer items-center border-0 bg-transparent p-0 text-start sm:w-auto"
        >
          {/* Mobile: slim delivery strip. */}
          <div className="bg-bg-primary-fade dark:bg-bg-plain flex w-full items-center gap-1.5 px-4 py-2 sm:hidden">
            <MapPinPen className="text-text-maroon-700 size-5 shrink-0" />
            <span className="text-text-soft truncate text-sm">
              {label} {city ? city : DELIVER_CITY}
            </span>
          </div>
          {/* Tablet and below lg: pin + city only. */}
          <div className="hidden items-center gap-1.5 py-2 sm:inline-flex lg:hidden">
            <MapPinPen className="text-text-maroon-700 size-6 shrink-0" />
            <span className="text-text-maroon-700 text-sm font-medium">
              {city ? city : DELIVER_CITY}
            </span>
          </div>
          {/* Desktop: labeled, label above the city. */}
          <div className="hidden flex-col px-2.5 lg:flex">
            <span className="text-text-soft text-sm">{label}:</span>
            <span className="text-text-maroon-700 flex gap-1.5 font-medium">
              <MapPinPen className="size-5" />
              {city ? city : DELIVER_CITY}
            </span>
          </div>
        </button>
        <div className="border-border-muted dark:border-border-subtle mx-3 block shrink-0 border-e lg:hidden"></div>
        {addressesMounted && (
          <AddressesDialog
            open={addressesOpen}
            onOpenChange={setAddressesOpen}
          />
        )}
      </>
    );
  }

  return null;
}

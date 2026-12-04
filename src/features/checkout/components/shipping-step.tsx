"use client";

import { MoveRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useFormContext, useFormState, useWatch } from "react-hook-form";

import { Button } from "@/shared/ui/button";

import { useAddresses } from "@/features/addresses/hooks/use-addresses";
import { useEffect, useState } from "react";
import AddressListSkeleton from "../skeletons/address-list-skeleton";
import AddressCard from "./address-card";
import FetchFeedback from "@/shared/components/fetch-feedback";
import AddressesDialog from "@/features/addresses/components/addresses-dialog";
import AddressListEmpty from "./address-list-empty";
import {
  ICheckoutFormValues,
  ICheckoutStepProps,
} from "../lib/types/checkout.types";

export default function ShippingStep({ onNext }: ICheckoutStepProps) {
  // Translation
  const t = useTranslations("Checkout");
  //State
  const [isAddressesOpen, setIsAddressesOpen] = useState(false);

  // Form
  const { setValue, control } = useFormContext<ICheckoutFormValues>();
  const selectedId = useWatch({ control, name: "addressId" });
  const { errors } = useFormState({ control, name: "addressId" });
  // Data
  const {
    data: addresses,
    isLoading,
    isError,
    isSuccess,
    refetch,
  } = useAddresses();
  // Variables
  const hasAddresses = isSuccess && addresses.length > 0;
  //Effects
  useEffect(() => {
    if (!isSuccess) return;

    const isSelectionValid = addresses.some((a) => a.id === selectedId);
    if (isSelectionValid) return;

    const nextId = addresses.length === 1 ? addresses[0].id : "";
    if (selectedId !== nextId) setValue("addressId", nextId);
  }, [isSuccess, addresses, selectedId, setValue]);

  const addAddressButton = (
    <Button
      type="button"
      variant="secondary"
      className="radius-md text-maroon-600 w-full"
      onClick={() => setIsAddressesOpen(true)}
    >
      <AddressesDialog
        open={isAddressesOpen}
        onOpenChange={setIsAddressesOpen}
      />
      {t("addNewAddress")}
    </Button>
  );

  return (
    <section className="flex flex-col gap-6">
      <h2
        id="shipping-title"
        className="dark:text-secondary-foreground text-text-plain text-3xl font-semibold"
      >
        {t("shippingTitle")}
      </h2>
      {isLoading && <AddressListSkeleton label={t("addressesLoading")} />}
      {isError && (
        <div role="alert" className="flex flex-col items-start gap-3">
          <p className="text-text-danger" id="address-error" role="alert">
            {errors.addressId?.message}
          </p>
          <Button type="button" variant="outline" onClick={() => refetch()}>
            {t("retry")}
          </Button>
        </div>
      )}

      {isSuccess && hasAddresses && (
        <div role="radiogroup" aria-labelledby="shipping-title">
          <ul className="-m-1 flex max-h-76.25 flex-col gap-3 overflow-y-auto p-1">
            {addresses.map((address) => (
              <li key={address.id}>
                <AddressCard address={address} />
              </li>
            ))}
          </ul>
        </div>
      )}

      {errors.addressId && (
        <FetchFeedback>{t("addressRequired")}</FetchFeedback>
      )}

      {isSuccess && hasAddresses && (
        <>
          <div className="flex items-center gap-4">
            <hr className="border-border-muted flex-1" />
            <span className="text-text-muted text-lg font-semibold">
              {t("or")}
            </span>
            <hr className="border-border-muted flex-1" />
          </div>
          {addAddressButton}
        </>
      )}

      {isSuccess && !hasAddresses && (
        <AddressListEmpty
          title={t("noAddresses")}
          description={t("noAddressesHint")}
        >
          {addAddressButton}
        </AddressListEmpty>
      )}

      <div className="border-border-muted flex justify-end border-t pt-6">
        <Button
          type="button"
          onClick={onNext}
          disabled={!isSuccess || !hasAddresses}
          className="bg-bg-maroon-secondary radius-xl"
        >
          {t("next")}
          <MoveRight aria-hidden="true" className="rtl:rotate-180" />
        </Button>
      </div>
    </section>
  );
}

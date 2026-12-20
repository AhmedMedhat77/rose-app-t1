"use client";

import { createContext, useContext, type ReactNode } from "react";
import { MapPin, PenLine, Phone, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useFormContext } from "react-hook-form";

import type { IAddress } from "@/features/site/addresses/lib/types/addresses.types";

import { Button } from "@/shared/ui/button";
import { Label } from "@/shared/ui/label";
import { ICheckoutFormValues } from "@/features/site/checkout/lib/types/checkout.types";

interface IAddressCardContext {
  address: IAddress;
}

interface ISelectionContext {
  selected: boolean;
  onSelect: () => void;
}

const AddressCardContext = createContext<IAddressCardContext | null>(null);
const SelectionContext = createContext<ISelectionContext | null>(null);

interface IAddressCardProps {
  address: IAddress;
  children: ReactNode;
}

interface ISelectableProps {
  children?: ReactNode;
  selected?: boolean;
  onSelect?: () => void;
}

interface IDisplayProps {
  children?: ReactNode;
}

interface IActionsProps {
  onEdit: () => void;
  onDelete: () => void;
}

function useAddressCard() {
  const context = useContext(AddressCardContext);

  if (!context) {
    throw new Error("AddressCard components must be used within AddressCard");
  }

  return context;
}

// Root
function AddressCard({ address, children }: IAddressCardProps) {
  return (
    <AddressCardContext.Provider value={{ address }}>
      {children}
    </AddressCardContext.Provider>
  );
}

// Checkout Selectable
function CheckoutSelectable() {
  const { address } = useAddressCard();
  const { register } = useFormContext<ICheckoutFormValues>();

  return (
    <Label className="group border-border-muted bg-bg-plain text-text-plain has-checked:bg-bg-maroon-secondary has-checked:text-text-inverse has-focus-visible:ring-ring flex h-22.75 cursor-pointer items-center justify-between gap-4 rounded-lg border p-4 transition-colors has-checked:border-transparent has-focus-visible:ring-2">
      <input
        type="radio"
        value={address.id}
        className="sr-only"
        aria-live="polite"
        {...register("addressId")}
      />

      <span className="flex min-w-0 flex-col items-start gap-2">
        <span className="text-xl font-medium">{address.city}</span>

        <span className="bg-bg-muted text-text-default group-has-checked:bg-bg-inverse group-has-checked:text-text-inverse max-w-full truncate rounded-md px-2 py-0.5 text-sm">
          {address.street}
        </span>
      </span>

      <span className="flex shrink-0 items-center gap-2">
        <span className="bg-bg-maroon-secondary text-text-inverse group-has-checked:bg-bg-plain group-has-checked:text-text-primary flex size-7 items-center justify-center rounded-full">
          <Phone aria-hidden="true" className="size-4" />
        </span>

        <span
          dir="ltr"
          className="text-text-soft group-has-checked:text-text-inverse text-lg"
        >
          {address.phone}
        </span>
      </span>
    </Label>
  );
}

// Dialog Selectable
function DialogSelectable({
  children,
  selected = false,
  onSelect,
}: ISelectableProps) {
  return (
    <li>
      <SelectionContext.Provider
        value={{
          selected,
          onSelect: onSelect ?? (() => {}),
        }}
      >
        {children}
      </SelectionContext.Provider>
    </li>
  );
}

// Selectable
function Selectable(props: ISelectableProps) {
  if (props.children) {
    return <DialogSelectable {...props} />;
  }

  return <CheckoutSelectable />;
}

// Display
function Display({ children }: IDisplayProps) {
  const selection = useContext(SelectionContext);

  return (
    <fieldset
      role="radio"
      aria-checked={selection?.selected ?? false}
      tabIndex={0}
      onClick={(event) => {
        if ((event.target as HTMLElement).closest("button")) return;

        selection?.onSelect();
      }}
      onKeyDown={(event) => {
        if ((event.target as HTMLElement).closest("button")) return;

        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selection?.onSelect();
        }
      }}
      className="border-border-soft hover:border-border-primary relative flex cursor-pointer flex-col gap-4 rounded-[12px] border pt-2 pr-9 pb-5 pl-4 transition-colors rtl:pr-4 rtl:pl-9"
    >
      {children}
    </fieldset>
  );
}

// Details
function Details() {
  const { address } = useAddressCard();

  return (
    <>
      <div className="flex flex-wrap items-center justify-between">
        <p className="text-text-plain flex items-center gap-2.5 text-2xl font-semibold">
          <span className="bg-bg-success text-text-inverse flex size-8.25 shrink-0 items-center justify-center rounded-full">
            <MapPin aria-hidden="true" size={20} />
          </span>

          {address.city}
        </p>

        <p
          dir="ltr"
          className="text-text-default flex items-center gap-2 text-lg font-medium"
        >
          <Phone aria-hidden="true" size={20} />
          {address.phone}
        </p>
      </div>

      <p className="bg-bg-muted text-text-plain w-fit max-w-full rounded-full px-3 py-1 text-base">
        {address.street}
      </p>
    </>
  );
}

// Actions
function Actions({ onEdit, onDelete }: IActionsProps) {
  const { address } = useAddressCard();
  const t = useTranslations("Addresses");

  return (
    <div className="absolute inset-e-0 top-2 -me-4.5 flex flex-col gap-1.5">
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        className="border-border-default rounded-full border"
        aria-label={t("editAddress", { city: address.city })}
        onClick={(event) => {
          event.stopPropagation();
          onEdit();
        }}
      >
        <PenLine aria-hidden="true" size={18} />
      </Button>

      <Button
        type="button"
        variant="destructive"
        size="icon-sm"
        className="rounded-full"
        aria-label={t("deleteAddress", { city: address.city })}
        onClick={(event) => {
          event.stopPropagation();
          onDelete();
        }}
      >
        <Trash2 aria-hidden="true" size={18} />
      </Button>
    </div>
  );
}

// Compound Components
const CompoundAddressCard = Object.assign(AddressCard, {
  Selectable,
  Display,
  Details,
  Actions,
});

export default CompoundAddressCard;

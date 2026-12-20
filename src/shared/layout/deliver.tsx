"use client";
import { useSession } from "next-auth/react";
import { MapPinPen } from "lucide-react";
import Link from "next/link";

const DELIVER_CITY = "Cairo";

export default function Deliver({ label }: { label: string }) {
  const { data: session, status } = useSession();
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
        <Link
          href="/addresses"
          aria-label={label}
          className="flex w-full items-center sm:w-auto"
        >
          {/* Mobile: slim delivery strip. */}
          <div className="bg-bg-primary-fade dark:bg-bg-plain flex w-full items-center gap-1.5 px-4 py-2 sm:hidden">
            <MapPinPen className="text-text-maroon-700 size-5 shrink-0" />
            <span className="text-text-soft truncate text-sm">
              {label} {DELIVER_CITY}
            </span>
          </div>
          {/* Tablet and below lg: pin + city only. */}
          <div className="hidden items-center gap-1.5 py-2 sm:inline-flex lg:hidden">
            <MapPinPen className="text-text-maroon-700 size-6 shrink-0" />
            <span className="text-text-maroon-700 text-sm font-medium">
              {DELIVER_CITY}
            </span>
          </div>
          {/* Desktop: labeled, label above the city. */}
          <div className="hidden flex-col px-2.5 lg:flex">
            <span className="text-text-soft text-sm">{label}:</span>
            <span className="text-text-maroon-700 flex gap-1.5 font-medium">
              <MapPinPen className="size-5" />
              {DELIVER_CITY}
            </span>
          </div>
        </Link>
        <div className="border-border-muted dark:border-border-subtle mx-3 block shrink-0 border-e lg:hidden"></div>
      </>
    );
  }

  return null;
}

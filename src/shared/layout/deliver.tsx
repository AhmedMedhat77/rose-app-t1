"use client";
import { useSession } from "next-auth/react";
import { MapPinPen } from "lucide-react";
import Link from "next/link";

export default function Deliver({ label }: { label: string }) {
  const { data: session, status } = useSession();
  if (status === "loading") {
    return (
      <div
        aria-hidden="true"
        className="bg-muted h-12 w-18 animate-pulse rounded-md"
      />
    );
  }

  if (session?.user) {
    return (
      <Link
        href="/addresses"
        aria-label={label}
        className="flex flex-row items-center"
      >
        <div className="hidden shrink-0 flex-col px-2.5 sm:block">
          <span className="text-text-soft text-sm">{label}:</span>
          <span className="text-text-maroon-700 flex gap-1.5 font-medium">
            <MapPinPen className="size-5" />
            {/* fetch real user current address after merging with AbdelHamed's work*/}
            Cairo
          </span>
        </div>
        <div className="shrink-0 px-2.5 sm:hidden">
          <MapPinPen className="text-text-maroon-700 size-5" />
        </div>
      </Link>
    );
  } else return null;
}

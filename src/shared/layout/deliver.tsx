"use client";
import { useSession } from "next-auth/react";
import { MapPinPen } from "lucide-react";
import Link from "next/link";
import VerticalDivider from "./vertical-divider";

export default function Deliver({ label }: { label: string }) {
  const { data: session } = useSession();
  if (session?.user) {
    return (
      <Link href="/addresses" aria-label={label} className="flex flex-row">
        <div className="hidden shrink-0 flex-col px-2.5 sm:block">
          <span className="text-text-soft text-sm">{label}:</span>
          <span className="text-text-maroon-700 flex gap-1.5 font-medium">
            <MapPinPen className="size-5" />
            Cairo
          </span>
        </div>
        <div className="shrink-0 px-2.5 sm:hidden">
          <MapPinPen className="text-text-maroon-700 size-5" />
        </div>
        <VerticalDivider className="mx-4 block lg:hidden" />
      </Link>
    );
  } else return null;
}

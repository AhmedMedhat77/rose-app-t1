"use client";

import { useSession } from "next-auth/react";
import UserDropdown from "./userdropdown";
import LoginPopover from "@/features/site/auth/components/login-popover";

export default function AuthMenu({ loginLabel }: { loginLabel: string }) {
  const { data: session, status } = useSession();

  // Reserve the trigger's own box (icon only on mobile, icon + label from sm)
  // so the header row does not wrap and shift the page (CLS) while loading.
  if (status === "loading") {
    return (
      <div
        aria-hidden="true"
        className="bg-muted size-9 animate-pulse rounded-md sm:w-14"
      />
    );
  }

  if (session?.user) {
    return <UserDropdown />;
  }

  return <LoginPopover label={loginLabel} />;
}
